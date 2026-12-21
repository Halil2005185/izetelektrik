import { Navigate } from "react-router-dom"
import { getAdminToken } from "../../utils/adminToken"

function ProtectedRoute({ children }) {
    const token = getAdminToken()

    if (!token) {
        return <Navigate to="/admin/adminLogin26" />
    }

    return children
}

export default ProtectedRoute