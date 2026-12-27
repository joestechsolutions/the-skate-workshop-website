import { secondReaderResponse } from '@/lib/second-reader-page'

// /second-reader: the page behind the link in the second reader's mail (src/lib/second-reader-page.ts). It is the same for
// everybody and knows nothing: the link's one-time word stands behind "#", which a browser sends to no server, and the
// page's own script asks our function for the rest.

export const dynamic = 'force-dynamic'

export function GET() {
  return secondReaderResponse()
}
