import{Link} from "react-router-dom";
const PostItem = ({post ,username, userId}) => {

    const profileLink = userId ? `/profile/${userId}` : `/profile/${post?.user?._id}`

    return ( <div className="post-item">
        <div className="post-item-image-wrapper">
            <img src={post?.image?.url || "/default-image.png" } alt="" className="post-item-image" />
        </div>
        <div className="post-item-info-wrapper">
            <div className="post-item-info">
                <div className="post-item-author">
                    <strong>Author: </strong>
                  <Link className="post-item-username" 
                  to ={profileLink}>
                   {username ? username :  post?.user?.username} 
                  </Link>
                </div>
                <div className="post-item-date">
                    {new Date(post.createdAt).toDateString()}
                </div>
            </div>
            <div className="post-item-details">
                <h4 className="post-item-title">{post.title} </h4>
                <Link className="post-item-category" to = {`/posts/categories/${post.category} `}  >
                {post?.category }
                </Link>
            </div>
            <p className="post-item-description">
                {post?.description}
                Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                Temporibus delectus ducimus ad dolore distinctio quam!
                 Placeat doloribus a ea laudantium repudiandae possimus
                  incidunt molestias, quaerat accusamus ut, magni in.
                   Aliquid!
              orem ipsum dolor sit amet consectetur adipisicing elit. 
                Temporibus delectus ducimus ad dolore distinctio quam!
                 Placeat doloribus a ea laudantium repudiandae possimus
                  incidunt molestias, quaerat accusamus ut, magni in.
                   Aliquid!
        </p>
              
            <Link className="post-item-link" to={`/posts/details/${post?._id}`}>
            read More...</Link>

        </div>
    </div> );
}
 
export default PostItem;