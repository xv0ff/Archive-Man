import type { Attachment } from "discord.js";

export class MediaViewer {
    public create(attachment: Attachment): HTMLDivElement {
        const mediaViewer = document.createElement("div");
        const mediaViewerContent = document.createElement("div");

        const type = attachment.contentType!.split("/")[0];

        switch (type) {
            case "video": {
                const videoElement = document.createElement("video");
                const mediaViewerControls = this.createControls(videoElement);
                videoElement.src = attachment.url;
                videoElement.currentTime = 0;
                videoElement.pause();
                mediaViewerContent.append(videoElement, mediaViewerControls);
                break;
            }

            case "image": {
                const imageElement = document.createElement("img");
                imageElement.src = attachment.url;
                mediaViewerContent.append(imageElement);
                break;
            }

            case "audio": {
                const audioElement = document.createElement("audio");
                audioElement.src = attachment.url;
                mediaViewerContent.append(audioElement);
                break;
            }
        }

        mediaViewer.append(mediaViewerContent);

        return mediaViewer;
    }

    private createControls(videoElement: HTMLVideoElement): HTMLDivElement {
        let volume = "100%";
        let isDraggingVolume = false;

        const mediaViewerControls = document.createElement("div");
        const mediaViewerControlPlayButton = document.createElement("div");
        const mediaViewerDurationHeader = document.createElement("div");

        const startTime = document.createElement("div");
        const separator = document.createElement("div");
        const endTime = document.createElement("div");

        const mediaViewerVolumeControls = document.createElement("div");
        const mediaViewerVolumeBar = document.createElement("div");
        const mediaViewerVolumeBarWrapper = document.createElement("div");
        const mediaViewerVolumeBarProgress = document.createElement("div");
        const mediaViewerVolumeGrabber = document.createElement("div");

        const mediaViewerDurationBar = document.createElement("div");
        const mediaViewerDurationBarWrapper = document.createElement("div");
        const mediaViewerDurationBarBuffer = document.createElement("div");
        const mediaViewerDurationBarPreview = document.createElement("div");
        const mediaViewerDurationBarProgress = document.createElement("div");
        const mediaViewerDurationGrabber = document.createElement("span");
        const mediaViewerDurationBubble = document.createElement("div");

        const mediaViewerControlVolumeButton = document.createElement("div");
        const mediaViewerControlFullscreenButton = document.createElement("div");

        const updateVolumeBar = (event: PointerEvent) => {
            const rect = mediaViewerVolumeBar.getBoundingClientRect();
            const percentage = Math.max(0, Math.min(1, 1 - (event.clientY - rect.top) / rect.height));

            mediaViewerVolumeBarProgress.style.width = `${percentage * 100}%`;
            mediaViewerVolumeGrabber.style.height = `${percentage * 100}%`;
        }

        mediaViewerControls.className = "media-viewer-controls";
        mediaViewerDurationHeader.className = "media-viewer-duration-header";

        startTime.className = "media-viewer-duration-display";
        separator.className = "media-viewer-duration-separator";
        separator.textContent = "/";
        endTime.className = "media-viewer-duration-display";

        mediaViewerVolumeControls.className = "media-viewer-volume-controls";
        mediaViewerVolumeBar.className = "media-viewer-volume-bar";
        mediaViewerVolumeBarWrapper.className = "media-viewer-volume-bar-wrapper";
        mediaViewerVolumeBarProgress.className = "media-viewer-volume-bar-item progress";
        mediaViewerVolumeGrabber.className = "media-bar-volume-grabber";

        mediaViewerDurationBar.className = "media-viewer-duration-bar";
        mediaViewerDurationBarWrapper.className = "media-viewer-duration-bar-wrapper";
        mediaViewerDurationBarBuffer.className = "media-viewer-duration-bar-item buffer";
        mediaViewerDurationBarPreview.className = "media-viewer-duration-bar-item preview";
        mediaViewerDurationBarProgress.className = "media-viewer-duration-bar-item progress";
        mediaViewerDurationGrabber.className = "media-viewer-duration-grabber";
        mediaViewerDurationBubble.className = "media-viewer-duration-bubble";

        mediaViewerControlPlayButton.classList.add(
            "media-viewer-control-button",
            "video-controls-play-button",
            "mask"
        );

        mediaViewerControlVolumeButton.classList.add(
            "media-viewer-control-button",
            "video-controls-volume-button",
            "mask"
        );

        mediaViewerControlFullscreenButton.classList.add(
            "media-viewer-control-button",
            "video-controls-fullscreen-button",
            "mask"
        );

        mediaViewerControlPlayButton.addEventListener("click", () => {
            const playing = mediaViewerControlPlayButton.classList.toggle("video-controls-pause-button");
            mediaViewerControlPlayButton.classList.toggle("video-controls-play-button", !playing);
            playing ? videoElement.play() : videoElement.pause();
        });

        mediaViewerControlVolumeButton.addEventListener("click", () => {
            const unmuted = mediaViewerControlVolumeButton.classList.toggle("video-controls-muted-button");
            mediaViewerControlVolumeButton.classList.toggle("video-controls-volume-button", !unmuted);
            mediaViewerVolumeBarProgress.style.width = unmuted ? volume : "0%";
        });

        mediaViewerVolumeGrabber.addEventListener("pointerdown", (event) => {
            isDraggingVolume = true;
            mediaViewerVolumeGrabber.setPointerCapture(event.pointerId);
            updateVolumeBar(event);
        });

        mediaViewerVolumeGrabber.addEventListener("pointermove", (event) => {
            if (isDraggingVolume) {
                updateVolumeBar(event);
            }
        });

        mediaViewerVolumeGrabber.addEventListener("pointerup", () => isDraggingVolume = false);
        mediaViewerVolumeGrabber.addEventListener("pointercancel", () => isDraggingVolume = false);

        mediaViewerDurationHeader.append(
            startTime,
            separator,
            endTime
        );

        mediaViewerVolumeControls.append(mediaViewerVolumeBar);
        mediaViewerVolumeBar.append(mediaViewerVolumeBarWrapper);
        mediaViewerVolumeBarWrapper.append(mediaViewerVolumeBarProgress);
        mediaViewerVolumeBarProgress.append(mediaViewerVolumeGrabber);

        mediaViewerDurationBarProgress.append(
            mediaViewerDurationGrabber
        );

        mediaViewerDurationBarWrapper.append(
            mediaViewerDurationBarBuffer,
            mediaViewerDurationBarPreview,
            mediaViewerDurationBarProgress,
            mediaViewerDurationBubble
        );

        mediaViewerDurationBar.append(
            mediaViewerDurationBarWrapper
        );

        mediaViewerControls.append(
            mediaViewerControlPlayButton,
            mediaViewerDurationHeader,
            mediaViewerDurationBar,
            mediaViewerControlVolumeButton,
            mediaViewerControlFullscreenButton
        );

        return mediaViewerControls;
    }
}
