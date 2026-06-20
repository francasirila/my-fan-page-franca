import Link from "next/link";

export default function Nav() {
  return (
    <nav style={{ display: "flex", 
    justifyContent: "end",
    gap: "30px", 
    marginBottom: "1rem", 
    width: "96vw", 
    height:"10vh", 
    textDecoration: "none",
    color: "white",
    
    }}>
    
     <div style ={{fontWeight: "bold", fontSize: "20px", color: "pink"}}>
     </div>
      <Link href="/" style ={{fontWeight: "bold", textDecoration: "none", color: "white",fontSize: "30px",marginTop:"25px"}}>Home</Link>
      <Link href="/about" style ={{fontWeight: "bold", textDecoration: "none", color: "white",fontSize: "30px",marginTop:"25px"}}>About</Link>
      
    </nav>
  );
}