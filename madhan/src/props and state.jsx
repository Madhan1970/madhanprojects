// import  { Component } from 'react'

//  class Mani extends Component {
//     constructor (props){
//         Super(props)
//         this.state={
//             count:0
//         };
//     }
//     increment =()=>{
//         this.setState({
//             count:this.state.count+1
//         })
//     }
//   render() {
//     return (
//       <div>
//         <h1>
//             count:{this.State.count}
//         </h1>
//         <button onClick={this.increament}>click</button>
//       </div>
//     )
//   }
// }
// export default Mani;

import { Component } from 'react'

 class Ps extends Component {
  constructor(props){
    super(props)
      this.state={
        count:0
      };
    }
      increment =()=>{
        this.setState({
           count:this.state.count+1
        })
  }
  render() {
    return (
      <div>
        <h1>
          count:{this.state.count}
        </h1>
        <button onClick={this.increment}>click mee to count</button>
      </div>
    )
  }
};
  export default Ps;

