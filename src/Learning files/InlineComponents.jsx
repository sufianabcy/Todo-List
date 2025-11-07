//import "../CSS/Style.css"
// const header = {color: "blueviolet" , fontSize:"140px" }

import styles from "./InlineComponent.module.css"
export default function InlineComponents(){
    return <div>
       {/* <h1 style={header}> Inline Components</h1> */}
       {/* <h1 className="header"> Style sheet Components</h1> */}
       <h1 className={styles.header}> Inline Component</h1> 
    </div>
}