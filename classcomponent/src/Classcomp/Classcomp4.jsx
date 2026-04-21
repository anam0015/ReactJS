import React, { Component } from 'react'

  
export default class Classcomp4 extends Component {
    state={
        count:0
    }
  render() {
    return (
      <div><h1>Class comp4</h1>

        <button onClick={()=> this.setState({count: this.state.count + 1})}> count: {this.state.count}
          count
        </button>
        
      </div>
     
    )
  }
}
