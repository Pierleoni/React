import React, { useEffect, useState } from 'react'

const CardPost = () => {
    const url = "https://jsonplaceholder.typicode.com/posts/1";
    const url2 = "https://jsonplaceholder.typicode.com/users/";
    const url3 = "https://jsonplaceholder.typicode.com/comments/"
    const [post, setPost] = useState(null);
    const [user, setUser] = useState(null);
    const [commenti, setCommenti] = useState([])

    useEffect(()=>{
        fetch(url).then((resp)=>resp.json()).then((post)=>{
            setPost(post)
            const userP = fetch(url+ post.userId).then((resp)=>resp.json());
            const commentiP = fetch(url2+"?postId="+post.id)
            .then((resp)=>resp.json());
        })
    },[])
  return (
    <div>

    </div>
  )
}

export default CardPost