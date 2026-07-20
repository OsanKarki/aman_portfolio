import React from 'react';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';

/**
 * One YouTube player, opened on demand.
 *
 * Mounting is conditional on `video` being set, so closing the dialog unmounts
 * the iframe and actually stops playback — leaving it mounted and hidden would
 * keep the audio running.
 */
function VideoLightbox({ video, onClose }) {
  const open = Boolean(video);

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="max-w-5xl w-[94vw] p-0 bg-black border-border overflow-hidden">
        <DialogTitle className="sr-only">{video?.title ?? 'Video'}</DialogTitle>

        {video && (
          <div className="relative aspect-video w-full">
            <iframe
              className="absolute inset-0 w-full h-full"
              src={`https://www.youtube-nocookie.com/embed/${video.videoId}?rel=0&autoplay=1`}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              // This app is served with `Cross-Origin-Embedder-Policy:
              // credentialless` (see vite.config.js). Under that policy a
              // cross-origin frame is blocked unless it either sends CORP
              // headers — YouTube does not — or is loaded credentialless.
              // Without this attribute the player renders as a broken-document
              // icon. Ignored by browsers that don't implement COEP.
              //
              // It has to be a real JSX attribute rather than something set
              // later via a ref: the frame starts fetching the moment `src` is
              // applied, so an attribute added afterwards arrives too late.
              // eslint-disable-next-line react/no-unknown-property -- newer than the rule's attribute list
              credentialless=""
            />
          </div>
        )}

        {video && (
          <p className="px-5 py-3.5 text-sm font-semibold tracking-wide">{video.title}</p>
        )}
      </DialogContent>
    </Dialog>
  );
}

export default VideoLightbox;
