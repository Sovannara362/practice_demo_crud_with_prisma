import React from 'react'

export default async function page() {
  const res = await fetch('http://localhost:3000/api/v1/students');
  const students = await res.json()
  console
  return (
    <div>page</div>
  )
}
