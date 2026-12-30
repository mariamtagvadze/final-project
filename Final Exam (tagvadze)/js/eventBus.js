/* კომპონენტებს შორის კომუნიკაციის EventBus (CustomEvent-ზე დაფუძნებული) */
(function (global) {
  'use strict';

  const WN = (global.WhiteNights = global.WhiteNights || {});
  const target = new EventTarget();

  WN.EventBus = {
    emit(eventName, detail) {
      target.dispatchEvent(new CustomEvent(eventName, { detail }));
    },
    on(eventName, handler) {
      const wrapped = (e) => handler(e.detail);
      target.addEventListener(eventName, wrapped);
      return () => target.removeEventListener(eventName, wrapped);
    }
  };
})(window);