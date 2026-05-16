import Button from "../Component/Button";
import { Card } from "../Component/Card";
import { PlusIcon } from "../icons/Plus";
import { ShareIcon } from "../icons/ShareIcon";
import { CreateContentModal } from "../Component/CreateContentModal";
import { useEffect, useState } from "react";
import { getContent, shareBrain } from "../Services/contentApi";
import { Sidebar } from "../Component/Sidebar";
import { deleteContent } from "../Services/contentApi";
export default function Dashbord() {
  const [modalOpen, setModalOpen] = useState(false);
  const [contents, setContents] = useState([]);
  const fetchContent = async () => {
    try {
      const response = await getContent();
      setContents(response.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchContent();
  }, []);

  const handleDelete = async (id: string) => {
    try {
      await deleteContent(id);
      setContents((prev) => prev.filter((item: any) => item._id !== id)); // ✅ remove from UI instantly
    } catch (error) {
      console.log("Delete failed:", error);
    }
  };
  return (
    <div className="flex">
      <Sidebar onSelect={(key) => console.log(key)} />
      <main className="ml-48 flex-1 p-6">
        <div className="p-4 min-h-screen bg-gray-100">
          <CreateContentModal
            open={modalOpen}
            onClose={() => setModalOpen(false)}
            onSuccess={fetchContent}
          />
          <div className="flex gap-5 justify-end">
            <Button
              onClick={() => setModalOpen(true)}
              variant="primary"
              text="Add Content"
              startIcon={<PlusIcon />}
            />
            <Button
              variant="secondary"
              text="Share Brain"
              startIcon={<ShareIcon />}
              onClick={async () => {
                try {
                  const response = await shareBrain(true);
                  const shareUrl = `http://localhost:5173/share/${response.data.hash}`;

                  // Copy to clipboard instead of ugly alert
                  await navigator.clipboard.writeText(shareUrl);
                  alert("Link copied to clipboard! 📋"); // or use a toast
                } catch (error) {
                  console.log("Share failed:", error);
                }
              }}
            />
          </div>
          <div className="flex gap-5 mt-5 flex-wrap">
            {contents.map((item: any) => (
              <Card
                key={item._id}
                id={item._id}
                title={item.title}
                link={item.link}
                type={item.contentType}
                tags={item.tags}
                onShare={() => console.log("shared")}
                onDelete={() => handleDelete(item._id)} // ✅ pass id here
              />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
