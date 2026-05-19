import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { ArrowLeftIcon } from "lucide-react";
import toast from "react-hot-toast";
import api from "../lib/axios";

const CreatePage = () => {
  const navigate = useNavigate();
  const [note, setNote] = useState({ title: "", content: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!note.title.trim() || !note.content.trim()) {
      toast.error("Please fill in all fields");
      return;
    }

    setLoading(true);

    try {
      await api.post("/notes", note);
      toast.success("Note created successfully");
      navigate("/");
    } catch (error) {
      console.log("Error creating notes: ", error);
      toast.error("Failed to create note");
    } finally {
      setLoading(false);
      setNote({ title: "", content: "" });
    }
  };

  return (
    <div className="min-h-screen bg-base-200">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <Link to={"/"} className="btn btn-ghost mb-6">
            <ArrowLeftIcon className="size-5" />
            Back to Notes
          </Link>

          <div className="card bg-base-100">
            <div className="card-body">
              <h2 className="card-title text-2xl mb-4 ml-5">Create New Note</h2>
              <form onSubmit={handleSubmit}>
                <div className="mb-4 flex flex-col p-6 gap-2 w-full">
                  <label className="label px-0 font-bold ml-1 text-lg">
                    <span className="label-text text-base">Title</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Note Title"
                    value={note.title}
                    onChange={(e) =>
                      setNote({ ...note, title: e.target.value })
                    }
                    className="input input-bordered w-full outline-none p-6"
                  />
                </div>
                <div className="flex flex-col p-6 gap-2 w-full">
                  <label className="label px-0 font-bold ml-1 text-lg">
                    <span className="label-text text-base">Content</span>
                  </label>
                  <textarea
                    placeholder="Write your note here..."
                    className="textarea textarea-bordered h-32 w-full outline-none p-6"
                    value={note.content}
                    onChange={(e) =>
                      setNote({ ...note, content: e.target.value })
                    }
                  />
                </div>
                <div className="card-actions justify-end p-6">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading}
                  >
                    {loading ? (
                      <span className="loading loading-spinner"></span>
                    ) : (
                      "Create Note"
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatePage;
