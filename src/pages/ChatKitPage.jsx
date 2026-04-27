import { useEffect } from 'react';
import { useParams } from 'react-router-dom';

const WORKFLOW_ID_A = import.meta.env.VITE_CHATKIT_RAG_WORKFLOW_ID;
const WORKFLOW_ID_B = import.meta.env.VITE_CHATKIT_FINETUNE_WORKFLOW_ID;

const ChatKitPage = ({ variant }) => {
  const workflowId = variant === 'b' ? WORKFLOW_ID_B : WORKFLOW_ID_A;

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://cdn.platform.openai.com/deployments/chatkit/chatkit.js';
    script.async = true;
    document.head.appendChild(script);

    script.onload = async () => {
      await customElements.whenDefined('openai-chatkit');
      const chatkit = document.getElementById('chatkit-embed');
      if (!chatkit) return;
      chatkit.hidden = false;
      chatkit.setOptions({
        api: {
          async getClientSecret(existing) {
            const payload = { workflow_id: workflowId };
            if (existing) payload.refresh = existing;
            const response = await fetch('/api/chatkit/session', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(payload),
            });
            if (!response.ok) {
              const err = await response.json().catch(() => ({}));
              throw new Error(err.error || 'Failed to create ChatKit session');
            }
            const { client_secret } = await response.json();
            return client_secret;
          },
        },
      });
    };

    return () => {
      document.head.removeChild(script);
    };
  }, [workflowId]);

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', background: '#f5f5f5' }}>
      <openai-chatkit id="chatkit-embed" hidden style={{ width: 'min(680px, 100%)', height: 'min(760px, 100%)', borderRadius: '12px', overflow: 'hidden' }} />
    </div>
  );
};

export default ChatKitPage;
