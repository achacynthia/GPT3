import React from 'react'
import './article.css'

const Article = ({ imgUrl, date, title }) => {
  return (
    <div className="gpt3__blog-article">
      <div className="gpt3__blog-article-image">
        <img src={imgUrl} alt="blog_image" />
      </div>
      <div className="gpt3__blog-article-content">
        <p>{date}</p>
        <h3>{title}</h3>
        <a href="#blog">Read Full Article</a>
      </div>
    </div>
  )
}

export default Article

