import { useParams } from "react-router-dom"
function ProfilePages() {
  const params = useParams()
  return (
    <div>ProfilePages {params.profilesID}</div>
  )
}

export default ProfilePages