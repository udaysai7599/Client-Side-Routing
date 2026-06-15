import { useParams } from "react-router-dom"

function MovieForm({ directors }) {
  const { directorId } = useParams()

  const director = directors.find(d => d.id === directorId)
  if (!director) return <h2>Director not found</h2>

  return (
    <div>
      <h2>Add New Movie</h2>
      <form>
        <button>Add New Movie</button>
      </form>
    </div>
  )
}

export default MovieForm

