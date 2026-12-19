import { useParams } from "react-router-dom";

export default function BookDetailsPage() {
  const { id } = useParams<{ id: string }>();
  return <h1>Book details: {id}</h1>;
}