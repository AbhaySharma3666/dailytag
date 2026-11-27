import ChatPage from "../pages/private/ChatPage";

export default function ChatLayout() {
  return (
    <div className="fixed inset-0 h-dvh flex flex-col bg-page md:hidden overflow-hidden">
      <ChatPage />
    </div>
  );
}