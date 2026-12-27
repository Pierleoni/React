import React from 'react'
// Dichiaro componente che come prop prende l'array  dei posts e lo destruttura
const PostList = ({posts}) => {
  return (
    <div>
        {/* Itera su questa array e per ciascun post */}
        {posts.map((post)=>(
            //  Per ogni post renderizzo un article indicizzato per l'id del post
            <article key={post.id}>
                <h3>{post.titolo}</h3>
                <p>{post.contenuto}</p>
            </article>
        ))}
    </div>
  )
}

export default PostList