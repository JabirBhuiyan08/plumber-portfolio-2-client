/**
 * Tiny imgbb client.
 *
 * imgbb hosts images for free. We use it from the dashboard so the admin
 * doesn't need to host or manage uploads themselves.
 *
 * Docs: https://api.imgbb.com/
 */

const IMGBB_ENDPOINT = 'https://api.imgbb.com/1/upload';

export type ImgbbUploadResult = {
  url: string;
  thumbUrl: string;
  deleteUrl?: string;
  width?: number;
  height?: number;
  size?: number;
};

type ImgbbResponse = {
  data?: {
    url?: string;
    display_url?: string;
    image?: { url?: string };
    thumb?: { url?: string };
    delete_url?: string;
    width?: string | number;
    height?: string | number;
    size?: string | number;
  };
  success?: boolean;
  error?: { message?: string };
  status_txt?: string;
};

function getImgbbApiKey(): string {
  const key = process.env.NEXT_PUBLIC_IMGBB_API_KEY;
  if (!key || key.startsWith('replace-')) {
    throw new Error(
      'Image upload is not configured. Set NEXT_PUBLIC_IMGBB_API_KEY in your .env.local.',
    );
  }
  return key;
}

/**
 * Upload a single file to imgbb and return its hosted URLs.
 */
export async function uploadImageToImgbb(file: File): Promise<ImgbbUploadResult> {
  const apiKey = getImgbbApiKey();

  const formData = new FormData();
  formData.append('image', file);
  // 0 = no expiration. imgbb accepts numeric strings for query params here.
  const url = `${IMGBB_ENDPOINT}?key=${encodeURIComponent(apiKey)}`;

  const response = await fetch(url, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    let message = `imgbb upload failed (${response.status})`;
    try {
      const payload = (await response.json()) as ImgbbResponse;
      if (payload?.error?.message) message = payload.error.message;
      else if (payload?.status_txt) message = payload.status_txt;
    } catch {
      /* ignore */
    }
    throw new Error(message);
  }

  const payload = (await response.json()) as ImgbbResponse;
  if (!payload.success || !payload.data) {
    throw new Error(payload.error?.message ?? 'imgbb upload failed.');
  }

  const data = payload.data;
  const directUrl = data.image?.url || data.display_url || data.url;
  if (!directUrl) {
    throw new Error('imgbb upload succeeded but did not return a URL.');
  }

  return {
    url: directUrl,
    thumbUrl: data.thumb?.url || directUrl,
    deleteUrl: data.delete_url,
    width: typeof data.width === 'string' ? Number(data.width) : data.width,
    height: typeof data.height === 'string' ? Number(data.height) : data.height,
    size: typeof data.size === 'string' ? Number(data.size) : data.size,
  };
}

/**
 * Upload many files in parallel. Resolves with the URLs in the original order.
 * If any upload fails, the rejection is forwarded so the caller can surface it.
 */
export async function uploadImagesToImgbb(files: File[]): Promise<ImgbbUploadResult[]> {
  return Promise.all(files.map((file) => uploadImageToImgbb(file)));
}
