import { StreamingWithFetch } from './StreamingWithFetch';
import { StreamingWithSDK } from './StreamingWithSDK';

export default function Page() {
  return (
    <div className="m-8 grid grid-cols-2 gap-4">
      <div className="border-r border-gray-300">
        <StreamingWithSDK />
      </div>
      <div>
        <StreamingWithFetch />
      </div>
    </div>
  );
}
