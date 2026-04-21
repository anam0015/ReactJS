
import React, { Component } from 'react'

 class Classcomp3 extends Component {
 state={
    name:"Anam"
 }
 name1="Iram"
 
 changename= ()=>{
    this.setState({name: this.state.name = "Fatema"})
 }
 name2="Aayesha"
  render() {
    return (
      <div>
        <h1>Class comp3</h1>
      <h2>Good Morning {this.state.name}</h2>
      <button onClick={this.changename}>
        {this.state.name}

      </button>
      <h3>{this.name1}</h3>
      <h3>{this.name2}</h3>
      <h3>{this.name1="Haani"}</h3>
      <h4>{this.state.name="zainab"}</h4>
      </div>
    )
  }
}
export default Classcomp3
