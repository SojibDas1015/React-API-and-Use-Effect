export default function DisplayData({user}) {
    const {name, company, address} = user;
    return (
        <div>
            <ul>
                <li>Name: {name}</li>
                <li>Company Name: {company.name}</li>
                <li>City: {address.city}</li>
            </ul>
        </div>
    )
}