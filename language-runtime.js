(function (root) {
  'use strict';

  function create(options) {
    const opts = options || {};
    if (!opts.session || typeof opts.session.prepare !== 'function') {
      throw new Error('A language course session adapter is required');
    }
    if (!opts.catalogue || typeof opts.catalogue !== 'function') {
      throw new Error('A language catalogue provider is required');
    }
    const apply = typeof opts.apply === 'function' ? opts.apply : function () {};
    let active = null;
    let revision = 0;
    let pending = null;

    async function activate(code) {
      const request = ++revision;
      const catalogue = await opts.catalogue();
      const prepared = await opts.session.prepare(code, catalogue);
      if (request !== revision) return { status: 'superseded', active };
      // Apply is the UI integration boundary. Commit only after it succeeds.
      const applied = apply(prepared, active);
      if (applied && typeof applied.then === 'function') {
        throw new Error('Language activation callback must be synchronous');
      }
      if (request !== revision) return { status: 'superseded', active };
      active = prepared;
      return { status: 'active', session: active };
    }

    function switchTo(code) {
      const task = activate(code);
      pending = task;
      return task.finally(() => {
        if (pending === task) pending = null;
      });
    }

    function current() { return active; }
    function isSwitching() { return pending !== null; }
    function invalidate() { revision += 1; pending = null; }

    return Object.freeze({ switchTo, current, isSwitching, invalidate });
  }

  root.LUGHAT_LANGUAGE_RUNTIME = Object.freeze({ create });
})(window);
