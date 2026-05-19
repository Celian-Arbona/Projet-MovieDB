const CONFIG = Object.freeze({
    API_KEY: 'c88c018d27d42b4282749b35ccf65e22',
    BASE_URL: 'https://api.themoviedb.org/3',
    IMG_BASE: 'https://image.tmdb.org/t/p',
    IMG_SIZES: {
        poster: '/w500',
        backdrop: '/original',
        profile: '/w300',
        thumbnail: '/w200'
    },
    LANG: 'fr-FR',
    PLACEHOLDER_IMG: 'data:image/svg+xml,' + encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="500" height="750" fill="%23E7E7E7">' +
        '<rect width="500" height="750"/>' +
        '<text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" ' +
        'font-family="Roboto,sans-serif" font-size="24" fill="%23999">Image indisponible</text></svg>'
    ),
    PLACEHOLDER_PROFILE: 'data:image/svg+xml,' + encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="400" fill="%23E7E7E7">' +
        '<rect width="300" height="400"/>' +
        '<text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" ' +
        'font-family="Roboto,sans-serif" font-size="60" fill="%23999">🥷​</text></svg>' // NINJA !!! pour les acteurs sans images
    )
});
