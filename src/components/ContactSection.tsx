import { useState } from "react";
import { toast } from "sonner";

// Clé d'accès Web3Forms : publique par conception (elle ne permet que d'envoyer vers contact@).
const WEB3FORMS_KEY = "21858760-4a93-4d44-9acd-feebe80a2969";

const ContactSection = () => {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "", botcheck: "" });
  const [consent, setConsent] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          from_name: "Site SPS Cycling",
          subject: formData.subject || `Message de ${formData.name}`,
          name: formData.name,
          email: formData.email,
          message: formData.message,
          botcheck: formData.botcheck,
        }),
      });
      const result = await res.json();
      if (!res.ok || !result.success) throw new Error(result.message);
      toast.success("Message envoyé ! On te répond bientôt.");
      setFormData({ name: "", email: "", subject: "", message: "", botcheck: "" });
      setConsent(false);
    } catch (err) {
      console.error(err);
      toast.error("Erreur lors de l'envoi. Réessaie plus tard.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="py-24 px-6 md:px-12 max-w-[800px] mx-auto text-center">
      <span className="section-tag">Contact</span>
      <h2 className="section-title">On se parle ?</h2>
      <div className="divider-gradient mx-auto" />
      <p className="text-foreground/60 text-lg leading-relaxed font-light mb-12">
        Une question sur le club, les sorties ou le maillot ? Envoie-nous un message, on te répond vite.
      </p>

      <form onSubmit={handleSubmit} className="grid gap-4 text-left">
        <div className="grid md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Prénom & Nom"
            value={formData.name}
            maxLength={100}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full bg-input border border-border text-foreground px-5 py-4 font-barlow text-[15px] outline-none transition-colors focus:border-sps-magenta placeholder:text-foreground/30"
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={formData.email}
            maxLength={254}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full bg-input border border-border text-foreground px-5 py-4 font-barlow text-[15px] outline-none transition-colors focus:border-sps-magenta placeholder:text-foreground/30"
            required
          />
        </div>
        <input
          type="text"
          placeholder="Sujet"
          value={formData.subject}
            maxLength={150}
          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
          className="w-full bg-input border border-border text-foreground px-5 py-4 font-barlow text-[15px] outline-none transition-colors focus:border-sps-magenta placeholder:text-foreground/30"
        />
        <textarea
          placeholder="Ton message..."
          value={formData.message}
          maxLength={5000}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className="w-full bg-input border border-border text-foreground px-5 py-4 font-barlow text-[15px] outline-none transition-colors focus:border-sps-magenta placeholder:text-foreground/30 h-36 resize-y"
          required
        />
        {/* Champ piège anti-robots, invisible pour les humains */}
        <input
          type="text"
          name="botcheck"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          value={formData.botcheck}
          onChange={(e) => setFormData({ ...formData, botcheck: e.target.value })}
          className="hidden"
        />
        <label className="flex items-start gap-3 cursor-pointer mt-2">
          <input
            type="checkbox"
            checked={consent}
            onChange={() => setConsent(!consent)}
            className="mt-1 h-4 w-4 shrink-0 rounded-sm border-border accent-sps-pink"
            required
          />
          <span className="text-foreground/50 text-xs leading-relaxed">
            J'accepte que mes données soient utilisées pour être recontacté(e). Consultez nos{" "}
            <a href="/mentions-legales" className="text-sps-pink hover:underline">mentions légales</a>.
          </span>
        </label>
        <button type="submit" disabled={sending || !consent} className="btn-sps justify-self-center mt-2 disabled:opacity-50">
          {sending ? "Envoi en cours..." : "Envoyer le message"}
        </button>
      </form>
    </section>
  );
};

export default ContactSection;
