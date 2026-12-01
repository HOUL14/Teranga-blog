export default function ListeCommentaires({ commentaires }) {
  if (commentaires.length === 0) {
    return <p>Aucun commentaire pour le moment.</p>;
  }

  return (
    <ul className="liste-commentaires">
      {commentaires.map((com) => (
        <li key={com.id} className="commentaire-item">
          <strong>{com.name}</strong> ({com.email})
          <p>{com.body}</p>
        </li>
      ))}
    </ul>
  );
}