const touch = {
    mounted(el, binding) {
        const touchType = binding.arg
        let timeOutEvent = 0
        let startX
        let startY

        function getSlideAngle(dx, dy) {
            return Math.atan2(dy, dx) * 180 / Math.PI
        }

        function getSlideDirection(startX, startY, endX, endY) {
            const dy = startY - endY
            const dx = endX - startX
            let result = 0

            if (Math.abs(dx) < 2 && Math.abs(dy) < 2) {
                return result
            }

            const angle = getSlideAngle(dx, dy)
            if (angle >= -45 && angle < 45) {
                result = 'swiperight'
            } else if (angle >= 45 && angle < 135) {
                result = 'swipeup'
            } else if (angle >= -135 && angle < -45) {
                result = 'swipedown'
            } else if ((angle >= 135 && angle <= 180) || (angle >= -180 && angle < -135)) {
                result = 'swipeleft'
            }
            return result
        }

        function handleTouchStart(event) {
            startX = event.touches[0].pageX
            startY = event.touches[0].pageY
            timeOutEvent = setTimeout(() => {
                timeOutEvent = 0
                if (touchType === 'press') binding.value()
            }, 500)
        }

        function handleTouchMove() {
            clearTimeout(timeOutEvent)
            timeOutEvent = 0
        }

        function handleTouchEnd(event) {
            const endX = event.changedTouches[0].pageX
            const endY = event.changedTouches[0].pageY
            const direction = getSlideDirection(startX, startY, endX, endY)

            clearTimeout(timeOutEvent)

            if (direction === touchType && direction !== 0) {
                binding.value()
            }
        }

        el.addEventListener('touchstart', handleTouchStart, false)
        el.addEventListener('touchmove', handleTouchMove, false)
        el.addEventListener('touchend', handleTouchEnd, false)
        el._touchHandlers = { handleTouchStart, handleTouchMove, handleTouchEnd }
    },
    unmounted(el) {
        const handlers = el._touchHandlers
        if (!handlers) return
        el.removeEventListener('touchstart', handlers.handleTouchStart, false)
        el.removeEventListener('touchmove', handlers.handleTouchMove, false)
        el.removeEventListener('touchend', handlers.handleTouchEnd, false)
        delete el._touchHandlers
    }
}

export default touch
