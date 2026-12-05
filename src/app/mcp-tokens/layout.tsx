import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

/**
 * Ce fichier n'existe que pour le titre de l'onglet. La page est un composant client, qui ne peut
 * pas exporter de métadonnées ; ce layout serveur le fait à sa place, avec le libellé même de
 * l'entrée de navigation — le gabarit du layout racine y accole la marque.
 */
export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getTranslations("nav"))("mcpTokens") };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
