import { useState } from "react";

const DOCS = [
  {
    id: "cv",
    label: "CV",
    icon: "◈",
    color: "#3B82F6",
    fields: [
      { name: "prenom_nom", label: "Prénom & Nom", type: "text", placeholder: "Marie Dupont" },
      { name: "poste_vise", label: "Poste visé", type: "text", placeholder: "Développeuse Web" },
      { name: "email", label: "Email", type: "text", placeholder: "marie@email.com" },
      { name: "telephone", label: "Téléphone", type: "text", placeholder: "06 12 34 56 78" },
      { name: "ville", label: "Ville", type: "text", placeholder: "Paris" },
      { name: "experience", label: "Expériences professionnelles", type: "textarea", placeholder: "2020-2023 : Développeuse chez XYZ - Missions..." },
      { name: "formation", label: "Formation", type: "textarea", placeholder: "2018 : Master Informatique - Université Paris..." },
      { name: "competences", label: "Compétences", type: "textarea", placeholder: "JavaScript, React, Python, SQL..." },
    ],
    template: (d) => `${d.prenom_nom || "Prénom Nom"}
${d.poste_vise || "Poste visé"}

COORDONNÉES
────────────────────────────────
Email : ${d.email || "email@exemple.com"}
Téléphone : ${d.telephone || "06 XX XX XX XX"}
Ville : ${d.ville || "Paris"}

EXPÉRIENCES PROFESSIONNELLES
────────────────────────────────
${d.experience || "Décrivez vos expériences..."}

FORMATION
────────────────────────────────
${d.formation || "Décrivez votre formation..."}

COMPÉTENCES
────────────────────────────────
${d.competences || "Listez vos compétences..."}`,
    aiPrompt: (d) => `Tu es un expert RH français. Génère un CV professionnel complet et bien structuré pour la personne suivante. Utilise un format clair avec des sections bien délimitées. Écris en français.

Informations :
- Nom : ${d.prenom_nom}
- Poste visé : ${d.poste_vise}
- Email : ${d.email}
- Téléphone : ${d.telephone}
- Ville : ${d.ville}
- Expériences : ${d.experience}
- Formation : ${d.formation}
- Compétences : ${d.competences}

Génère un CV professionnel, accrocheur et adapté au poste visé.`,
  },
  {
    id: "motivation",
    label: "Lettre de motivation",
    icon: "✦",
    color: "#6366F1",
    fields: [
      { name: "prenom_nom", label: "Prénom & Nom", type: "text", placeholder: "Marie Dupont" },
      { name: "poste", label: "Poste visé", type: "text", placeholder: "Développeuse Web" },
      { name: "entreprise", label: "Entreprise", type: "text", placeholder: "Google France" },
      { name: "ville", label: "Votre ville", type: "text", placeholder: "Paris" },
      { name: "experience_cle", label: "Expérience clé à mettre en avant", type: "textarea", placeholder: "3 ans en développement React chez une startup..." },
      { name: "motivation", label: "Pourquoi cette entreprise ?", type: "textarea", placeholder: "Je suis passionnée par vos projets d'innovation..." },
    ],
    template: (d) => `${d.prenom_nom || "Prénom Nom"}
${d.ville || "Paris"}, le ${new Date().toLocaleDateString("fr-FR")}

À l'attention du Service des Ressources Humaines
${d.entreprise || "Entreprise"}

Objet : Candidature au poste de ${d.poste || "poste visé"}

Madame, Monsieur,

C'est avec un vif intérêt que je vous soumets ma candidature pour le poste de ${d.poste || "poste visé"} au sein de ${d.entreprise || "votre entreprise"}.

${d.experience_cle || "[Décrivez ici votre expérience principale et vos compétences clés]"}

${d.motivation || "[Expliquez pourquoi vous souhaitez rejoindre cette entreprise]"}

Convaincu(e) que mon profil correspond aux attentes de votre entreprise, je reste à votre disposition pour un entretien.

Dans l'attente de votre réponse, je vous adresse mes sincères salutations.

${d.prenom_nom || "Prénom Nom"}`,
    aiPrompt: (d) => `Tu es un expert en recrutement français. Rédige une lettre de motivation professionnelle, percutante et personnalisée en français pour :

- Candidat : ${d.prenom_nom}
- Poste : ${d.poste}
- Entreprise : ${d.entreprise}
- Ville : ${d.ville}
- Expérience clé : ${d.experience_cle}
- Motivation : ${d.motivation}

La lettre doit être chaleureuse, convaincante, éviter les clichés et donner envie de rencontrer le candidat. Format professionnel avec en-tête, objet, corps et formule de politesse.`,
  },
  {
    id: "reclamation",
    label: "Lettre de réclamation",
    icon: "⚡",
    color: "#0EA5E9",
    fields: [
      { name: "prenom_nom", label: "Votre nom", type: "text", placeholder: "Jean Martin" },
      { name: "adresse", label: "Votre adresse", type: "text", placeholder: "12 rue de la Paix, 75001 Paris" },
      { name: "destinataire", label: "Destinataire (entreprise/service)", type: "text", placeholder: "Service Client Orange" },
      { name: "objet_reclamation", label: "Objet de la réclamation", type: "text", placeholder: "Facturation incorrecte" },
      { name: "description", label: "Description du problème", type: "textarea", placeholder: "Le 15 janvier, j'ai constaté une erreur de facturation de 150€..." },
      { name: "demande", label: "Ce que vous demandez", type: "textarea", placeholder: "Je demande le remboursement de la somme de 150€ sous 15 jours..." },
      { name: "reference", label: "Numéro de contrat / référence (optionnel)", type: "text", placeholder: "REF-2024-XXXXX" },
    ],
    template: (d) => `${d.prenom_nom || "Prénom Nom"}
${d.adresse || "Votre adresse"}

${d.destinataire || "Service concerné"}
${new Date().toLocaleDateString("fr-FR")}

Objet : Réclamation - ${d.objet_reclamation || "Objet de la réclamation"}
${d.reference ? `Référence : ${d.reference}` : ""}

Madame, Monsieur,

Je me permets de vous contacter afin de vous faire part de ma réclamation concernant : ${d.objet_reclamation || "[objet]"}.

${d.description || "[Décrivez le problème rencontré]"}

En conséquence, ${d.demande || "[Indiquez ce que vous demandez]"}

Sans réponse de votre part dans un délai de 15 jours, je me verrai contraint(e) de saisir les autorités compétentes.

Dans l'attente de votre retour, je vous adresse mes cordiales salutations.

${d.prenom_nom || "Prénom Nom"}`,
    aiPrompt: (d) => `Tu es un expert juridique français. Rédige une lettre de réclamation formelle, ferme mais courtoise, en français pour :

- Expéditeur : ${d.prenom_nom}, ${d.adresse}
- Destinataire : ${d.destinataire}
- Objet : ${d.objet_reclamation}
- Référence : ${d.reference || "non précisée"}
- Problème : ${d.description}
- Demande : ${d.demande}

La lettre doit être professionnelle, précise, mentionner les recours possibles si nécessaire, et être convaincante pour obtenir une réponse rapide.`,
  },
  {
    id: "resiliation",
    label: "Résiliation de contrat",
    icon: "◉",
    color: "#1D4ED8",
    fields: [
      { name: "prenom_nom", label: "Votre nom", type: "text", placeholder: "Sophie Bernard" },
      { name: "adresse", label: "Votre adresse", type: "text", placeholder: "45 avenue Victor Hugo, 69002 Lyon" },
      { name: "destinataire", label: "Entreprise / Organisme", type: "text", placeholder: "Société Gym Plus" },
      { name: "type_contrat", label: "Type de contrat", type: "text", placeholder: "Abonnement salle de sport" },
      { name: "reference", label: "Numéro de contrat / client", type: "text", placeholder: "CLI-789456" },
      { name: "motif", label: "Motif de résiliation (optionnel)", type: "text", placeholder: "Déménagement / Raisons personnelles" },
      { name: "date_souhaitee", label: "Date de résiliation souhaitée", type: "text", placeholder: "01/03/2025" },
    ],
    template: (d) => `${d.prenom_nom || "Prénom Nom"}
${d.adresse || "Votre adresse"}

${d.destinataire || "Entreprise"}
${new Date().toLocaleDateString("fr-FR")}

Objet : Résiliation de ${d.type_contrat || "contrat"}
Référence client : ${d.reference || "XXXXXXXXX"}

Madame, Monsieur,

Je vous adresse par la présente ma demande de résiliation de mon ${d.type_contrat || "contrat"} souscrit sous la référence ${d.reference || "[référence]"}.

${d.motif ? `Motif : ${d.motif}.` : ""}

Je souhaite que cette résiliation prenne effet le ${d.date_souhaitee || "[date souhaitée]"}.

Je vous saurais gré de bien vouloir me confirmer la bonne réception de ce courrier et la date effective de résiliation.

Veuillez agréer, Madame, Monsieur, l'expression de mes salutations distinguées.

${d.prenom_nom || "Prénom Nom"}`,
    aiPrompt: (d) => `Tu es un expert en droit de la consommation français. Rédige une lettre de résiliation formelle et efficace en français pour :

- Client : ${d.prenom_nom}, ${d.adresse}
- Entreprise : ${d.destinataire}
- Contrat : ${d.type_contrat}
- Référence : ${d.reference}
- Motif : ${d.motif || "non précisé"}
- Date souhaitée : ${d.date_souhaitee}

La lettre doit être ferme, professionnelle, mentionner les droits du consommateur si pertinent, et s'assurer que la résiliation soit effective.`,
  },
  {
    id: "administrative",
    label: "Lettre administrative",
    icon: "▣",
    color: "#0369A1",
    fields: [
      { name: "prenom_nom", label: "Votre nom", type: "text", placeholder: "Paul Leroy" },
      { name: "adresse", label: "Votre adresse", type: "text", placeholder: "8 rue des Lilas, 33000 Bordeaux" },
      { name: "destinataire", label: "Administration / Organisme", type: "text", placeholder: "CAF de Bordeaux" },
      { name: "objet", label: "Objet de la demande", type: "text", placeholder: "Demande de révision de dossier" },
      { name: "description", label: "Description de votre demande", type: "textarea", placeholder: "Suite à votre courrier du..., je souhaite..." },
      { name: "documents_joints", label: "Documents joints (optionnel)", type: "text", placeholder: "Justificatif de domicile, RIB..." },
    ],
    template: (d) => `${d.prenom_nom || "Prénom Nom"}
${d.adresse || "Votre adresse"}

${d.destinataire || "Administration"}
${new Date().toLocaleDateString("fr-FR")}

Objet : ${d.objet || "Objet de la demande"}

Madame, Monsieur,

J'ai l'honneur de vous adresser la présente afin de vous soumettre ma demande concernant : ${d.objet || "[objet]"}.

${d.description || "[Décrivez votre demande]"}

${d.documents_joints ? `Vous trouverez ci-joint : ${d.documents_joints}.` : ""}

Je reste à votre disposition pour tout renseignement complémentaire et vous remercie de l'attention que vous porterez à ma demande.

Veuillez agréer, Madame, Monsieur, l'expression de mes salutations respectueuses.

${d.prenom_nom || "Prénom Nom"}`,
    aiPrompt: (d) => `Tu es un expert en démarches administratives françaises. Rédige une lettre administrative formelle, claire et respectueuse du protocole administratif français pour :

- Expéditeur : ${d.prenom_nom}, ${d.adresse}
- Destinataire : ${d.destinataire}
- Objet : ${d.objet}
- Demande : ${d.description}
- Documents joints : ${d.documents_joints || "aucun"}

La lettre doit suivre les conventions administratives françaises, être précise, et maximiser les chances d'obtenir une réponse favorable.`,
  },
];

export default function App() {
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [mode, setMode] = useState(null);
  const [formData, setFormData] = useState({});
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState("select");
  const [copied, setCopied] = useState(false);

  const doc = DOCS.find((d) => d.id === selectedDoc);

  const handleSelectDoc = (id) => {
    setSelectedDoc(id);
    setFormData({});
    setResult("");
    setStep("mode");
  };

  const handleSelectMode = (m) => {
    setMode(m);
    setStep("form");
  };

  const handleChange = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleGenerate = async () => {
    if (mode === "template") {
      setResult(doc.template(formData));
      setStep("result");
    } else {
      setLoading(true);
      try {
        const response = await fetch("https://api.anthropic.com/v1/messages", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            model: "claude-sonnet-4-20250514",
            max_tokens: 1000,
            messages: [{ role: "user", content: doc.aiPrompt(formData) }],
          }),
        });
        const data = await response.json();
        const text = data.content?.map((c) => c.text || "").join("\n") || "Erreur de génération.";
        setResult(text);
        setStep("result");
      } catch (e) {
        setResult("Une erreur s'est produite. Veuillez réessayer.");
        setStep("result");
      }
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setSelectedDoc(null);
    setMode(null);
    setFormData({});
    setResult("");
    setStep("select");
  };

  return (
    <div style={{ minHeight: "100vh", background: "#F0F4FA", fontFamily: "'Inter', sans-serif", color: "#1E3A5F" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Lora:wght@600;700&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: #E8EEF7; }
        ::-webkit-scrollbar-thumb { background: #93B4D4; border-radius: 4px; }

        body { background: #F0F4FA; }

        .header {
          background: linear-gradient(135deg, #0F2D5C 0%, #1B4F8A 100%);
          padding: 0 48px;
          height: 70px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          box-shadow: 0 4px 20px rgba(15,45,92,0.18);
          position: sticky;
          top: 0;
          z-index: 100;
        }

        .logo {
          font-family: 'Lora', serif;
          font-size: 22px;
          font-weight: 700;
          color: #fff;
          letter-spacing: -0.3px;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .logo-dot {
          width: 8px;
          height: 8px;
          background: #60A5FA;
          border-radius: 50%;
          display: inline-block;
        }

        .breadcrumb {
          font-size: 12px;
          color: #93B4D4;
          letter-spacing: 0.5px;
          font-weight: 500;
        }

        .hero {
          background: linear-gradient(135deg, #0F2D5C 0%, #1B4F8A 70%, #2563EB 100%);
          padding: 64px 48px 80px;
          position: relative;
          overflow: hidden;
        }

        .hero::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0; right: 0;
          height: 40px;
          background: #F0F4FA;
          clip-path: ellipse(55% 100% at 50% 100%);
        }

        .hero-inner {
          max-width: 820px;
          margin: 0 auto;
          position: relative;
          z-index: 1;
        }

        .hero-tag {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: rgba(255,255,255,0.12);
          border: 1px solid rgba(255,255,255,0.2);
          color: #BAD4F5;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          padding: 6px 14px;
          border-radius: 20px;
          margin-bottom: 20px;
        }

        .hero-title {
          font-family: 'Lora', serif;
          font-size: 46px;
          font-weight: 700;
          color: #fff;
          line-height: 1.15;
          margin-bottom: 16px;
        }

        .hero-title span {
          color: #60A5FA;
        }

        .hero-sub {
          color: #93B4D4;
          font-size: 15px;
          font-weight: 400;
          line-height: 1.6;
        }

        .main {
          max-width: 820px;
          margin: 0 auto;
          padding: 48px 24px 80px;
        }

        .section-label {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: #3B82F6;
          margin-bottom: 20px;
        }

        .doc-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
          gap: 16px;
        }

        .doc-card {
          background: #fff;
          border: 1.5px solid #DDE6F5;
          border-radius: 14px;
          padding: 28px 22px;
          cursor: pointer;
          transition: all 0.22s cubic-bezier(.4,0,.2,1);
          position: relative;
          overflow: hidden;
          box-shadow: 0 2px 8px rgba(15,45,92,0.06);
        }

        .doc-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 4px;
          background: var(--accent);
          border-radius: 14px 14px 0 0;
          transform: scaleX(0);
          transition: transform 0.22s;
          transform-origin: left;
        }

        .doc-card:hover {
          border-color: var(--accent);
          box-shadow: 0 8px 28px rgba(15,45,92,0.13);
          transform: translateY(-3px);
        }

        .doc-card:hover::before {
          transform: scaleX(1);
        }

        .doc-icon-wrap {
          width: 44px;
          height: 44px;
          border-radius: 10px;
          background: var(--accent-bg);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
          margin-bottom: 16px;
          color: var(--accent);
        }

        .doc-label {
          font-size: 14px;
          font-weight: 600;
          color: #1E3A5F;
        }

        .doc-arrow {
          font-size: 16px;
          color: var(--accent);
          margin-top: 12px;
          opacity: 0;
          transition: opacity 0.2s, transform 0.2s;
          transform: translateX(-4px);
        }

        .doc-card:hover .doc-arrow {
          opacity: 1;
          transform: translateX(0);
        }

        .mode-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }

        .mode-card {
          background: #fff;
          border: 2px solid #DDE6F5;
          border-radius: 16px;
          padding: 36px 28px;
          cursor: pointer;
          transition: all 0.22s cubic-bezier(.4,0,.2,1);
          box-shadow: 0 2px 8px rgba(15,45,92,0.06);
        }

        .mode-card:hover {
          border-color: #2563EB;
          box-shadow: 0 10px 32px rgba(37,99,235,0.15);
          transform: translateY(-3px);
        }

        .mode-icon {
          font-size: 36px;
          margin-bottom: 18px;
        }

        .mode-title {
          font-family: 'Lora', serif;
          font-size: 20px;
          font-weight: 700;
          margin-bottom: 10px;
          color: #1E3A5F;
        }

        .mode-desc {
          font-size: 13px;
          color: #6B8BB0;
          line-height: 1.7;
        }

        .badge {
          display: inline-block;
          font-size: 11px;
          font-weight: 600;
          padding: 4px 10px;
          border-radius: 20px;
          margin-top: 14px;
          letter-spacing: 0.5px;
        }

        .badge-ai { background: #EFF6FF; color: #2563EB; border: 1px solid #BFDBFE; }
        .badge-template { background: #F5F3FF; color: #6366F1; border: 1px solid #C4B5FD; }

        .card-form {
          background: #fff;
          border-radius: 18px;
          padding: 40px;
          box-shadow: 0 4px 24px rgba(15,45,92,0.09);
          border: 1px solid #DDE6F5;
        }

        .form-group {
          margin-bottom: 22px;
        }

        .form-label {
          display: block;
          font-size: 12px;
          font-weight: 600;
          color: #4B6A8F;
          letter-spacing: 0.5px;
          text-transform: uppercase;
          margin-bottom: 8px;
        }

        .form-input, .form-textarea {
          width: 100%;
          background: #F7FAFF;
          border: 1.5px solid #DDE6F5;
          color: #1E3A5F;
          font-family: 'Inter', sans-serif;
          font-size: 14px;
          padding: 12px 16px;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
          border-radius: 10px;
        }

        .form-input:focus, .form-textarea:focus {
          border-color: #3B82F6;
          box-shadow: 0 0 0 3px rgba(59,130,246,0.12);
          background: #fff;
        }

        .form-input::placeholder, .form-textarea::placeholder {
          color: #B0C4DC;
        }

        .form-textarea {
          min-height: 100px;
          resize: vertical;
        }

        .btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 14px 28px;
          font-family: 'Inter', sans-serif;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          border: none;
          border-radius: 10px;
          transition: all 0.2s;
          letter-spacing: 0.2px;
        }

        .btn-primary {
          background: linear-gradient(135deg, #1B4F8A, #2563EB);
          color: #fff;
          box-shadow: 0 4px 14px rgba(37,99,235,0.3);
        }

        .btn-primary:hover {
          background: linear-gradient(135deg, #163F70, #1D4ED8);
          box-shadow: 0 6px 20px rgba(37,99,235,0.4);
          transform: translateY(-1px);
        }

        .btn-primary:disabled {
          opacity: 0.6;
          cursor: not-allowed;
          transform: none;
        }

        .btn-success {
          background: linear-gradient(135deg, #059669, #10B981);
          color: #fff;
          box-shadow: 0 4px 14px rgba(16,185,129,0.3);
        }

        .btn-ghost {
          background: #fff;
          color: #4B6A8F;
          border: 1.5px solid #DDE6F5;
        }

        .btn-ghost:hover {
          background: #F0F4FA;
          border-color: #93B4D4;
          color: #1E3A5F;
        }

        .back-btn {
          background: none;
          border: none;
          color: #4B6A8F;
          font-family: 'Inter', sans-serif;
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          padding: 0;
          margin-bottom: 32px;
          display: flex;
          align-items: center;
          gap: 6px;
          transition: color 0.15s;
        }

        .back-btn:hover { color: #1E3A5F; }

        .result-card {
          background: #fff;
          border-radius: 18px;
          border: 1px solid #DDE6F5;
          box-shadow: 0 4px 24px rgba(15,45,92,0.09);
          overflow: hidden;
          margin-bottom: 24px;
        }

        .result-header {
          background: linear-gradient(135deg, #0F2D5C, #1B4F8A);
          padding: 18px 28px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .result-header-title {
          color: #fff;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.5px;
        }

        .result-lines {
          color: #93B4D4;
          font-size: 11px;
        }

        .result-box {
          padding: 32px;
          white-space: pre-wrap;
          font-size: 13.5px;
          line-height: 1.85;
          color: #2D4A6E;
          min-height: 280px;
          max-height: 460px;
          overflow-y: auto;
          font-family: 'Inter', sans-serif;
        }

        .actions {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }

        .loading-dots {
          display: flex;
          gap: 5px;
          align-items: center;
        }

        .dot {
          width: 5px;
          height: 5px;
          background: #fff;
          border-radius: 50%;
          animation: pulse 1.2s infinite;
        }

        .dot:nth-child(2) { animation-delay: 0.2s; }
        .dot:nth-child(3) { animation-delay: 0.4s; }

        @keyframes pulse {
          0%, 80%, 100% { opacity: 0.3; transform: scale(0.8); }
          40% { opacity: 1; transform: scale(1.1); }
        }

        .page-title {
          font-family: 'Lora', serif;
          font-size: 30px;
          font-weight: 700;
          color: #1E3A5F;
          margin-bottom: 8px;
        }

        .page-sub {
          font-size: 14px;
          color: #6B8BB0;
          margin-bottom: 32px;
          line-height: 1.6;
        }

        .success-check {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #ECFDF5;
          border: 1px solid #A7F3D0;
          color: #059669;
          font-size: 12px;
          font-weight: 600;
          padding: 6px 14px;
          border-radius: 20px;
          margin-bottom: 20px;
        }

        .preview-wrap {
          display: flex;
          flex-direction: column;
          border-radius: 14px;
          overflow: hidden;
          box-shadow: 0 8px 32px rgba(15,45,92,0.14);
          transition: transform 0.22s, box-shadow 0.22s;
          background: #fff;
        }

        .preview-wrap:hover {
          transform: translateY(-5px);
          box-shadow: 0 16px 48px rgba(15,45,92,0.2);
        }

        .preview-label {
          color: #fff;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
          padding: 10px 16px;
        }

        .preview-sheet {
          display: flex;
          flex: 1;
          min-height: 320px;
          background: #fff;
          border: 1px solid #DDE6F5;
          border-top: none;
          position: relative;
          overflow: hidden;
        }

        .preview-sidebar {
          width: 38%;
          padding: 16px 12px;
          flex-shrink: 0;
        }

        .preview-content {
          flex: 1;
          padding: 16px 14px;
          position: relative;
          overflow: hidden;
        }

        .preview-line {
          height: 7px;
          background: #E2EAF4;
          border-radius: 4px;
          margin-bottom: 5px;
        }

        .preview-line.bold {
          background: #B0C4DC;
          height: 8px;
        }

        .preview-spacer {
          height: 12px;
        }

        .preview-fade {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 80px;
          background: linear-gradient(to bottom, transparent, #fff);
          pointer-events: none;
        }

        .preview-cta {
          background: #F0F4FA;
          border: none;
          border-top: 1px solid #DDE6F5;
          color: #1B4F8A;
          font-family: 'Inter', sans-serif;
          font-size: 13px;
          font-weight: 700;
          padding: 14px 20px;
          cursor: pointer;
          width: 100%;
          text-align: center;
          transition: background 0.18s, color 0.18s;
          letter-spacing: 0.3px;
        }

        .preview-cta:hover {
          background: #1B4F8A;
          color: #fff;
        }

        .example-card {
          background: #fff;
          border-radius: 16px;
          border: 1px solid #DDE6F5;
          box-shadow: 0 4px 20px rgba(15,45,92,0.08);
          overflow: hidden;
        }

        @media (max-width: 600px) {
          .main { padding: 32px 16px 60px; }
          .header { padding: 0 20px; }
          .hero { padding: 48px 20px 64px; }
          .hero-title { font-size: 30px; }
          .mode-grid { grid-template-columns: 1fr; }
          .doc-grid { grid-template-columns: 1fr 1fr; }
          .card-form { padding: 24px 20px; }
        }
      `}</style>

      {/* Header */}
      <div className="header">
        <div className="logo">
          <span className="logo-dot"></span>
          DocGen
        </div>
        <div className="breadcrumb">
          {step === "select" && "Accueil"}
          {step === "mode" && `${doc?.label} · Choisir le mode`}
          {step === "form" && `${doc?.label} · Formulaire`}
          {step === "result" && `${doc?.label} · Résultat`}
        </div>
      </div>

      {/* Hero (only on select) */}
      {step === "select" && (
        <div className="hero">
          <div className="hero-inner">
            <div className="hero-tag">✦ Propulsé par l'Intelligence Artificielle</div>
            <h1 className="hero-title">Créez vos documents<br /><span>officiels en secondes</span></h1>
            <p className="hero-sub">CV, lettres de motivation, réclamations, résiliations…<br />Remplissez un formulaire simple et obtenez un document professionnel.</p>
          </div>
        </div>
      )}

      <div className="main">

        {/* STEP 1 : Select doc */}
        {step === "select" && (
          <>
            <div className="section-label">Choisissez un document</div>
            <div className="doc-grid">
              {DOCS.map((d) => (
                <div
                  key={d.id}
                  className="doc-card"
                  style={{ "--accent": d.color, "--accent-bg": d.color + "18" }}
                  onClick={() => handleSelectDoc(d.id)}
                >
                  <div className="doc-icon-wrap">{d.icon}</div>
                  <div className="doc-label">{d.label}</div>
                  <div className="doc-arrow">→</div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* EXAMPLES SECTION (homepage only) */}
        {step === "select" && (
          <div style={{ marginTop: 72 }}>
            <div className="section-label">Exemples de documents générés</div>
            <h2 className="page-title" style={{ marginBottom: 8 }}>Voyez ce que DocGen peut créer</h2>
            <p className="page-sub">Des aperçus réels de documents générés en quelques secondes.</p>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 28 }}>

              {/* APERÇU 1 : Lettre de motivation */}
              <div className="preview-wrap">
                <div className="preview-label" style={{ background: "#6366F1" }}>✦ Lettre de motivation</div>
                <div className="preview-sheet">
                  <div className="preview-sidebar" style={{ background: "#1E3A5F" }}>
                    <div style={{ color: "#fff", fontWeight: 700, fontSize: 11, marginBottom: 12 }}>Sophie Martin</div>
                    <div style={{ color: "#93B4D4", fontSize: 9, lineHeight: 1.8 }}>
                      <div style={{ color: "#60A5FA", fontWeight: 700, fontSize: 9, marginBottom: 4 }}>Informations</div>
                      📧 sophie@email.com<br />
                      📞 06 12 34 56 78<br />
                      📍 Paris, France
                    </div>
                  </div>
                  <div className="preview-content">
                    <div className="preview-line bold" style={{ width: "90%" }} />
                    <div className="preview-line" style={{ width: "60%", marginBottom: 8 }} />
                    <div className="preview-line" style={{ width: "75%" }} />
                    <div className="preview-line" style={{ width: "55%", marginBottom: 10 }} />
                    <div className="preview-line bold" style={{ width: "80%" }} />
                    <div className="preview-spacer" />
                    <div className="preview-line" style={{ width: "40%", marginBottom: 8 }} />
                    <div className="preview-line" style={{ width: "100%" }} />
                    <div className="preview-line" style={{ width: "100%" }} />
                    <div className="preview-line" style={{ width: "95%" }} />
                    <div className="preview-line" style={{ width: "88%" }} />
                    <div className="preview-spacer" />
                    <div className="preview-line" style={{ width: "100%" }} />
                    <div className="preview-line" style={{ width: "100%" }} />
                    <div className="preview-line" style={{ width: "92%" }} />
                    <div className="preview-line" style={{ width: "78%" }} />
                    <div className="preview-spacer" />
                    <div className="preview-line" style={{ width: "100%" }} />
                    <div className="preview-line" style={{ width: "96%" }} />
                    <div className="preview-line" style={{ width: "60%" }} />
                    <div className="preview-fade" />
                  </div>
                </div>
                <button className="preview-cta" onClick={() => handleSelectDoc("motivation")}>Créer le mien →</button>
              </div>

              {/* APERÇU 2 : CV */}
              <div className="preview-wrap">
                <div className="preview-label" style={{ background: "#1B4F8A" }}>◈ Curriculum Vitæ</div>
                <div className="preview-sheet">
                  <div className="preview-sidebar" style={{ background: "#0F2D5C" }}>
                    <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#3B82F6", margin: "0 auto 10px", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 14 }}>KB</div>
                    <div style={{ color: "#fff", fontWeight: 700, fontSize: 10, textAlign: "center", marginBottom: 12 }}>Karim Benali</div>
                    <div style={{ color: "#60A5FA", fontSize: 8, fontWeight: 700, marginBottom: 4 }}>CONTACT</div>
                    <div style={{ color: "#93B4D4", fontSize: 8, lineHeight: 2 }}>
                      📧 karim@email.com<br />
                      📞 06 45 78 12 34<br />
                      📍 Lyon
                    </div>
                    <div style={{ color: "#60A5FA", fontSize: 8, fontWeight: 700, marginTop: 10, marginBottom: 4 }}>COMPÉTENCES</div>
                    {["React", "Node.js", "SQL", "Python"].map(s => (
                      <div key={s} style={{ background: "#1B4F8A", borderRadius: 3, padding: "2px 6px", color: "#93B4D4", fontSize: 8, marginBottom: 3 }}>{s}</div>
                    ))}
                  </div>
                  <div className="preview-content">
                    <div style={{ color: "#1E3A5F", fontWeight: 800, fontSize: 12, marginBottom: 2 }}>Développeur Full Stack</div>
                    <div style={{ color: "#3B82F6", fontSize: 8, marginBottom: 10, fontWeight: 600 }}>5 ans d'expérience · Lyon</div>
                    <div style={{ color: "#3B82F6", fontSize: 8, fontWeight: 700, marginBottom: 4 }}>EXPÉRIENCES</div>
                    <div className="preview-line bold" style={{ width: "85%" }} />
                    <div className="preview-line" style={{ width: "70%" }} />
                    <div className="preview-line" style={{ width: "100%" }} />
                    <div className="preview-line" style={{ width: "90%", marginBottom: 8 }} />
                    <div className="preview-line bold" style={{ width: "80%" }} />
                    <div className="preview-line" style={{ width: "65%" }} />
                    <div className="preview-line" style={{ width: "95%", marginBottom: 8 }} />
                    <div style={{ color: "#3B82F6", fontSize: 8, fontWeight: 700, marginBottom: 4 }}>FORMATION</div>
                    <div className="preview-line bold" style={{ width: "80%" }} />
                    <div className="preview-line" style={{ width: "60%" }} />
                    <div className="preview-fade" />
                  </div>
                </div>
                <button className="preview-cta" onClick={() => handleSelectDoc("cv")}>Créer le mien →</button>
              </div>

              {/* APERÇU 3 : Réclamation */}
              <div className="preview-wrap">
                <div className="preview-label" style={{ background: "#0369A1" }}>⚡ Lettre de réclamation</div>
                <div className="preview-sheet" style={{ flexDirection: "column" }}>
                  <div style={{ background: "#0F2D5C", padding: "12px 16px", display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ width: 28, height: 28, background: "#3B82F6", borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 14 }}>⚡</div>
                    <div>
                      <div style={{ color: "#fff", fontSize: 9, fontWeight: 700 }}>Jean Dubois</div>
                      <div style={{ color: "#93B4D4", fontSize: 8 }}>Paris, 7 juin 2026</div>
                    </div>
                  </div>
                  <div className="preview-content" style={{ flex: 1 }}>
                    <div style={{ color: "#0369A1", fontWeight: 700, fontSize: 9, marginBottom: 6 }}>Objet : Facturation incorrecte — Réf. CLI-2026-004821</div>
                    <div className="preview-line" style={{ width: "55%", marginBottom: 8 }} />
                    <div className="preview-line" style={{ width: "100%" }} />
                    <div className="preview-line" style={{ width: "100%" }} />
                    <div className="preview-line" style={{ width: "88%" }} />
                    <div className="preview-line" style={{ width: "95%", marginBottom: 8 }} />
                    <div className="preview-line" style={{ width: "100%" }} />
                    <div className="preview-line" style={{ width: "100%" }} />
                    <div className="preview-line" style={{ width: "82%", marginBottom: 8 }} />
                    <div className="preview-line" style={{ width: "100%" }} />
                    <div className="preview-line" style={{ width: "100%" }} />
                    <div className="preview-line" style={{ width: "70%", marginBottom: 8 }} />
                    <div className="preview-line" style={{ width: "100%" }} />
                    <div className="preview-line" style={{ width: "60%" }} />
                    <div className="preview-fade" />
                  </div>
                </div>
                <button className="preview-cta" onClick={() => handleSelectDoc("reclamation")}>Créer le mien →</button>
              </div>

            </div>

            {/* CTA */}
            <div style={{
              background: "linear-gradient(135deg, #0F2D5C, #1B4F8A)",
              borderRadius: 18,
              padding: "40px 36px",
              marginTop: 40,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 20,
            }}>
              <div>
                <div style={{ color: "#60A5FA", fontSize: 12, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 8 }}>Prêt à commencer ?</div>
                <div style={{ color: "#fff", fontFamily: "'Lora', serif", fontSize: 22, fontWeight: 700, marginBottom: 6 }}>Créez votre document maintenant</div>
                <div style={{ color: "#93B4D4", fontSize: 13 }}>Gratuit · Sans inscription · Résultat immédiat</div>
              </div>
              <button
                className="btn btn-primary"
                style={{ background: "#fff", color: "#1B4F8A", boxShadow: "0 4px 20px rgba(0,0,0,0.2)" }}
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              >
                ↑ Choisir un document
              </button>
            </div>
          </div>
        )}

        {/* STEP 2 : Select mode */}
        {step === "mode" && doc && (
          <>
            <button className="back-btn" onClick={() => setStep("select")}>← Retour</button>
            <div className="section-label">{doc.label}</div>
            <h2 className="page-title">Comment souhaitez-vous<br />générer votre document ?</h2>
            <p className="page-sub">Choisissez entre la rédaction assistée par IA ou un modèle prêt à l'emploi.</p>
            <div className="mode-grid">
              <div className="mode-card" onClick={() => handleSelectMode("ai")}>
                <div className="mode-icon">✦</div>
                <div className="mode-title">Génération IA</div>
                <p className="mode-desc">L'IA rédige un document unique, personnalisé et professionnel à partir de vos informations.</p>
                <span className="badge badge-ai">⭐ Recommandé</span>
              </div>
              <div className="mode-card" onClick={() => handleSelectMode("template")}>
                <div className="mode-icon">◈</div>
                <div className="mode-title">Modèle prêt</div>
                <p className="mode-desc">Un modèle structuré et pré-rédigé avec vos informations insérées automatiquement.</p>
                <span className="badge badge-template">⚡ Instantané</span>
              </div>
            </div>
          </>
        )}

        {/* STEP 3 : Form */}
        {step === "form" && doc && (
          <>
            <button className="back-btn" onClick={() => setStep("mode")}>← Retour</button>
            <div className="section-label" style={{ color: mode === "ai" ? "#2563EB" : "#6366F1" }}>
              {mode === "ai" ? "✦ Génération IA" : "◈ Modèle prêt"} · {doc.label}
            </div>
            <h2 className="page-title">Vos informations</h2>
            <p className="page-sub">Remplissez les champs ci-dessous. Plus vous êtes précis, meilleur sera le résultat.</p>

            <div className="card-form">
              {doc.fields.map((field) => (
                <div className="form-group" key={field.name}>
                  <label className="form-label">{field.label}</label>
                  {field.type === "textarea" ? (
                    <textarea
                      className="form-textarea"
                      placeholder={field.placeholder}
                      value={formData[field.name] || ""}
                      onChange={(e) => handleChange(field.name, e.target.value)}
                    />
                  ) : (
                    <input
                      className="form-input"
                      type="text"
                      placeholder={field.placeholder}
                      value={formData[field.name] || ""}
                      onChange={(e) => handleChange(field.name, e.target.value)}
                    />
                  )}
                </div>
              ))}

              <button
                className="btn btn-primary"
                onClick={handleGenerate}
                disabled={loading}
              >
                {loading ? (
                  <>
                    Génération en cours
                    <div className="loading-dots">
                      <div className="dot" />
                      <div className="dot" />
                      <div className="dot" />
                    </div>
                  </>
                ) : (
                  <>{mode === "ai" ? "✦ Générer avec l'IA" : "◈ Obtenir le modèle"}</>
                )}
              </button>
            </div>
          </>
        )}

        {/* STEP 4 : Result */}
        {step === "result" && (
          <>
            <button className="back-btn" onClick={() => setStep("form")}>← Modifier les informations</button>
            <div className="success-check">✓ Document généré avec succès</div>
            <h2 className="page-title">Votre document est prêt !</h2>
            <p className="page-sub">Copiez le texte ci-dessous et collez-le dans votre traitement de texte.</p>

            <div className="result-card">
              <div className="result-header">
                <span className="result-header-title">📄 {doc?.label}</span>
                <span className="result-lines">{result.split("\n").length} lignes</span>
              </div>
              <div className="result-box">{result}</div>
            </div>

            <div className="actions">
              <button className="btn btn-success" onClick={handleCopy}>
                {copied ? "✓ Copié !" : "⊕ Copier le texte"}
              </button>
              <button className="btn btn-ghost" onClick={() => setStep("form")}>
                ↩ Modifier
              </button>
              <button className="btn btn-ghost" onClick={handleReset}>
                ◎ Nouveau document
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
