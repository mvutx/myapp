const Fifthcomponent = () =>{
    //variables enable us create dynamic websites(means that components of the websites will be changiing overtime. )
    // below declare some variable Note : variables are usually declared just before the return statement in Reactjs.
    let name = "Kivuti"
    let age = 18;
    let message = "I love programming"

    return(
        <div className="Fifthcomponent">
            <h1>Welcome to my fifth component</h1>
            {/*below we bind and use the variables name that we declared. */}
            <h5>My name is:{name}</h5>
            <h5>My age is:{age}</h5>
            <h1>And {message}</h1>
        </div>
    )
}

export default Fifthcomponent;