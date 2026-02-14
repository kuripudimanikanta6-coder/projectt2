import { Component } from "react";
import CourseCard from "./CourseCard";

export default class App extends Component{
  constructor(){
    super();
    this.state={course:[
      {name:"Data Structure and Algorithms", duration:"40hrs", price:"Rs.100", img:"image1.png"},
      {name:"Java Programming", duration:"30hrs", price:"Rs.80", img:"image2.png"},
      {name:"React Js", duration:"40hrs", price:"Rs.120", img:"image3.png"},
      {name:"Machine Learning", duration:"35hrs", price:"Rs.200", img:"image.png"},

    ]}
  }
  render(){
    const{course} = this.state;
    return(
      <div>
        <div className='app'>
        <div className='header'>Course Catalog - 2500040223-K.Manikanta</div>
        <div className='section'>
          {course.map((data)=>(
            <CourseCard data = {data}/>
          ))}
        </div>
        <div className='footer'>Copyright @ 2026.All rights reserved. - K.Manikanta-KLU</div>
        </div>
      </div>
    )
  }
}