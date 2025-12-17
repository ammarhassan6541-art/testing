import { Link } from 'react-router-dom'


function Navbar() {
return (
<div className="bg-sky-600 text-white p-4 flex justify-between">
<h1 className="font-bold text-xl">Weather App</h1>
<div className="space-x-4">
<Link to="/">Home</Link>
<Link to="/about">About</Link>
</div>
</div>
)
}


export default Navbar