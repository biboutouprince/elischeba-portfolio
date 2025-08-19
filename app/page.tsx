import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Calendar,
  Users,
  TrendingUp,
  Award,
  ExternalLink,
  Palette,
} from "lucide-react";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/5 to-accent/5 py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-4xl font-bold text-white">
              EI
            </div>
            <h1 className="font-serif text-4xl md:text-6xl font-bold text-foreground mb-4">
              ELISCHEBA RUHUELLE
            </h1>
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-primary mb-6">
              IKOUADA KANGA
            </h2>
            <p className="text-xl text-muted-foreground mb-2">
              Community Manager
            </p>
            <p className="text-lg text-accent font-medium">
              Spécialiste en Communication Digitale
            </p>
          </div>

          <p className="text-lg text-foreground/80 max-w-3xl mx-auto mb-8 leading-relaxed">
            Passionnée par la communication digitale, je mets en œuvre des
            stratégies créatives et engageantes pour valoriser les marques en
            ligne. Dynamique, rigoureuse et à l'écoute des tendances, je
            maîtrise les outils essentiels du marketing numérique pour bâtir une
            présence digitale cohérente, innovante et humaine.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              <Mail className="w-4 h-4 mr-2" />
              Me Contacter
            </Button>
            <Button variant="outline" size="lg">
              <Award className="w-4 h-4 mr-2" />
              Voir mes Projets
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-12 px-4 bg-card">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            <div className="flex flex-col items-center">
              <Mail className="w-6 h-6 text-primary mb-2" />
              <p className="text-sm text-muted-foreground">Email</p>
              <p className="font-medium">elischebaikouada@gmail.com</p>
            </div>
            <div className="flex flex-col items-center">
              <Phone className="w-6 h-6 text-primary mb-2" />
              <p className="text-sm text-muted-foreground">Téléphone</p>
              <p className="font-medium">+241 77072786</p>
            </div>
            <div className="flex flex-col items-center">
              <Linkedin className="w-6 h-6 text-primary mb-2" />
              <p className="text-sm text-muted-foreground">LinkedIn</p>
              <p className="font-medium">Elischeba IKOUADA</p>
            </div>
            <div className="flex flex-col items-center">
              <MapPin className="w-6 h-6 text-primary mb-2" />
              <p className="text-sm text-muted-foreground">Localisation</p>
              <p className="font-medium">Libreville, Gabon</p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-3xl font-bold text-center mb-12">
            Expérience Professionnelle
          </h2>

          <div className="space-y-8">
            <Card className="border-l-4 border-l-accent">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-xl">Community Manager</CardTitle>
                    <CardDescription className="text-accent font-medium">
                      FLO_SHOP
                    </CardDescription>
                  </div>
                  <Badge variant="secondary">Projet 2025</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-foreground/80 mb-3">
                  Création et animation d'une boutique en ligne dédiée à la mode
                  féminine :
                </p>
                <ul className="space-y-2 text-foreground/80">
                  <li>• Élaboration de la charte éditoriale</li>
                  <li>• Rédaction de publications percutantes</li>
                  <li>• Conception de visuels sur Canva</li>
                  <li>• Veille concurrentielle et analyse des performances</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-primary">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-xl">Community Manager</CardTitle>
                    <CardDescription className="text-primary font-medium">
                      SOURIRE.GA
                    </CardDescription>
                  </div>
                  <Badge variant="secondary">Projet 2025</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-foreground/80 mb-3">
                  Communication digitale d'une plateforme de services dentaires
                  :
                </p>
                <ul className="space-y-2 text-foreground/80">
                  <li>• Développement de l'image de marque</li>
                  <li>• Gestion de la communauté</li>
                  <li>• Création de contenu pédagogique et promotionnel</li>
                  <li>• Coordination d'équipe projet</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-primary">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-xl">Manager</CardTitle>
                    <CardDescription className="text-primary font-medium">
                      LE BOURGEOIS DISCOTHÈQUE
                    </CardDescription>
                  </div>
                  <Badge variant="secondary">Avril 2023 – Octobre 2023</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-foreground/80">
                  <li>• Élaboration de la stratégie marketing</li>
                  <li>• Supervision de l'équipe et gestion client</li>
                  <li>• Suivi des ventes et reporting au PDG</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-16 px-4 bg-card">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-3xl font-bold text-center mb-12">
            Compétences & Expertise
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2 text-primary" />
                  Compétences Techniques
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-2">
                    <Badge>Stratégie de communication digitale</Badge>
                    <Badge>Création de contenu visuel et vidéo</Badge>
                    <Badge>Gestion de communauté</Badge>
                    <Badge>Relation client</Badge>
                    <Badge>Calendrier éditorial</Badge>
                    <Badge>Rédaction web</Badge>
                    <Badge>Campagne d'Emailing</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Users className="w-5 h-5 mr-2 text-accent" />
                  Outils Maîtrisés
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div>
                    <p className="font-medium mb-2">Réseaux Sociaux :</p>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline">Facebook</Badge>
                      <Badge variant="outline">Instagram</Badge>
                      <Badge variant="outline">TikTok</Badge>
                      <Badge variant="outline">WhatsApp Business</Badge>
                    </div>
                  </div>
                  <div>
                    <p className="font-medium mb-2">Outils Créatifs :</p>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline">Canva</Badge>
                      <Badge variant="outline">CapCut</Badge>
                      <Badge variant="outline">Photoshop</Badge>
                      <Badge variant="outline">Word</Badge>
                      <Badge variant="outline">Excel</Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-3xl font-bold text-center mb-12">
            Portfolio
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="group hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Palette className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-lg">Flo_shop</CardTitle>
                <CardDescription>Design pour réseaux sociaux</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Création de visuels engageants pour campagne Instagram
                </p>
                <a href="https://www.canva.com/design/DAGqEQKBHVQ/MKGC-urk7qjTL-lRmYTtkg/edit?ui=eyJEIjp7IlQiOnsiQSI6IlBCNHB6bURHbUh3SEJGejUifX19&utm_content=DAGqEQKBHVQ&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton">
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors bg-transparent"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Voir le projet
                  </Button>
                </a>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mb-4">
                  <Palette className="w-6 h-6 text-accent" />
                </div>
                <CardTitle className="text-lg">Sourire.ga</CardTitle>
                <CardDescription>Identité visuelle</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Développement de charte graphique pour marque
                </p>
                <a href="https://www.canva.com/design/DAGqsO_WctY/1HHTT4NJvttMOWkkp1ML6A/edit?ui=eyJEIjp7IlQiOnsiQSI6IlBCZlFSR2ZQcHdndjYyNnEifX19&utm_content=DAGqsO_WctY&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton">
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors bg-transparent"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Voir le projet
                  </Button>
                </a>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Palette className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-lg">Projet 3</CardTitle>
                <CardDescription>Contenu promotionnel</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Création de supports marketing pour événement
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors bg-transparent"
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Voir le projet
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-8">
            <a href="https://www.canva.com/">
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                <Palette className="w-4 h-4 mr-2" />
                Voir tous mes projets Canva
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Formation Section */}
      <section className="py-6 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-3xl font-bold text-center mb-12">
            Formation
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle>ECOLE 241</CardTitle>
                <CardDescription>2025</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-foreground/80">
                  <li>• Attestation de réussite en Marketing Digital</li>
                  <li>• Certificats en ligne (Alison) :</li>
                  <li className="ml-4">- Marketing digital</li>
                  <li className="ml-4">- Marketing des médias sociaux</li>
                  <li className="ml-4">- Design Thinking</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Baccalauréat - Série B</CardTitle>
                <CardDescription>
                  Lycée Vincent de Paul Nyonda - 2017
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <p className="font-medium mb-2">Langues parlées :</p>
                    <div className="flex flex-wrap gap-2">
                      <Badge>Français : lu, parlé et écrit</Badge>
                      <Badge variant="outline">Anglais : notions de base</Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Interests Section */}
      <section className="py-16 px-4 bg-card">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-3xl font-bold text-center mb-12">
            Centres d'Intérêt
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-medium mb-2">Lecture</h3>
                <p className="text-sm text-muted-foreground">
                  Passion pour la découverte et l'apprentissage continu
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-medium mb-2">Développement Personnel</h3>
                <p className="text-sm text-muted-foreground">
                  Participation à des formations et conférences
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-medium mb-2">Course à Pied</h3>
                <p className="text-sm text-muted-foreground">
                  Pratique régulière pour maintenir l'équilibre
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <p className="mb-4">
            Prête à collaborer sur votre prochain projet digital ?
          </p>
          <Button variant="secondary" size="lg">
            <Mail className="w-4 h-4 mr-2" />
            Contactez-moi
          </Button>
        </div>
      </footer>
    </div>
  );
}
