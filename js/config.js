/**
 * Configuration du carrousel.
 * Modifiez uniquement ce fichier pour changer les images ou le comportement.
 */
window.CAROUSEL_CONFIG = {
    /** Activer le défilement automatique au chargement. */
    autoplay: true,

    /** Délai en millisecondes entre deux changements automatiques. */
    delay: 4000,

    /** Mettre en pause automatiquement au survol / focus. */
    pauseOnHover: true,

    /**
     * Liste des images.
     * - src  : URL de l'image
     * - alt  : description textuelle (obligatoire pour l'accessibilité)
     */
    images: [
        { src: "https://picsum.photos/id/1015/1200/600", alt: "Rivière au pied de montagnes" },
        { src: "https://picsum.photos/id/1025/1200/600", alt: "Portrait d'un chien" },
        { src: "https://picsum.photos/id/1035/1200/600", alt: "Paysage vallonné brumeux" },
        { src: "https://picsum.photos/id/1043/1200/600", alt: "Forêt au lever du jour" },
        { src: "https://picsum.photos/id/1050/1200/600", alt: "Cascade au milieu des roches" },
        { src: "https://picsum.photos/id/1060/1200/600", alt: "Vue aérienne d'une côte" },
        { src: "https://picsum.photos/id/1070/1200/600", alt: "Chemin de campagne" },
        { src: "https://picsum.photos/id/1080/1200/600", alt: "Plage et horizon dégagé" }
    ]
};