import axios from "axios";

export default function BottomPanel({ bestRoute }) {
  if (!bestRoute) return null;

  const distance = (bestRoute.distance / 1000).toFixed(2);
  const duration = Math.ceil(bestRoute.duration / 60);
   const ridebook=async(e)=>{
     const res=await axios.post("http://localhost:5001/ridebook",);
     alert(res.data);
   }
  return (
    <div style={styles.container}>
      <h3>⭐ AI Recommended Route</h3>

      <p>Distance: {distance} km</p>
      <p>ETA: {duration} min</p>

      <button style={styles.button} onClick={ridebook}>Book Ride</button>
    </div>
  );
}

const styles = {
  container: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    background: "white",
    padding: "20px",
    boxShadow: "0 -2px 10px rgba(0,0,0,0.2)",
    borderTopLeftRadius: "20px",
    borderTopRightRadius: "20px"
  },
  button: {
    width: "100%",
    padding: "10px",
    background: "blue",
    color: "white",
    border: "none",
    borderRadius: "10px",
    marginTop: "10px"
  }
};