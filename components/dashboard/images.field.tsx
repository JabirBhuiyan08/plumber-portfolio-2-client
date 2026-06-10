'use client';

import { useId, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, ImagePlus, Loader2, Trash2, UploadCloud } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { uploadImagesToImgbb } from '@/lib/imgbb';

type ImagesFieldProps = {
  label?: string;
  hint?: string;
  urls: string[];
  alts: string[];
  onChange: (next: { urls: string[]; alts: string[] }) => void;
  /** Maximum number of images to allow. Defaults to 8. */
  max?: number;
};

/**
 * Multi-image picker for the admin dashboard.
 *
 * - "Choose files" sends one or more files to imgbb and appends the returned
 *   URLs to the list.
 * - "Add by URL" lets the user paste an existing image URL.
 * - Each row has its own alt-text input plus reorder/delete controls.
 *
 * State is fully controlled — the parent owns `urls` and `alts`.
 */
export function ImagesField({
  label = 'Images',
  hint = 'JPG, PNG, or WEBP. Up to 32MB per image.',
  urls,
  alts,
  onChange,
  max = 8,
}: ImagesFieldProps) {
  const id = useId();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [pasteUrl, setPasteUrl] = useState('');
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const remaining = Math.max(0, max - urls.length);

  const setRow = (index: number, value: { url?: string; alt?: string }) => {
    const nextUrls = [...urls];
    const nextAlts = [...alts];
    if (value.url !== undefined) nextUrls[index] = value.url;
    if (value.alt !== undefined) nextAlts[index] = value.alt;
    onChange({ urls: nextUrls, alts: nextAlts });
  };

  const removeRow = (index: number) => {
    const nextUrls = urls.filter((_, i) => i !== index);
    const nextAlts = alts.filter((_, i) => i !== index);
    onChange({ urls: nextUrls, alts: nextAlts });
  };

  const moveRow = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= urls.length) return;
    const nextUrls = [...urls];
    const nextAlts = [...alts];
    [nextUrls[index], nextUrls[target]] = [nextUrls[target], nextUrls[index]];
    [nextAlts[index], nextAlts[target]] = [nextAlts[target], nextAlts[index]];
    onChange({ urls: nextUrls, alts: nextAlts });
  };

  const appendUrls = (newUrls: string[], newAlts?: string[]) => {
    const trimmed = newUrls.filter(Boolean).slice(0, remaining);
    if (trimmed.length === 0) return;
    const nextUrls = [...urls, ...trimmed];
    const padding = trimmed.map((_, i) => newAlts?.[i] ?? '');
    const nextAlts = [...alts, ...padding];
    onChange({ urls: nextUrls, alts: nextAlts });
  };

  const handleFiles = async (files: FileList | null) => {
    setError(null);
    if (!files || files.length === 0) return;
    const arr = Array.from(files).slice(0, remaining);
    if (arr.length === 0) {
      setError(`You can only add up to ${max} images.`);
      return;
    }

    setUploading(true);
    try {
      const results = await uploadImagesToImgbb(arr);
      appendUrls(results.map((r) => r.url));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handlePaste = () => {
    setError(null);
    const trimmed = pasteUrl.trim();
    if (!trimmed) return;
    if (urls.length >= max) {
      setError(`You can only add up to ${max} images.`);
      return;
    }
    appendUrls([trimmed]);
    setPasteUrl('');
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <label className="text-sm font-medium" htmlFor={`${id}-file`}>
          {label}
        </label>
        <span className="text-xs text-muted-foreground">
          {urls.length}/{max} added
        </span>
      </div>

      {error ? (
        <p className="rounded-md bg-destructive/10 p-2 text-xs text-destructive">{error}</p>
      ) : null}

      {/* Upload + paste controls */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="flex-1 rounded-lg border border-dashed border-border/70 p-3">
          <input
            ref={fileInputRef}
            id={`${id}-file`}
            type="file"
            accept="image/*"
            multiple
            disabled={uploading || remaining === 0}
            onChange={(e) => handleFiles(e.target.files)}
            className="hidden"
          />
          <Button
            type="button"
            variant="outline"
            className="w-full justify-center gap-2"
            disabled={uploading || remaining === 0}
            onClick={() => fileInputRef.current?.click()}
          >
            {uploading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Uploading…
              </>
            ) : (
              <>
                <UploadCloud className="h-4 w-4" />
                Upload files
              </>
            )}
          </Button>
          <p className="mt-2 text-center text-[11px] text-muted-foreground">{hint}</p>
        </div>

        <div className="flex flex-1 gap-2">
          <Input
            type="url"
            placeholder="Paste an image URL"
            value={pasteUrl}
            onChange={(e) => setPasteUrl(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handlePaste();
              }
            }}
            disabled={remaining === 0}
          />
          <Button
            type="button"
            variant="secondary"
            disabled={!pasteUrl.trim() || remaining === 0}
            onClick={handlePaste}
            className="gap-1.5"
          >
            <ImagePlus className="h-4 w-4" />
            Add
          </Button>
        </div>
      </div>

      {/* Existing rows */}
      {urls.length > 0 ? (
        <ul className="space-y-3">
          {urls.map((url, index) => (
            <li
              key={`${url}-${index}`}
              className="flex flex-col gap-3 rounded-xl border border-border/60 bg-background p-3 shadow-xs sm:flex-row"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={url}
                alt={alts[index] || `Image ${index + 1}`}
                className="h-24 w-full shrink-0 rounded-lg border border-border/60 object-cover sm:w-32"
                draggable={false}
              />

              <div className="flex flex-1 flex-col gap-2">
                <Input
                  value={alts[index] ?? ''}
                  onChange={(e) => setRow(index, { alt: e.target.value })}
                  placeholder="Alt text — describes the image for accessibility"
                />
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <span className="truncate">{url}</span>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1 sm:flex-col">
                <Button
                  type="button"
                  size="icon-sm"
                  variant="ghost"
                  disabled={index === 0}
                  onClick={() => moveRow(index, -1)}
                  aria-label="Move up"
                >
                  <ArrowUp className="h-4 w-4" />
                </Button>
                <Button
                  type="button"
                  size="icon-sm"
                  variant="ghost"
                  disabled={index === urls.length - 1}
                  onClick={() => moveRow(index, 1)}
                  aria-label="Move down"
                >
                  <ArrowDown className="h-4 w-4" />
                </Button>
                <Button
                  type="button"
                  size="icon-sm"
                  variant="ghost"
                  className="text-destructive hover:text-destructive"
                  onClick={() => removeRow(index)}
                  aria-label="Remove image"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
