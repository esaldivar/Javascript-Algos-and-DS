import React from 'react'
import { Link } from 'react-router-dom'
import Editor from '../components/Editor'
import '../assets/styles/pages/algorithms.scss'

export default function Algorithms() {
  return (
    <div className="alg-page">
      <div className="alg-page__container">
        <div className="alg-page__editor">
          <Editor />
        </div>
        <div className="alg-page__editor">
          <Editor
            templates={{ typescript: 'export function solve(input:number):number{ return 42 }' }} 
            defaultLanguage='typescript'
          />
        </div>
      </div>
      <p>
        <Link to="/">← Back</Link>
      </p>
    </div>
  )
}
