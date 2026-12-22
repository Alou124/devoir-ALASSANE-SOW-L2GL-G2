import Films from '../pages/Film';

export default function FilmCard() {
    const films = [
        { id: 1, titre: "Inception", realisateur: "Christopher Nolan", annee: 2010, genre: "Science-fiction", note: 9, image: "https://placehold.co/300x400?text=Inception" },
        { id: 2, titre: "Titanic", realisateur: "James Cameron", annee: 1997, genre: "Romance", note: 8, image: "https://placehold.co/300x400?text=Titanic" },
        { id: 3, titre: "Avatar", realisateur: "James Cameron", annee: 2009, genre: "Science-fiction", note: 9, image: "https://placehold.co/300x400?text=Avatar" },
        { id: 4, titre: "The Dark Knight", realisateur: "Christopher Nolan", annee: 2008, genre: "Action", note: 10, image: "https://placehold.co/300x400?text=Dark+Knight" },
        { id: 5, titre: "Gladiator", realisateur: "Ridley Scott", annee: 2000, genre: "Action", note: 8, image: "https://placehold.co/300x400?text=Gladiator" },
    ];

    return (
        <div className='row'>
            {films.map((film) => (
                <div className="col-md-4 col-lg-3" key={film.id}>
                    <div className="card p-3 shadow-sm border-0 h-100">
                        <Films
                            url={film.image}
                            titre={film.titre}
                            realisateur={film.realisateur}
                            annee={film.annee}
                        />
                    </div>
                </div>
            ))}
        </div>
    )
}