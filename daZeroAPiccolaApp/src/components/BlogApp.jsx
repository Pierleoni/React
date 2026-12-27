import React, { useState } from 'react'
import PostForm from './PostForm';
import PostList from './PostList';
// Dichiaro componente 
const BlogApp = () => {
  // Dichiaro stato e lo inizializzo come array vuoto
  const [posts, setPosts] = useState([]);
  // Funzione per aggiungere un post 
  // Prende in ingresso un post 
  const aggiungiPost = (post) => {
    // Crea un nuovo array (senza modificare il vecchio) con i post precedenti
    // più il nuovo post, a cui aggiungo un id univoco generato con Date.now()
    setPosts((prev) => [...prev, { ...post, id: Date.now() }])
  }
  return (
    <div>
      {/* Renderizzo PostForm
        e PostList e gli passo a ciascuno delle 
        props*/}
      <PostForm aggiungiPost={aggiungiPost} />
      <PostList posts={posts} />
    </div>
  )
}

export default BlogApp