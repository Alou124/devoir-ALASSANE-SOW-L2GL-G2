
export default function Films({url,titre,realisateur,annee}) {
    return (
        <div>
            <div className="card">
                <img src={url} alt="" className="card-img-top" />
                    <div className="card-body">
                        <h5 className="card-title">{titre}</h5>
                        <p className="card-text">{realisateur}</p>
                        <div>
                        <p className="card-text">{annee}</p>
                       </div>
                       <div className="row">
                        <div className="col">
                            <button className="btn">🩷 Favoris</button>
                        </div>
                        <div className="col">
                            <button className="btn btn danger">🗑️ Favoris</button>
                        </div>
                       </div>
                    </div>
            </div>
        </div>
    )

}