import { Link } from "react-router-dom"

const DirectorList = ({ directors }) => {
  return (
    <ul>
      {directors.map(d => (
        <li key={d.id}>
          <Link to={d.id}>{d.name}</Link>
        </li>
      ))}
    </ul>
  )
}

export default DirectorList
