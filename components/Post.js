"use client";
import { useEffect } from "react";
import { use } from 'react';
import { useState } from 'react';

export default function Post({params}) {
    const unwrappedParams = use(params);
    const id = unwrappedParams.id;
    const [post, setPost] = useState(null);
    useEffect(() => {
        fetch(process.env.NEXT_PUBLIC_API_URL + '/post/'+id)
            .then(response => response.json())
            .then(data => {
                setPost(data);
                console.log(data);  // Log the fetched post data
                // You can set the data to state here if needed
            })
            .catch(error => console.error('Error fetching post:', error));
    }, []);


    return <>
    {post && <main className="container mx-auto px-4 py-6">
        <h2 className="text-4xl font-bold mb-4">{post.title}</h2>
        <p className="text-gray-500">Published on {post.created_at_formatted}</p>
        <img src={post.image} alt="Post Image" className="my-4"/>
        <p>{post.description}</p>
    </main>
    }
    </>
}