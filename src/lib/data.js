// lib/data.js - All application constants and data

import {
  FileText, Building2, TrendingUp, Home, PiggyBank,
  Users, Award, Star, Shield, Clock, MessageCircle
} from 'lucide-react';

// export const services = [
//   { 
//     Icon: Users, 
//     title: "Assurance vie", 
//     // price: "25 $", 
//     desc: "Garantit un soutien économique à votre famille en cas d’imprévu.", 
//     highlight: "Protection financière pour vos proches" 
//   },
//   { 
//     Icon: Home, 
//     title: "Assurance hypothécaire", 
//     desc: "Protège votre hypothèque en cas de décès, maladie ou incapacité.", 
//     highlight: "Sécurisez votre maison et votre prêt" 
//   },
//   { 
//     Icon: Shield, 
//     title: "Assurance maladie grave", 
//     desc: "Versement forfaitaire en cas de diagnostic d’une maladie grave.", 
//     highlight: "Un soutien lors des moments difficiles" 
//   },
//   { 
//     Icon: Award, 
//     title: "Assurance invalidité", 
//     // partner: "Industrielle Alliance", 
//     desc: "Vous aide à maintenir votre niveau de vie si vous ne pouvez plus travailler.", 
//     highlight: "Revenu assuré en cas d’incapacité" 
//   },
//   { 
//     Icon: Clock, 
//     title: "Assurance auto et habitation", 
//     // products: "REER • REEE • CELI", 
//     desc: "Couverture personnalisée pour votre véhicule et votre résidence.", 
//     highlight: "Protection adaptée à vos biens" 
//   },
//   { 
//     Icon: PiggyBank, 
//     title: "REER – CELI – CELIAPP", 
//     // products: "REER • REEE • CELI", 
//     desc: "Accompagnement pour sélectionner le meilleur produit selon vos objectifs.", 
//     highlight: "Choix du bon compte d’épargne"
//   },
//    { 
//     Icon: FileText, 
//     title: "Préparation d’impôt", 
//     // products: "REER • REEE • CELI", 
//     desc: "Service complet pour particuliers afin de maximiser vos retours.", 
//     highlight: "Déclarations optimisées et conformes" 
//   },
//   { 
//     Icon: Building2, 
//     title: "Impôts pour entreprises (TPS, TVQ, etc.)", 
//     // products: "REER • REEE • CELI", 
//     desc: "Optimisation et conformité pour sociétés, travailleurs autonomes et PME.", 
//     highlight: "Gestion fiscale professionnelle" 
//   },
//    { 
//     Icon: TrendingUp, 
//     title: "Tenue de livres & Préparation des états financiers", 
//     // products: "REER • REEE • CELI", 
//     desc: "États financiers complets, clairs et conformes aux normes.", 
//     highlight: "Rapports fiables pour de meilleures décisions" 
//   }
// ];

// @/lib/data.js

export const services = [
  {
    title: "Assurance vie",
    desc: "Garantit un soutien économique à votre famille en cas d’imprévu.",
    highlight: "Protection financière pour vos proches",
    imageUrl: "https://images.unsplash.com/photo-1580480055271-6d7909c9c25e?w=1600&q=90" // Famille heureuse protégée
  },
  {
    title: "Assurance hypothécaire",
    desc: "Protège votre hypothèque en cas de décès, maladie ou incapacité.",
    highlight: "Sécurisez votre maison et votre prêt",
    imageUrl: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1600&q=90" // Belle maison québécoise avec clé
  },
  {
    title: "Assurance maladie grave",
    desc: "Versement forfaitaire en cas de diagnostic d’une maladie grave.",
    highlight: "Un soutien lors des moments difficiles",
    imageUrl: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1600&q=90" // Main réconfortante (émotion + confiance)
  },
  {
    title: "Assurance invalidité",
    desc: "Vous aide à maintenir votre niveau de vie si vous ne pouvez plus travailler.",
    highlight: "Revenu assuré en cas d’incapacité",
    imageUrl: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1600&q=90" // Personne en réadaptation avec soutien
  },
  {
    title: "Assurance auto et habitation",
    desc: "Couverture personnalisée pour votre véhicule et votre résidence.",
    highlight: "Protection adaptée à vos biens",
    imageUrl: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=1600&q=90" // Maison + voiture assurées (très propre)
  },
  {
    title: "REER – CELI – CELIAPP",
    desc: "Accompagnement pour sélectionner le meilleur produit selon vos objectifs.",
    highlight: "Choix du bon compte d’épargne",
    imageUrl: "https://images.unsplash.com/photo-1579621970588-5cb5b7c436af?w=1600&q=90" // Graphique de croissance + billets (épargne)
  },
  {
    title: "Préparation d’impôt",
    desc: "Service complet pour particuliers afin de maximiser vos retours.",
    highlight: "Déclarations optimisées et conformes",
    imageUrl: "https://images.unsplash.com/photo-1556155092-490a1ba16284?w=1600&q=90" // CPA femme qui travaille sur déclarations
  },
  {
    title: "Impôts pour entreprises (TPS, TVQ, etc.)",
    desc: "Optimisation et conformité pour sociétés, travailleurs autonomes et PME.",
    highlight: "Gestion fiscale professionnelle",
    imageUrl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1600&q=90" // Calculs fiscaux entreprise + rapports
  },
  {
    title: "Tenue de livres & Préparation des états financiers",
    desc: "États financiers complets, clairs et conformes aux normes.",
    highlight: "Rapports fiables pour de meilleures décisions",
    imageUrl: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=1600&q=90" // États financiers propres sur écran
  }
];

export const stats = [
  { value: "500+", label: "Clients satisfaits", Icon: Users },
  { value: "10+", label: "Ans d'expérience", Icon: Award },
  { value: "99%", label: "Satisfaction client", Icon: Star },
  { value: "25$", label: "À partir de", Icon: TrendingUp }
];

// export const navItems = [
//   { id: 'hero', label: 'Accueil', type: 'scroll' },
//   { id: 'services', label: 'Services', type: 'scroll' },
//   { id: 'contact', label: 'Contact', type: 'scroll' }
// ];

export const navItems = [
  { id: 'home', label: 'Accueil', url: '/' },
  { id: 'services', label: 'Services', url: '/services' },
  { id: 'contact', label: 'Contact', url: '/contact' }
];

export const navItemsWithServicesPage = [
  { id: '/', label: 'Accueil', type: 'link' },
  { id: '/services', label: 'Nos Services', type: 'link' },
  { id: '/contact', label: 'Contact', type: 'link' }
];

export const heroFeatures = [
  // { 
  //   Icon: Award, 
  //   title: "CPA Certifiés", 
  //   desc: "Expertise reconnue", 
  //   bgColor: "bg-blue-500" 
  // },
  // { 
  //   Icon: Shield, 
  //   title: "Confidentialité absolue", 
  //   desc: "Données 100% sécurisées", 
  //   bgColor: "bg-blue-500" 
  // },
  // { 
  //   Icon: Clock, 
  //   title: "Consultation gratuite", 
  //   desc: "Sans engagement", 
  //   bgColor: "bg-orange-500" 
  // },
  // { 
  //   Icon: MessageCircle, 
  //   title: "Consultations en ligne", 
  //   desc: "Partout au Québec", 
  //   bgColor: "bg-orange-500" 
  // },

  // Exemple – remplace les icones par ces URLs
{
  title: "Déclarations optimisées",
  desc: "Maximisation légale de tous vos crédits",
  imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=90" // Calculatrice + documents
},
{
  title: "Consultation 100% gratuite",
  desc: "Aucun engagement, réponse en 24h",
  imageUrl: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=200&q=90" // Femme souriante au téléphone
},
{
  title: "Service partout au Québec",
  desc: "En ligne ou en personne",
  imageUrl: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=200&q=90" // Carte du Québec stylisée
},
{
  title: "Satisfaction garantie",
  desc: "Ou remboursé à 100%",
  imageUrl: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=90" // Badge "garantie"
}
];

export const contactInfo = {
  phone: "5147466986",
  phoneDisplay: "(514) 746-6986",
  email: "Estherdesir@yahoo.ca",
  hours: [
    { day: "Lun - Ven", time: "9h00 - 17h00" },
    { day: "Samedi", time: "10h00 - 14h00" },
    { day: "Dimanche", time: "Fermé" }
  ]
};

