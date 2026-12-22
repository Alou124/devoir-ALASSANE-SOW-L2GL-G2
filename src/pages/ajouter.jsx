import { useState } from "react";

function ajouter({ onAjouter }) {
const [titre,setTitre]=useState("")
const [Realisateur,setRealisateur]=useState("")
const [Annee,setAnnee]=useState("")
const [Note,setNote]=useState(0)
const [genre,setGenre]=useState('Action')

  return (
    <div className="row justify-content-center">
      <div className="col-lg-8">
        <h2 className="mb-4">Ajouter un film</h2>
        <form className="card card-body shadow-sm" >
         
          <div className="mb-3">
            <label className="form-label">Titre *</label>
            <input className="form-control" name="titre" required value={titre} onChange={(e)=> setTitre(e.target.value)} />
          </div>
          <div className="mb-3">
            <label className="form-label">Réalisateur *</label>
            <input className="form-control" name="realisateur" required value={Realisateur} onChange={(e)=> setRealisateur(e.target.value)} />
          </div>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Année *</label>
              <input type="number" min="1888" max="2100" className="form-control" name="annee"  required value={Annee} onChange={(e)=> setAnnee(e.target.value)} />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">Note sur 10 *</label>
              <input type="number" min="0" max="10" className="form-control" name="note"  required  value={Note} onChange={(e)=>setNote(e.target.value)}/>
            </div>
          </div>
          <div className="mb-3">
            <label className="form-label">Genre *</label>
            <select className="form-select" name="genre" value={genre} onChange={(e)=>setGenre(e.target.value)} required>
              <option value="">Choisir un genre</option>
              <option>Action</option>
              <option>Comédie</option>
              <option>Drame</option>
              <option>Romance</option>
              <option>Science-fiction</option>
              <option>Thriller</option>
              <option>Animation</option>
            </select>
          </div>
          <div className="mb-4">
            <label className="form-label">URL de l'affiche (facultatif)</label>
            <input type="url" className="form-control" name="image" placeholder="https://..." />
          </div>
          <div className="d-flex gap-2">
            <button className="btn btn-primary" type="submit">Enregistrer</button>
            <button className="btn btn-secondary" type="button" >Réinitialiser</button>
          </div>
        </form>
      </div>
    </div>
  );
}
export default ajouter;