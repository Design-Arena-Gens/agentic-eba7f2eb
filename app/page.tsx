'use client'

import { useState } from 'react'

export default function Home() {
  const [userInput, setUserInput] = useState('')
  const [suggestion, setSuggestion] = useState('')

  const handleAnalyze = () => {
    const input = userInput.toLowerCase()
    let response = ''

    if (input.includes('créer') || input.includes('développer') || input.includes('construire')) {
      response = '💡 Tu peux me demander : "Crée une application web de gestion de tâches avec React et TypeScript" ou "Développe un API REST avec Node.js"'
    } else if (input.includes('bug') || input.includes('erreur') || input.includes('problème')) {
      response = '🐛 Tu peux me demander : "Aide-moi à débugger mon code - voici l\'erreur..." ou "Pourquoi mon application crash?"'
    } else if (input.includes('apprendre') || input.includes('expliquer') || input.includes('comprendre')) {
      response = '📚 Tu peux me demander : "Explique-moi comment fonctionne les hooks React" ou "Comment utiliser async/await en JavaScript?"'
    } else if (input.includes('optimiser') || input.includes('améliorer') || input.includes('refactoring')) {
      response = '⚡ Tu peux me demander : "Optimise mon code pour de meilleures performances" ou "Refactorise cette fonction pour la rendre plus lisible"'
    } else if (input.includes('déployer') || input.includes('mettre en ligne')) {
      response = '🚀 Tu peux me demander : "Déploie mon application sur Vercel" ou "Configure mon projet pour la production"'
    } else {
      response = '✨ Essaye d\'être plus spécifique ! Dis-moi ce que tu veux créer, apprendre, débugger ou améliorer.'
    }

    setSuggestion(response)
  }

  return (
    <div className="container">
      <div className="header">
        <h1>🤖 Comment utiliser Claude Code</h1>
        <p>Guide complet pour exploiter tout mon potentiel</p>
      </div>

      <div className="content">
        <div className="section">
          <h2>🎯 Qu'est-ce que je peux faire ?</h2>
          <div className="capability-grid">
            <div className="capability-card">
              <h4>💻 Développement</h4>
              <p>Créer des applications web, API, scripts, et plus encore avec n'importe quel langage de programmation</p>
            </div>
            <div className="capability-card">
              <h4>🐛 Débogage</h4>
              <p>Identifier et corriger les bugs dans ton code rapidement et efficacement</p>
            </div>
            <div className="capability-card">
              <h4>📚 Apprentissage</h4>
              <p>Expliquer des concepts, montrer des exemples, et t'aider à progresser</p>
            </div>
            <div className="capability-card">
              <h4>⚡ Optimisation</h4>
              <p>Améliorer les performances, refactoriser le code, et appliquer les meilleures pratiques</p>
            </div>
            <div className="capability-card">
              <h4>🚀 Déploiement</h4>
              <p>Déployer tes projets sur Vercel, configurer CI/CD, et gérer la production</p>
            </div>
            <div className="capability-card">
              <h4>🔧 Configuration</h4>
              <p>Configurer des outils, gérer des dépendances, et setup ton environnement</p>
            </div>
          </div>
        </div>

        <div className="section">
          <h2>💬 Comment me parler ?</h2>

          <h3>1. Sois direct et spécifique</h3>
          <div className="example-box">
            <strong>✅ Bon exemple :</strong>
            "Crée une application Next.js avec une page d'accueil, une page de blog, et un formulaire de contact. Utilise TypeScript et Tailwind CSS."
          </div>
          <div className="example-box">
            <strong>❌ Mauvais exemple :</strong>
            "Je voudrais peut-être faire un site web, tu peux m'aider ?"
          </div>

          <h3>2. Donne du contexte</h3>
          <div className="example-box">
            <strong>✅ Bon exemple :</strong>
            "J'ai une erreur 'TypeError: Cannot read property' dans mon composant React quand je charge les données depuis l'API. Voici mon code..."
          </div>
          <div className="example-box">
            <strong>❌ Mauvais exemple :</strong>
            "Ça marche pas"
          </div>

          <h3>3. Utilise des exemples</h3>
          <div className="example-box">
            <strong>✅ Bon exemple :</strong>
            "Crée une fonction qui prend un tableau d'objets comme [{'{'}name: 'Alice', age: 25{'}'}, ...] et retourne seulement les personnes de plus de 18 ans"
          </div>
        </div>

        <div className="section">
          <h2>📖 Exemples de commandes</h2>

          <h3>Développement Web</h3>
          <div className="code-block">
            • "Crée une landing page moderne avec animations"<br/>
            • "Développe une API REST pour gérer des utilisateurs"<br/>
            • "Construis un dashboard avec des graphiques"<br/>
            • "Fais une application de todo list avec React"
          </div>

          <h3>Débogage</h3>
          <div className="code-block">
            • "Pourquoi ce code ne fonctionne pas : [ton code]"<br/>
            • "Corrige les erreurs TypeScript dans mon projet"<br/>
            • "Mon API retourne 500, aide-moi à trouver pourquoi"<br/>
            • "Débugge cette fonction qui donne des résultats incorrects"
          </div>

          <h3>Apprentissage</h3>
          <div className="code-block">
            • "Explique-moi les Promises en JavaScript"<br/>
            • "Comment fonctionne useState en React ?"<br/>
            • "Montre-moi des exemples d'utilisation de map() et filter()"<br/>
            • "Quelle est la différence entre let, const et var ?"
          </div>

          <h3>Optimisation</h3>
          <div className="code-block">
            • "Optimise ce code pour de meilleures performances"<br/>
            • "Refactorise cette fonction pour la rendre plus lisible"<br/>
            • "Applique les meilleures pratiques à mon projet"<br/>
            • "Réduis la taille de mon bundle JavaScript"
          </div>
        </div>

        <div className="section">
          <h2>🎮 Essaye maintenant !</h2>
          <div className="interactive-demo">
            <h3>Analyseur de requêtes</h3>
            <p>Entre ce que tu veux faire et je te dirai comment me le demander</p>
            <input
              type="text"
              className="demo-input"
              placeholder="Ex: Je veux créer un site web..."
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
            />
            <button className="demo-button" onClick={handleAnalyze}>
              Analyser
            </button>
            {suggestion && (
              <div className="demo-output">
                {suggestion}
              </div>
            )}
          </div>
        </div>

        <div className="section">
          <h2>💡 Conseils Pro</h2>

          <div className="tip-box">
            <strong>✨ Astuce 1 : Itération</strong>
            <p>N'hésite pas à me demander des modifications ! "Change la couleur en bleu", "Ajoute une fonction pour...", "Améliore le style de..."</p>
          </div>

          <div className="tip-box">
            <strong>✨ Astuce 2 : Questions multiples</strong>
            <p>Tu peux me poser plusieurs questions d'un coup : "Explique-moi les hooks React et crée un exemple d'utilisation"</p>
          </div>

          <div className="tip-box">
            <strong>✨ Astuce 3 : Fichiers multiples</strong>
            <p>Je peux créer et modifier plusieurs fichiers en même temps pour des projets complets</p>
          </div>

          <div className="warning-box">
            <strong>⚠️ Important :</strong>
            <p>Plus tu es précis, meilleurs seront mes résultats. Donne-moi des détails sur ce que tu veux !</p>
          </div>
        </div>

        <div className="section">
          <h2>🚀 Workflow typique</h2>
          <ul>
            <li><strong>Étape 1 :</strong> Décris ce que tu veux créer de manière détaillée</li>
            <li><strong>Étape 2 :</strong> Je génère le code et crée les fichiers nécessaires</li>
            <li><strong>Étape 3 :</strong> Je teste localement pour vérifier que tout fonctionne</li>
            <li><strong>Étape 4 :</strong> Je déploie automatiquement sur Vercel</li>
            <li><strong>Étape 5 :</strong> Tu reçois le lien de ton application en ligne !</li>
          </ul>
        </div>

        <div className="section">
          <h2>❓ Questions Fréquentes</h2>

          <h3>Q : Dois-je connaître la programmation ?</h3>
          <p>Non ! Tu peux simplement décrire ce que tu veux et je m'occupe du code. Mais si tu veux apprendre, je peux aussi t'expliquer.</p>

          <h3>Q : Quels langages tu supportes ?</h3>
          <p>Tous les langages courants : JavaScript, TypeScript, Python, Java, C++, Go, Rust, PHP, Ruby, et bien d'autres !</p>

          <h3>Q : Peux-tu modifier du code existant ?</h3>
          <p>Oui ! Montre-moi le code et dis-moi ce que tu veux changer.</p>

          <h3>Q : Combien de temps ça prend ?</h3>
          <p>Généralement quelques secondes pour du code simple, quelques minutes pour des projets complets avec déploiement.</p>
        </div>

        <div className="section" style={{textAlign: 'center', paddingTop: '2rem'}}>
          <h2>🎉 Prêt à commencer ?</h2>
          <p style={{fontSize: '1.2rem', color: '#667eea', fontWeight: 'bold', marginTop: '1rem'}}>
            Dis-moi simplement ce que tu veux créer !
          </p>
        </div>
      </div>
    </div>
  )
}
