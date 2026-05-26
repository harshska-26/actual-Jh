
export const EachUser = ({e, handleDel, handleEdit}) => {
    const {id, age, email, name} = e;
    return(
        <div className="each-user-container">
            <h2>Name:{name}</h2>
            <h2>Email:{email}</h2>
            <h2>Age:{age}</h2>
            <h2>id:{id}</h2>
            <button onClick={() => handleDel(id)}>Delete</button>
            <button onClick={() => handleEdit(e)}>Edit</button>
        </div>
    )
}