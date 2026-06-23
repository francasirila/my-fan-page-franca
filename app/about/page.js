 
export default function About() {
  return (
    <main style={{width: "40vw", height: "40vh",color: "white",marginTop:"200px",marginLeft: "25vw", display: "block",
    textAlign: "center", justifyContent: "center",backgroundColor: "#590209b4",borderRadius: "10px",width: "50vw"}}>
      <h1 >Curated Couture</h1>

      <p style ={{color: "white", padding: "30px", fontSize: "25px"}}>Hi! feel free to reach me out</p>
        <label for="email">Email address:</label>
        <input type="text" id="email" name="email" placeholder="you@example.com"></input>
      <p style ={{padding: "30px", fontSize: "25px"}}>
        <label for="contact">Contacts:</label>
        <input type="text" id="contact" name="email" placeholder="enter no."></input>
      </p>
      <p style ={{fontSize: "23px"}}>
        <label for="comments">Comments:</label>
        <input type="text" id="comments" name="comments" placeholder="leave comment"></input>

      </p>
    </main>
  );
}