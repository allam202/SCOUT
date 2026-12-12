/*! (c) 2026 swatlap UI. licensed  The source code is sold at swatlap UI. */
(() => {
"use strict";
var e = (e, t) => () => (
  t || (e((t = { exports: {} }).exports, t, t.exports), (e = null)), t.exports
);
(function () {
  let e = document.createElement(`link`).relList;
  if (e && e.supports && e.supports(`modulepreload`)) return;
  for (let e of document.querySelectorAll(`link[rel="modulepreload"]`)) n(e);
  new MutationObserver((e) => {
    for (let t of e)
      if (t.type === `childList`)
        for (let e of t.addedNodes)
          e.tagName === `LINK` && e.rel === `modulepreload` && n(e);
  }).observe(document, { childList: !0, subtree: !0 });
  function t(e) {
    let t = {};
    return (
      e.integrity && (t.integrity = e.integrity),
      e.referrerPolicy && (t.referrerPolicy = e.referrerPolicy),
      (t.credentials =
        e.crossOrigin === `use-credentials`
          ? `include`
          : e.crossOrigin === `anonymous`
          ? `omit`
          : `same-origin`),
      t
    );
  }
  function n(e) {
    if (e.ep) return;
    e.ep = !0;
    let n = t(e);
    fetch(e.href, n);
  }
})();
var t = e((e) => {
    var t = Symbol.for(`react.transitional.element`),
      n = Symbol.for(`react.portal`),
      r = Symbol.for(`react.fragment`),
      i = Symbol.for(`react.strict_mode`),
      a = Symbol.for(`react.profiler`),
      o = Symbol.for(`react.consumer`),
      s = Symbol.for(`react.context`),
      c = Symbol.for(`react.forward_ref`),
      l = Symbol.for(`react.suspense`),
      u = Symbol.for(`react.memo`),
      d = Symbol.for(`react.lazy`),
      f = Symbol.for(`react.activity`),
      p = Symbol.for(`react.view_transition`),
      m = Symbol.iterator;
    function h(e) {
      return typeof e != `object` || !e
        ? null
        : ((e = (m && e[m]) || e[`@@iterator`]),
          typeof e == `function` ? e : null);
    }
    var g = {
        isMounted: function () {
          return !1;
        },
        enqueueForceUpdate: function () {},
        enqueueReplaceState: function () {},
        enqueueSetState: function () {},
      },
      _ = Object.assign,
      v = {};
    function y(e, t, n) {
      (this.props = e),
        (this.context = t),
        (this.refs = v),
        (this.updater = n || g);
    }
    (y.prototype.isReactComponent = {}),
      (y.prototype.setState = function (e, t) {
        if (typeof e != `object` && typeof e != `function` && e != null)
          throw Error(
            `takes an object of state variables to update or a function which returns an object of state variables.`
          );
        this.updater.enqueueSetState(this, e, t, `setState`);
      }),
      (y.prototype.forceUpdate = function (e) {
        this.updater.enqueueForceUpdate(this, e, `forceUpdate`);
      });
    function b() {}
    b.prototype = y.prototype;
    function x(e, t, n) {
      (this.props = e),
        (this.context = t),
        (this.refs = v),
        (this.updater = n || g);
    }
    var S = (x.prototype = new b());
    (S.constructor = x), _(S, y.prototype), (S.isPureReactComponent = !0);
    var C = Array.isArray;
    function ee() {}
    var w = { H: null, A: null, T: null, S: null },
      T = Object.prototype.hasOwnProperty;
    function E(e, n, r) {
      var i = r.ref;
      return {
        $$typeof: t,
        type: e,
        key: n,
        ref: i === void 0 ? null : i,
        props: r,
      };
    }
    function te(e, t) {
      return E(e.type, t, e.props);
    }
    function D(e) {
      return typeof e == `object` && !!e && e.$$typeof === t;
    }
    function O(e) {
      var t = { "=": `=0`, ":": `=2` };
      return (
        `$` +
        e.replace(/[=:]/g, function (e) {
          return t[e];
        })
      );
    }
    var k = /\/+/g;
    function ne(e, t) {
      return typeof e == `object` && e && e.key != null
        ? O(`` + e.key)
        : t.toString(36);
    }
    function re(e) {
      switch (e.status) {
        case `fulfilled`:
          return e.value;
        case `rejected`:
          throw e.reason;
        default:
          switch (
            (typeof e.status == `string`
              ? e.then(ee, ee)
              : ((e.status = `pending`),
                e.then(
                  function (t) {
                    e.status === `pending` &&
                      ((e.status = `fulfilled`), (e.value = t));
                  },
                  function (t) {
                    e.status === `pending` &&
                      ((e.status = `rejected`), (e.reason = t));
                  }
                )),
            e.status)
          ) {
            case `fulfilled`:
              return e.value;
            case `rejected`:
              throw e.reason;
          }
      }
      throw e;
    }
    function ie(e, r, i, a, o) {
      var s = typeof e;
      (s === `undefined` || s === `boolean`) && (e = null);
      var c = !1;
      if (e === null) c = !0;
      else
        switch (s) {
          case `bigint`:
          case `string`:
          case `number`:
            c = !0;
            break;
          case `object`:
            switch (e.$$typeof) {
              case t:
              case n:
                c = !0;
                break;
              case d:
                return (c = e._init), ie(c(e._payload), r, i, a, o);
            }
        }
      if (c)
        return (
          (o = o(e)),
          (c = a === `` ? `.` + ne(e, 0) : a),
          C(o)
            ? ((i = ``),
              c != null && (i = c.replace(k, `$&/`) + `/`),
              ie(o, r, i, ``, function (e) {
                return e;
              }))
            : o != null &&
              (D(o) &&
                (o = te(
                  o,
                  i +
                    (o.key == null || (e && e.key === o.key)
                      ? ``
                      : (`` + o.key).replace(k, `$&/`) + `/`) +
                    c
                )),
              r.push(o)),
          1
        );
      c = 0;
      var l = a === `` ? `.` : a + `:`;
      if (C(e))
        for (var u = 0; u < e.length; u++)
          (a = e[u]), (s = l + ne(a, u)), (c += ie(a, r, i, s, o));
      else if (((u = h(e)), typeof u == `function`))
        for (e = u.call(e), u = 0; !(a = e.next()).done; )
          (a = a.value), (s = l + ne(a, u++)), (c += ie(a, r, i, s, o));
      else if (s === `object`) {
        if (typeof e.then == `function`) return ie(re(e), r, i, a, o);
        throw (
          ((r = String(e)),
          Error(
            `Objects are not valid as a React child (found: ` +
              (r === `[object Object]`
                ? `object with keys {` + Object.keys(e).join(`, `) + `}`
                : r) +
              `). If you meant to render a collection of children, use an array instead.`
          ))
        );
      }
      return c;
    }
    function A(e, t, n) {
      if (e == null) return e;
      var r = [],
        i = 0;
      return (
        ie(e, r, ``, ``, function (e) {
          return t.call(n, e, i++);
        }),
        r
      );
    }
    function j(e) {
      if (e._status === -1) {
        var t = e._result,
          n = t();
        n.then(
          function (t) {
            (e._status === 0 || e._status === -1) &&
              ((e._status = 1),
              (e._result = t),
              n.status === void 0 && ((n.status = `fulfilled`), (n.value = t)));
          },
          function (t) {
            (e._status === 0 || e._status === -1) &&
              ((e._status = 2),
              (e._result = t),
              n.status === void 0 && ((n.status = `rejected`), (n.reason = t)));
          }
        ),
          e._status === -1 && ((e._status = 0), (e._result = n));
      }
      if (e._status === 1) return e._result.default;
      throw e._result;
    }
    var ae =
      typeof reportError == `function`
        ? reportError
        : function (e) {
            if (
              typeof window == `object` &&
              typeof window.ErrorEvent == `function`
            ) {
              var t = new window.ErrorEvent(`error`, {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof e == `object` && e && typeof e.message == `string`
                    ? String(e.message)
                    : String(e),
                error: e,
              });
              if (!window.dispatchEvent(t)) return;
            } else if (
              typeof process == `object` &&
              typeof process.emit == `function`
            ) {
              process.emit(`uncaughtException`, e);
              return;
            }
            console.error(e);
          };
    function oe(e) {
      var t = w.T,
        n = {};
      (n.types = t === null ? null : t.types), (w.T = n);
      try {
        var r = e(),
          i = w.S;
        i !== null && i(n, r),
          typeof r == `object` &&
            r &&
            typeof r.then == `function` &&
            r.then(ee, ae);
      } catch (e) {
        ae(e);
      } finally {
        t !== null && n.types !== null && (t.types = n.types), (w.T = t);
      }
    }
    function se(e) {
      var t = w.T;
      if (t !== null) {
        var n = t.types;
        n === null ? (t.types = [e]) : n.indexOf(e) === -1 && n.push(e);
      } else oe(se.bind(null, e));
    }
    var ce = {
      map: A,
      forEach: function (e, t, n) {
        A(
          e,
          function () {
            t.apply(this, arguments);
          },
          n
        );
      },
      count: function (e) {
        var t = 0;
        return (
          A(e, function () {
            t++;
          }),
          t
        );
      },
      toArray: function (e) {
        return (
          A(e, function (e) {
            return e;
          }) || []
        );
      },
      only: function (e) {
        if (!D(e))
          throw Error(
            `React.Children.only expected to receive a single React element child.`
          );
        return e;
      },
    };
    (e.Activity = f),
      (e.Children = ce),
      (e.Component = y),
      (e.Fragment = r),
      (e.Profiler = a),
      (e.PureComponent = x),
      (e.StrictMode = i),
      (e.Suspense = l),
      (e.ViewTransition = p),
      (e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = w),
      (e.__COMPILER_RUNTIME = {
        __proto__: null,
        c: function (e) {
          return w.H.useMemoCache(e);
        },
      }),
      (e.addTransitionType = se),
      (e.cache = function (e) {
        return function () {
          return e.apply(null, arguments);
        };
      }),
      (e.cacheSignal = function () {
        return null;
      }),
      (e.cloneElement = function (e, t, n) {
        if (e == null)
          throw Error(
            `The argument must be a React element, but you passed ` + e + `.`
          );
        var r = _({}, e.props),
          i = e.key;
        if (t != null)
          for (a in (t.key !== void 0 && (i = `` + t.key), t))
            !T.call(t, a) ||
              a === `key` ||
              a === `__self` ||
              a === `__source` ||
              (a === `ref` && t.ref === void 0) ||
              (r[a] = t[a]);
        var a = arguments.length - 2;
        if (a === 1) r.children = n;
        else if (1 < a) {
          for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
          r.children = o;
        }
        return E(e.type, i, r);
      }),
      (e.createContext = function (e) {
        return (
          (e = {
            $$typeof: s,
            _currentValue: e,
            _currentValue2: e,
            _threadCount: 0,
            Provider: null,
            Consumer: null,
          }),
          (e.Provider = e),
          (e.Consumer = { $$typeof: o, _context: e }),
          e
        );
      }),
      (e.createElement = function (e, t, n) {
        var r,
          i = {},
          a = null;
        if (t != null)
          for (r in (t.key !== void 0 && (a = `` + t.key), t))
            T.call(t, r) &&
              r !== `key` &&
              r !== `__self` &&
              r !== `__source` &&
              (i[r] = t[r]);
        var o = arguments.length - 2;
        if (o === 1) i.children = n;
        else if (1 < o) {
          for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
          i.children = s;
        }
        if (e && e.defaultProps)
          for (r in ((o = e.defaultProps), o)) i[r] === void 0 && (i[r] = o[r]);
        return E(e, a, i);
      }),
      (e.createRef = function () {
        return { current: null };
      }),
      (e.forwardRef = function (e) {
        return { $$typeof: c, render: e };
      }),
      (e.isValidElement = D),
      (e.lazy = function (e) {
        return { $$typeof: d, _payload: { _status: -1, _result: e }, _init: j };
      }),
      (e.memo = function (e, t) {
        return { $$typeof: u, type: e, compare: t === void 0 ? null : t };
      }),
      (e.startTransition = oe),
      (e.unstable_useCacheRefresh = function () {
        return w.H.useCacheRefresh();
      }),
      (e.use = function (e) {
        return w.H.use(e);
      }),
      (e.useActionState = function (e, t, n) {
        return w.H.useActionState(e, t, n);
      }),
      (e.useCallback = function (e, t) {
        return w.H.useCallback(e, t);
      }),
      (e.useContext = function (e) {
        return w.H.useContext(e);
      }),
      (e.useDebugValue = function () {}),
      (e.useDeferredValue = function (e, t) {
        return w.H.useDeferredValue(e, t);
      }),
      (e.useEffect = function (e, t) {
        return w.H.useEffect(e, t);
      }),
      (e.useEffectEvent = function (e) {
        return w.H.useEffectEvent(e);
      }),
      (e.useId = function () {
        return w.H.useId();
      }),
      (e.useImperativeHandle = function (e, t, n) {
        return w.H.useImperativeHandle(e, t, n);
      }),
      (e.useInsertionEffect = function (e, t) {
        return w.H.useInsertionEffect(e, t);
      }),
      (e.useLayoutEffect = function (e, t) {
        return w.H.useLayoutEffect(e, t);
      }),
      (e.useMemo = function (e, t) {
        return w.H.useMemo(e, t);
      }),
      (e.useOptimistic = function (e, t) {
        return w.H.useOptimistic(e, t);
      }),
      (e.useReducer = function (e, t, n) {
        return w.H.useReducer(e, t, n);
      }),
      (e.useRef = function (e) {
        return w.H.useRef(e);
      }),
      (e.useState = function (e) {
        return w.H.useState(e);
      }),
      (e.useSyncExternalStore = function (e, t, n) {
        return w.H.useSyncExternalStore(e, t, n);
      }),
      (e.useTransition = function () {
        return w.H.useTransition();
      }),
      (e.version = `19.3.1`);
  }),
  n = e((e, n) => {
    n.exports = t();
  }),
  r = e((e) => {
    function t(e, t) {
      var n = e.length;
      e.push(t);
      a: for (; 0 < n; ) {
        var r = (n - 1) >>> 1,
          a = e[r];
        if (0 < i(a, t)) (e[r] = t), (e[n] = a), (n = r);
        else break a;
      }
    }
    function n(e) {
      return e.length === 0 ? null : e[0];
    }
    function r(e) {
      if (e.length === 0) return null;
      var t = e[0],
        n = e.pop();
      if (n !== t) {
        e[0] = n;
        a: for (var r = 0, a = e.length, o = a >>> 1; r < o; ) {
          var s = 2 * (r + 1) - 1,
            c = e[s],
            l = s + 1,
            u = e[l];
          if (0 > i(c, n))
            l < a && 0 > i(u, c)
              ? ((e[r] = u), (e[l] = n), (r = l))
              : ((e[r] = c), (e[s] = n), (r = s));
          else if (l < a && 0 > i(u, n)) (e[r] = u), (e[l] = n), (r = l);
          else break a;
        }
      }
      return t;
    }
    function i(e, t) {
      var n = e.sortIndex - t.sortIndex;
      return n === 0 ? e.id - t.id : n;
    }
    if (
      ((e.unstable_now = void 0),
      typeof performance == `object` && typeof performance.now == `function`)
    ) {
      var a = performance;
      e.unstable_now = function () {
        return a.now();
      };
    } else {
      var o = Date,
        s = o.now();
      e.unstable_now = function () {
        return o.now() - s;
      };
    }
    var c = [],
      l = [],
      u = 1,
      d = null,
      f = 3,
      p = !1,
      m = !1,
      h = !1,
      g = !1,
      _ = typeof setTimeout == `function` ? setTimeout : null,
      v = typeof clearTimeout == `function` ? clearTimeout : null,
      y = typeof setImmediate < `u` ? setImmediate : null;
    function b(e) {
      for (var i = n(l); i !== null; ) {
        if (i.callback === null) r(l);
        else if (i.startTime <= e)
          r(l), (i.sortIndex = i.expirationTime), t(c, i);
        else break;
        i = n(l);
      }
    }
    function x(e) {
      if (((h = !1), b(e), !m)) {
        if (n(c) !== null) (m = !0), S || ((S = !0), te());
        else {
          var t = n(l);
          t !== null && k(x, t.startTime - e);
        }
      }
    }
    var S = !1,
      C = -1,
      ee = 5,
      w = -1;
    function T() {
      return g ? !0 : !(e.unstable_now() - w < ee);
    }
    function E() {
      if (((g = !1), S)) {
        var t = e.unstable_now();
        w = t;
        var i = !0;
        try {
          a: {
            (m = !1), h && ((h = !1), v(C), (C = -1)), (p = !0);
            var a = f;
            try {
              b: {
                for (
                  b(t), d = n(c);
                  d !== null && !(d.expirationTime > t && T());

                ) {
                  var o = d.callback;
                  if (typeof o == `function`) {
                    (d.callback = null), (f = d.priorityLevel);
                    var s = o(d.expirationTime <= t);
                    if (((t = e.unstable_now()), typeof s == `function`)) {
                      (d.callback = s), b(t), (i = !0);
                      break b;
                    }
                    d === n(c) && r(c), b(t);
                  } else r(c);
                  d = n(c);
                }
                if (d !== null) i = !0;
                else {
                  var u = n(l);
                  u !== null && k(x, u.startTime - t), (i = !1);
                }
              }
              break a;
            } finally {
              (d = null), (f = a), (p = !1);
            }
            i = void 0;
          }
        } finally {
          i ? te() : (S = !1);
        }
      }
    }
    var te;
    if (typeof y == `function`)
      te = function () {
        y(E);
      };
    else if (typeof MessageChannel < `u`) {
      var D = new MessageChannel(),
        O = D.port2;
      (D.port1.onmessage = E),
        (te = function () {
          O.postMessage(null);
        });
    } else
      te = function () {
        _(E, 0);
      };
    function k(t, n) {
      C = _(function () {
        t(e.unstable_now());
      }, n);
    }
    (e.unstable_IdlePriority = 5),
      (e.unstable_ImmediatePriority = 1),
      (e.unstable_LowPriority = 4),
      (e.unstable_NormalPriority = 3),
      (e.unstable_Profiling = null),
      (e.unstable_UserBlockingPriority = 2),
      (e.unstable_cancelCallback = function (e) {
        e.callback = null;
      }),
      (e.unstable_forceFrameRate = function (e) {
        0 > e || 125 < e
          ? console.error(
              `forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`
            )
          : (ee = 0 < e ? Math.floor(1e3 / e) : 5);
      }),
      (e.unstable_getCurrentPriorityLevel = function () {
        return f;
      }),
      (e.unstable_next = function (e) {
        switch (f) {
          case 1:
          case 2:
          case 3:
            var t = 3;
            break;
          default:
            t = f;
        }
        var n = f;
        f = t;
        try {
          return e();
        } finally {
          f = n;
        }
      }),
      (e.unstable_requestPaint = function () {
        g = !0;
      }),
      (e.unstable_runWithPriority = function (e, t) {
        switch (e) {
          case 1:
          case 2:
          case 3:
          case 4:
          case 5:
            break;
          default:
            e = 3;
        }
        var n = f;
        f = e;
        try {
          return t();
        } finally {
          f = n;
        }
      }),
      (e.unstable_scheduleCallback = function (r, i, a) {
        var o = e.unstable_now();
        switch (
          (typeof a == `object` && a
            ? ((a = a.delay), (a = typeof a == `number` && 0 < a ? o + a : o))
            : (a = o),
          r)
        ) {
          case 1:
            var s = -1;
            break;
          case 2:
            s = 250;
            break;
          case 5:
            s = 1073741823;
            break;
          case 4:
            s = 1e4;
            break;
          default:
            s = 5e3;
        }
        return (
          (s = a + s),
          (r = {
            id: u++,
            callback: i,
            priorityLevel: r,
            startTime: a,
            expirationTime: s,
            sortIndex: -1,
          }),
          a > o
            ? ((r.sortIndex = a),
              t(l, r),
              n(c) === null &&
                r === n(l) &&
                (h ? (v(C), (C = -1)) : (h = !0), k(x, a - o)))
            : ((r.sortIndex = s),
              t(c, r),
              m || p || ((m = !0), S || ((S = !0), te()))),
          r
        );
      }),
      (e.unstable_shouldYield = T),
      (e.unstable_wrapCallback = function (e) {
        var t = f;
        return function () {
          var n = f;
          f = t;
          try {
            return e.apply(this, arguments);
          } finally {
            f = n;
          }
        };
      });
  }),
  i = e((e, t) => {
    t.exports = r();
  }),
  a = e((e) => {
    var t = n();
    function r(e) {
      var t = `https://react.dev/errors/` + e;
      if (1 < arguments.length) {
        t += `?args[]=` + encodeURIComponent(arguments[1]);
        for (var n = 2; n < arguments.length; n++)
          t += `&args[]=` + encodeURIComponent(arguments[n]);
      }
      return (
        `Minified React error #` +
        e +
        `; visit ` +
        t +
        ` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`
      );
    }
    function i() {}
    var a = {
        d: {
          f: i,
          r: function () {
            throw Error(r(522));
          },
          D: i,
          C: i,
          L: i,
          m: i,
          X: i,
          S: i,
          M: i,
        },
        p: 0,
        findDOMNode: null,
      },
      o = Symbol.for(`react.portal`),
      s = Symbol.for(`react.recoverable`),
      c = Symbol.for(`react.optimistic_key`);
    function l(e, t, n) {
      var r =
        3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      return {
        $$typeof: o,
        key: r == null ? null : r === c ? c : `` + r,
        children: e,
        containerInfo: t,
        implementation: n,
      };
    }
    var u = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function d(e, t) {
      if (e === `font`) return ``;
      if (typeof t == `string`) return t === `use-credentials` ? t : ``;
    }
    (e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = a),
      (e.browser = function (e) {
        return { $$typeof: s, _reason: e };
      }),
      (e.createPortal = function (e, t) {
        var n =
          2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
        if (!t || (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11))
          throw Error(r(299));
        return l(e, t, null, n);
      }),
      (e.flushSync = function (e) {
        var t = u.T,
          n = a.p;
        try {
          if (((u.T = null), (a.p = 2), e)) return e();
        } finally {
          (u.T = t), (a.p = n), a.d.f();
        }
      }),
      (e.preconnect = function (e, t) {
        typeof e == `string` &&
          (t
            ? ((t = t.crossOrigin),
              (t =
                typeof t == `string`
                  ? t === `use-credentials`
                    ? t
                    : ``
                  : void 0))
            : (t = null),
          a.d.C(e, t));
      }),
      (e.prefetchDNS = function (e) {
        typeof e == `string` && a.d.D(e);
      }),
      (e.preinit = function (e, t) {
        if (typeof e == `string` && t && typeof t.as == `string`) {
          var n = t.as,
            r = d(n, t.crossOrigin),
            i = typeof t.integrity == `string` ? t.integrity : void 0,
            o = typeof t.fetchPriority == `string` ? t.fetchPriority : void 0;
          n === `style`
            ? a.d.S(
                e,
                typeof t.precedence == `string` ? t.precedence : void 0,
                { crossOrigin: r, integrity: i, fetchPriority: o }
              )
            : n === `script` &&
              a.d.X(e, {
                crossOrigin: r,
                integrity: i,
                fetchPriority: o,
                nonce: typeof t.nonce == `string` ? t.nonce : void 0,
              });
        }
      }),
      (e.preinitModule = function (e, t) {
        if (typeof e == `string`) {
          if (typeof t == `object` && t) {
            if (t.as == null || t.as === `script`) {
              var n = d(t.as, t.crossOrigin);
              a.d.M(e, {
                crossOrigin: n,
                integrity:
                  typeof t.integrity == `string` ? t.integrity : void 0,
                nonce: typeof t.nonce == `string` ? t.nonce : void 0,
                fetchPriority:
                  typeof t.fetchPriority == `string` ? t.fetchPriority : void 0,
              });
            }
          } else t ?? a.d.M(e);
        }
      }),
      (e.preload = function (e, t) {
        if (
          typeof e == `string` &&
          typeof t == `object` &&
          t &&
          typeof t.as == `string`
        ) {
          var n = t.as,
            r = d(n, t.crossOrigin);
          a.d.L(e, n, {
            crossOrigin: r,
            integrity: typeof t.integrity == `string` ? t.integrity : void 0,
            nonce: typeof t.nonce == `string` ? t.nonce : void 0,
            type: typeof t.type == `string` ? t.type : void 0,
            fetchPriority:
              typeof t.fetchPriority == `string` ? t.fetchPriority : void 0,
            referrerPolicy:
              typeof t.referrerPolicy == `string` ? t.referrerPolicy : void 0,
            imageSrcSet:
              typeof t.imageSrcSet == `string` ? t.imageSrcSet : void 0,
            imageSizes: typeof t.imageSizes == `string` ? t.imageSizes : void 0,
            media: typeof t.media == `string` ? t.media : void 0,
          });
        }
      }),
      (e.preloadModule = function (e, t) {
        if (typeof e == `string`) {
          if (t) {
            var n = d(t.as, t.crossOrigin);
            a.d.m(e, {
              as: typeof t.as == `string` && t.as !== `script` ? t.as : void 0,
              crossOrigin: n,
              integrity: typeof t.integrity == `string` ? t.integrity : void 0,
              nonce: typeof t.nonce == `string` ? t.nonce : void 0,
              fetchPriority:
                typeof t.fetchPriority == `string` ? t.fetchPriority : void 0,
            });
          } else a.d.m(e);
        }
      }),
      (e.requestFormReset = function (e) {
        a.d.r(e);
      }),
      (e.unstable_batchedUpdates = function (e, t) {
        return e(t);
      }),
      (e.useFormState = function (e, t, n) {
        return u.H.useFormState(e, t, n);
      }),
      (e.useFormStatus = function () {
        return u.H.useHostTransitionStatus();
      }),
      (e.version = `19.3.1`);
  }),
  o = e((e, t) => {
    function n() {
      if (
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u` &&
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == `function`
      )
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
        } catch (e) {
          console.error(e);
        }
    }
    n(), (t.exports = a());
  }),
  s = e((e) => {
    var t = i(),
      r = n(),
      a = o();
    function s(e) {
      var t = `https://react.dev/errors/` + e;
      if (1 < arguments.length) {
        t += `?args[]=` + encodeURIComponent(arguments[1]);
        for (var n = 2; n < arguments.length; n++)
          t += `&args[]=` + encodeURIComponent(arguments[n]);
      }
      return (
        `Minified React error #` +
        e +
        `; visit ` +
        t +
        ` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`
      );
    }
    function c(e) {
      return !(
        !e ||
        (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
      );
    }
    function l(e) {
      for (var t = e, n = t; n && !n.alternate; )
        (t = n), t.flags & 4098 && (e = t.return), (n = t.return);
      for (; t.return; ) t = t.return;
      return t.tag === 3 ? e : null;
    }
    function u(e) {
      if (e.tag === 13) {
        var t = e.memoizedState;
        if (
          (t === null &&
            ((e = e.alternate), e !== null && (t = e.memoizedState)),
          t !== null)
        )
          return t.dehydrated;
      }
      return null;
    }
    function d(e) {
      if (e.tag === 31) {
        var t = e.memoizedState;
        if (
          (t === null &&
            ((e = e.alternate), e !== null && (t = e.memoizedState)),
          t !== null)
        )
          return t.dehydrated;
      }
      return null;
    }
    function f(e) {
      if (l(e) !== e) throw Error(s(188));
    }
    function p(e) {
      var t = e.alternate;
      if (!t) {
        if (((t = l(e)), t === null)) throw Error(s(188));
        return t === e ? e : null;
      }
      for (var n = e, r = t; ; ) {
        var i = n.return;
        if (i === null) break;
        var a = i.alternate;
        if (a === null) {
          if (((r = i.return), r !== null)) {
            n = r;
            continue;
          }
          break;
        }
        if (i.child === a.child) {
          for (a = i.child; a; ) {
            if (a === n) return f(i), e;
            if (a === r) return f(i), t;
            a = a.sibling;
          }
          throw Error(s(188));
        }
        if (n.return !== r.return) (n = i), (r = a);
        else {
          for (var o = !1, c = i.child; c; ) {
            if (c === n) {
              (o = !0), (n = i), (r = a);
              break;
            }
            if (c === r) {
              (o = !0), (r = i), (n = a);
              break;
            }
            c = c.sibling;
          }
          if (!o) {
            for (c = a.child; c; ) {
              if (c === n) {
                (o = !0), (n = a), (r = i);
                break;
              }
              if (c === r) {
                (o = !0), (r = a), (n = i);
                break;
              }
              c = c.sibling;
            }
            if (!o) throw Error(s(189));
          }
        }
        if (n.alternate !== r) throw Error(s(190));
      }
      if (n.tag !== 3) throw Error(s(188));
      return n.stateNode.current === n ? e : t;
    }
    function m(e) {
      var t = e.tag;
      if (t === 5 || t === 26 || t === 27 || t === 6) return e;
      for (e = e.child; e !== null; ) {
        if (((t = m(e)), t !== null)) return t;
        e = e.sibling;
      }
      return null;
    }
    function h(e, t, n, r, i, a) {
      for (; e !== null; ) {
        if (
          ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, r, i, a)) ||
          ((e.tag !== 22 || e.memoizedState === null) &&
            (t || (e.tag !== 5 && e.tag !== 27)) &&
            h(e.child, t, n, r, i, a))
        )
          return !0;
        e = e.sibling;
      }
      return !1;
    }
    function g(e) {
      for (e = e.return; e !== null; ) {
        if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
        e = e.return;
      }
      return null;
    }
    function _(e) {
      var t = !1;
      for (
        e = e.return;
        e !== null &&
        (e.tag === 4 && (t = !0), e.tag !== 3 && e.tag !== 5 && e.tag !== 27);

      )
        e = e.return;
      return t;
    }
    function v(e) {
      var t = [null, null],
        n = g(e);
      return n === null || y(t, e, n.child, { foundSelf: !1 }), t;
    }
    function y(e, t, n, r) {
      for (; n !== null; ) {
        if (n === t) r.foundSelf = !0;
        else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
          if (r.foundSelf) return (e[1] = n), !0;
          e[0] = n;
        } else if (
          (n.tag !== 22 || n.memoizedState === null) &&
          y(e, t, n.child, r)
        )
          return !0;
        n = n.sibling;
      }
      return !1;
    }
    function b(e) {
      switch (e.tag) {
        case 5:
        case 27:
        case 6:
          return e.stateNode;
        case 3:
          return e.stateNode.containerInfo;
        default:
          throw Error(s(559));
      }
    }
    var x = null,
      S = null;
    function C(e, t, n) {
      return e === n || (e === t && ((x = e), !0));
    }
    function ee(e, t, n) {
      return e === n ? ((S = e), !1) : e === t && (S !== null && (x = e), !0);
    }
    function w(e) {
      if (e === null) return null;
      do e = e === null ? null : e.return;
      while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
      return e || null;
    }
    function T(e, t, n) {
      for (var r = 0, i = e; i; i = n(i)) r++;
      i = 0;
      for (var a = t; a; a = n(a)) i++;
      for (; 0 < r - i; ) (e = n(e)), r--;
      for (; 0 < i - r; ) (t = n(t)), i--;
      for (; r--; ) {
        if (e === t || (t !== null && e === t.alternate)) return e;
        (e = n(e)), (t = n(t));
      }
      return null;
    }
    var E = Object.assign,
      te = Symbol.for(`react.element`),
      D = Symbol.for(`react.transitional.element`),
      O = Symbol.for(`react.portal`),
      k = Symbol.for(`react.fragment`),
      ne = Symbol.for(`react.strict_mode`),
      re = Symbol.for(`react.profiler`),
      ie = Symbol.for(`react.consumer`),
      A = Symbol.for(`react.context`),
      j = Symbol.for(`react.forward_ref`),
      ae = Symbol.for(`react.suspense`),
      oe = Symbol.for(`react.suspense_list`),
      se = Symbol.for(`react.memo`),
      ce = Symbol.for(`react.lazy`),
      le = Symbol.for(`react.activity`),
      ue = Symbol.for(`react.legacy_hidden`),
      de = Symbol.for(`react.memo_cache_sentinel`),
      fe = Symbol.for(`react.view_transition`),
      pe = Symbol.for(`react.recoverable`),
      me = Symbol.iterator;
    function M(e) {
      return typeof e != `object` || !e
        ? null
        : ((e = (me && e[me]) || e[`@@iterator`]),
          typeof e == `function` ? e : null);
    }
    var he = Symbol.for(`react.client.reference`);
    function ge(e) {
      if (e == null) return null;
      if (typeof e == `function`)
        return e.$$typeof === he ? null : e.displayName || e.name || null;
      if (typeof e == `string`) return e;
      switch (e) {
        case k:
          return `Fragment`;
        case re:
          return `Profiler`;
        case ne:
          return `StrictMode`;
        case ae:
          return `Suspense`;
        case oe:
          return `SuspenseList`;
        case le:
          return `Activity`;
        case fe:
          return `ViewTransition`;
      }
      if (typeof e == `object`)
        switch (e.$$typeof) {
          case O:
            return `Portal`;
          case A:
            return e.displayName || `Context`;
          case ie:
            return (e._context.displayName || `Context`) + `.Consumer`;
          case j:
            var t = e.render;
            return (
              (e = e.displayName),
              (e ||=
                ((e = t.displayName || t.name || ``),
                e === `` ? `ForwardRef` : `ForwardRef(` + e + `)`)),
              e
            );
          case se:
            return (
              (t = e.displayName || null), t === null ? ge(e.type) || `Memo` : t
            );
          case ce:
            (t = e._payload), (e = e._init);
            try {
              return ge(e(t));
            } catch {}
        }
      return null;
    }
    var _e = Array.isArray,
      N = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      P = a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      ve = { pending: !1, data: null, method: null, action: null },
      ye = [],
      be = -1;
    function xe(e) {
      return { current: e };
    }
    function Se(e) {
      0 > be || ((e.current = ye[be]), (ye[be] = null), be--);
    }
    function F(e, t) {
      be++, (ye[be] = e.current), (e.current = t);
    }
    var Ce = xe(null),
      we = xe(null),
      Te = xe(null),
      Ee = xe(null);
    function De(e, t) {
      switch ((F(Te, t), F(we, e), F(Ce, null), t.nodeType)) {
        case 9:
        case 11:
          e = (e = t.documentElement) && (e = e.namespaceURI) ? up(e) : 0;
          break;
        default:
          if (((e = t.tagName), (t = t.namespaceURI)))
            (t = up(t)), (e = dp(t, e));
          else
            switch (e) {
              case `svg`:
                e = 1;
                break;
              case `math`:
                e = 2;
                break;
              default:
                e = 0;
            }
      }
      Se(Ce), F(Ce, e);
    }
    function Oe() {
      Se(Ce), Se(we), Se(Te);
    }
    function ke(e) {
      var t = e.memoizedState;
      t !== null && ((sh._currentValue = t.memoizedState), F(Ee, e)),
        (t = Ce.current);
      var n = dp(t, e.type);
      t !== n && (F(we, e), F(Ce, n));
    }
    function Ae(e) {
      we.current === e && (Se(Ce), Se(we)),
        Ee.current === e && (Se(Ee), (sh._currentValue = ve));
    }
    var je, I;
    function Me(e) {
      if (je === void 0)
        try {
          throw Error();
        } catch (e) {
          var t = e.stack.trim().match(/\n( *(at )?)/);
          (je = (t && t[1]) || ``),
            (I =
              -1 <
              e.stack.indexOf(`
    at`)
                ? ` (<anonymous>)`
                : -1 < e.stack.indexOf(`@`)
                ? `@unknown:0:0`
                : ``);
        }
      return (
        `
` +
        je +
        e +
        I
      );
    }
    var Ne = !1;
    function Pe(e, t) {
      if (!e || Ne) return ``;
      Ne = !0;
      var n = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      try {
        var r = {
          DetermineComponentFrameRoot: function () {
            try {
              if (t) {
                var n = function () {
                  throw Error();
                };
                if (
                  (Object.defineProperty(n.prototype, "props", {
                    set: function () {
                      throw Error();
                    },
                  }),
                  typeof Reflect == `object` && Reflect.construct)
                ) {
                  try {
                    Reflect.construct(n, []);
                  } catch (e) {
                    var r = e;
                  }
                  Reflect.construct(e, [], n);
                } else {
                  try {
                    n.call();
                  } catch (e) {
                    r = e;
                  }
                  n = !1;
                  try {
                    var i = Object.getOwnPropertyDescriptor(
                      e.prototype,
                      `props`
                    );
                    Object.defineProperty(e.prototype, "props", {
                      configurable: !0,
                      set: function () {
                        throw Error();
                      },
                    }),
                      (n = !0),
                      new e();
                  } finally {
                    n &&
                      (i === void 0
                        ? delete e.prototype.props
                        : Object.defineProperty(e.prototype, "props", i));
                  }
                }
              } else {
                try {
                  throw Error();
                } catch (e) {
                  r = e;
                }
                (n = e()) &&
                  typeof n.catch == `function` &&
                  n.catch(function () {});
              }
            } catch (e) {
              if (e && r && typeof e.stack == `string`)
                return [e.stack, r.stack];
            }
            return [null, null];
          },
        };
        r.DetermineComponentFrameRoot.displayName = `DetermineComponentFrameRoot`;
        var i = Object.getOwnPropertyDescriptor(
          r.DetermineComponentFrameRoot,
          `name`
        );
        i &&
          i.configurable &&
          Object.defineProperty(r.DetermineComponentFrameRoot, "name", {
            value: `DetermineComponentFrameRoot`,
          });
        var a = r.DetermineComponentFrameRoot(),
          o = a[0],
          s = a[1];
        if (o && s) {
          var c = o.split(`
`),
            l = s.split(`
`);
          for (
            i = r = 0;
            r < c.length && !c[r].includes(`DetermineComponentFrameRoot`);

          )
            r++;
          for (
            ;
            i < l.length && !l[i].includes(`DetermineComponentFrameRoot`);

          )
            i++;
          if (r === c.length || i === l.length)
            for (
              r = c.length - 1, i = l.length - 1;
              1 <= r && 0 <= i && c[r] !== l[i];

            )
              i--;
          for (; 1 <= r && 0 <= i; r--, i--)
            if (c[r] !== l[i]) {
              if (r !== 1 || i !== 1)
                do
                  if ((r--, i--, 0 > i || c[r] !== l[i])) {
                    var u =
                      `
` + c[r].replace(` at new `, ` at `);
                    return (
                      e.displayName &&
                        u.includes(`<anonymous>`) &&
                        (u = u.replace(`<anonymous>`, e.displayName)),
                      u
                    );
                  }
                while (1 <= r && 0 <= i);
              break;
            }
        }
      } finally {
        (Ne = !1), (Error.prepareStackTrace = n);
      }
      return (n = e ? e.displayName || e.name : ``) ? Me(n) : ``;
    }
    function Fe(e, t) {
      switch (e.tag) {
        case 26:
        case 27:
        case 5:
          return Me(e.type);
        case 16:
          return Me(`Lazy`);
        case 13:
          return e.child !== t && t !== null
            ? Me(`Suspense Fallback`)
            : Me(`Suspense`);
        case 19:
          return Me(`SuspenseList`);
        case 0:
        case 15:
          return Pe(e.type, !1);
        case 11:
          return Pe(e.type.render, !1);
        case 1:
          return Pe(e.type, !0);
        case 31:
          return Me(`Activity`);
        case 30:
          return Me(`ViewTransition`);
        default:
          return ``;
      }
    }
    function Ie(e) {
      try {
        var t = ``,
          n = null;
        do (t += Fe(e, n)), (n = e), (e = e.return);
        while (e);
        return t;
      } catch (e) {
        return (
          `
Error generating stack: ` +
          e.message +
          `
` +
          e.stack
        );
      }
    }
    var Le = Object.prototype.hasOwnProperty,
      Re = t.unstable_scheduleCallback,
      ze = t.unstable_cancelCallback,
      Be = t.unstable_shouldYield,
      L = t.unstable_requestPaint,
      Ve = t.unstable_now,
      He = t.unstable_getCurrentPriorityLevel,
      Ue = t.unstable_ImmediatePriority,
      We = t.unstable_UserBlockingPriority,
      Ge = t.unstable_NormalPriority,
      Ke = t.unstable_LowPriority,
      qe = t.unstable_IdlePriority,
      Je = t.log,
      Ye = t.unstable_setDisableYieldValue,
      Xe = null,
      Ze = null;
    function Qe(e) {
      if (
        (typeof Je == `function` && Ye(e),
        Ze && typeof Ze.setStrictMode == `function`)
      )
        try {
          Ze.setStrictMode(Xe, e);
        } catch {}
    }
    var $e = Math.clz32 ? Math.clz32 : nt,
      et = Math.log,
      tt = Math.LN2;
    function nt(e) {
      return (e >>>= 0), e === 0 ? 32 : (31 - ((et(e) / tt) | 0)) | 0;
    }
    var rt = 256,
      it = 262144,
      at = 4194304;
    function ot(e) {
      var t = e & 42;
      if (t !== 0) return t;
      switch (e & -e) {
        case 1:
          return 1;
        case 2:
          return 2;
        case 4:
          return 4;
        case 8:
          return 8;
        case 16:
          return 16;
        case 32:
          return 32;
        case 64:
          return 64;
        case 128:
          return 128;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
          return e & -e;
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return e & 3932160;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return e & 62914560;
        case 67108864:
          return 67108864;
        case 134217728:
          return 134217728;
        case 268435456:
          return 268435456;
        case 536870912:
          return 536870912;
        case 1073741824:
          return 0;
        default:
          return e;
      }
    }
    function st(e, t, n) {
      var r = e.pendingLanes;
      if (r === 0) return 0;
      var i = 0,
        a = e.suspendedLanes,
        o = e.pingedLanes;
      e = e.warmLanes;
      var s = r & 134217727;
      return (
        s === 0
          ? ((s = r & ~a),
            s === 0
              ? o === 0
                ? n || ((n = r & ~e), n !== 0 && (i = ot(n)))
                : (i = ot(o))
              : (i = ot(s)))
          : ((r = s & ~a),
            r === 0
              ? ((o &= s),
                o === 0
                  ? n || ((n = s & ~e), n !== 0 && (i = ot(n)))
                  : (i = ot(o)))
              : (i = ot(r))),
        i === 0
          ? 0
          : t !== 0 &&
            t !== i &&
            (t & a) === 0 &&
            ((a = i & -i), (n = t & -t), a >= n || (a === 32 && n & 4194048))
          ? t
          : i
      );
    }
    function ct(e, t) {
      return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
    }
    function lt(e, t) {
      t & 8 && (t |= t & 32);
      var n = e.entangledLanes;
      if (n !== 0)
        for (e = e.entanglements, n &= t; 0 < n; ) {
          var r = 31 - $e(n),
            i = 1 << r;
          (t |= e[r]), (n &= ~i);
        }
      return t;
    }
    function ut(e, t) {
      switch (e) {
        case 1:
        case 2:
        case 4:
        case 8:
        case 64:
          return t + 250;
        case 16:
        case 32:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return t + 5e3;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return -1;
        case 67108864:
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824:
          return -1;
        default:
          return -1;
      }
    }
    function dt() {
      var e = at;
      return (at <<= 1), !(at & 62914560) && (at = 4194304), e;
    }
    function ft(e) {
      for (var t = [], n = 0; 31 > n; n++) t.push(e);
      return t;
    }
    function pt(e, t) {
      (e.pendingLanes |= t),
        t !== 268435456 &&
          ((e.suspendedLanes = 0), (e.pingedLanes = 0), (e.warmLanes = 0));
    }
    function mt(e, t, n, r, i, a) {
      var o = e.pendingLanes;
      (e.pendingLanes = n),
        (e.suspendedLanes = 0),
        (e.pingedLanes = 0),
        (e.warmLanes = 0),
        (e.expiredLanes &= n),
        (e.entangledLanes &= n),
        (e.errorRecoveryDisabledLanes &= n),
        (e.shellSuspendCounter = 0);
      var s = e.entanglements,
        c = e.expirationTimes,
        l = e.hiddenUpdates;
      for (n = o & ~n; 0 < n; ) {
        var u = 31 - $e(n),
          d = 1 << u;
        (s[u] = 0), (c[u] = -1);
        var f = l[u];
        if (f !== null)
          for (l[u] = null, u = 0; u < f.length; u++) {
            var p = f[u];
            p !== null && (p.lane &= -536870913);
          }
        n &= ~d;
      }
      r !== 0 && ht(e, r, 0),
        a !== 0 &&
          i === 0 &&
          e.tag !== 0 &&
          (e.suspendedLanes |= a & ~(o & ~t));
    }
    function ht(e, t, n) {
      (e.pendingLanes |= t), (e.suspendedLanes &= ~t);
      var r = 31 - $e(t);
      (e.entangledLanes |= t),
        (e.entanglements[r] = e.entanglements[r] | 1073741824 | (n & 261930));
    }
    function gt(e, t) {
      var n = (e.entangledLanes |= t);
      for (e = e.entanglements; n; ) {
        var r = 31 - $e(n),
          i = 1 << r;
        (i & t) | (e[r] & t) && (e[r] |= t), (n &= ~i);
      }
    }
    function _t(e, t) {
      var n = t & -t;
      return (
        (n = n & 42 ? 1 : vt(n)), (n & (e.suspendedLanes | t)) === 0 ? n : 0
      );
    }
    function vt(e) {
      switch (e) {
        case 2:
          e = 1;
          break;
        case 8:
          e = 4;
          break;
        case 32:
          e = 16;
          break;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          e = 128;
          break;
        case 268435456:
          e = 134217728;
          break;
        default:
          e = 0;
      }
      return e;
    }
    function yt(e) {
      return (
        (e &= -e), 2 < e ? (8 < e ? (e & 134217727 ? 32 : 268435456) : 8) : 2
      );
    }
    function bt() {
      var e = P.p;
      return e === 0 ? ((e = window.event), e === void 0 ? 32 : Ch(e.type)) : e;
    }
    function xt(e, t) {
      var n = P.p;
      try {
        return (P.p = e), t();
      } finally {
        P.p = n;
      }
    }
    var St = Math.random().toString(36).slice(2),
      Ct = `__reactFiber$` + St,
      R = `__reactProps$` + St,
      wt = `__reactContainer$` + St,
      Tt = `__reactEvents$` + St,
      Et = `__reactListeners$` + St,
      Dt = `__reactHandles$` + St,
      Ot = `__reactResources$` + St,
      kt = `__reactMarker$` + St,
      At = `__reactLoad$` + St;
    function jt(e) {
      delete e[Ct], delete e[R], delete e[Et], delete e[Dt];
    }
    function Mt(e) {
      var t;
      if ((t = e[Ct])) return t;
      for (var n = e.parentNode; n; ) {
        if ((t = n[wt] || n[Ct])) {
          if (
            ((n = t.alternate),
            t.child !== null || (n !== null && n.child !== null))
          )
            for (e = fm(e); e !== null; ) {
              if ((n = e[Ct])) return n;
              e = fm(e);
            }
          return t;
        }
        (e = n), (n = e.parentNode);
      }
      return null;
    }
    function Nt(e) {
      if ((e = e[Ct] || e[wt])) {
        var t = e.tag;
        if (
          t === 5 ||
          t === 6 ||
          t === 13 ||
          t === 31 ||
          t === 26 ||
          t === 27 ||
          t === 3
        )
          return e;
      }
      return null;
    }
    function Pt(e) {
      var t = e.tag;
      if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
      throw Error(s(33));
    }
    function Ft(e) {
      var t = e[Ot];
      return (
        (t ||= e[Ot] =
          { hoistableStyles: new Map(), hoistableScripts: new Map() }),
        t
      );
    }
    function It(e) {
      e[kt] = !0;
    }
    function Lt(e) {
      e[At] = void 0;
    }
    var Rt = new Set(),
      zt = {};
    function Bt(e, t) {
      Vt(e, t), Vt(e + `Capture`, t);
    }
    function Vt(e, t) {
      for (zt[e] = t, e = 0; e < t.length; e++) Rt.add(t[e]);
    }
    var Ht = RegExp(
        `^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`
      ),
      Ut = {},
      Wt = {};
    function Gt(e) {
      return Le.call(Wt, e)
        ? !0
        : Le.call(Ut, e)
        ? !1
        : Ht.test(e)
        ? (Wt[e] = !0)
        : ((Ut[e] = !0), !1);
    }
    var z = !1;
    function Kt() {
      var e = z;
      return (z = !1), e;
    }
    function qt(e, t, n) {
      if (Gt(t)) {
        if (n === null) e.removeAttribute(t);
        else {
          switch (typeof n) {
            case `undefined`:
            case `function`:
            case `symbol`:
              e.removeAttribute(t);
              return;
            case `boolean`:
              var r = t.toLowerCase().slice(0, 5);
              if (r !== `data-` && r !== `aria-`) {
                e.removeAttribute(t);
                return;
              }
          }
          e.setAttribute(t, n);
        }
      }
    }
    function Jt(e, t, n) {
      if (n === null) e.removeAttribute(t);
      else {
        switch (typeof n) {
          case `undefined`:
          case `function`:
          case `symbol`:
          case `boolean`:
            e.removeAttribute(t);
            return;
        }
        e.setAttribute(t, n);
      }
    }
    function Yt(e, t, n, r) {
      if (r === null) e.removeAttribute(n);
      else {
        switch (typeof r) {
          case `undefined`:
          case `function`:
          case `symbol`:
          case `boolean`:
            e.removeAttribute(n);
            return;
        }
        e.setAttributeNS(t, n, r);
      }
    }
    function Xt(e) {
      switch (typeof e) {
        case `bigint`:
        case `boolean`:
        case `number`:
        case `string`:
        case `undefined`:
          return e;
        case `object`:
          return e;
        default:
          return ``;
      }
    }
    function Zt(e) {
      var t = e.type;
      return (
        (e = e.nodeName) &&
        e.toLowerCase() === `input` &&
        (t === `checkbox` || t === `radio`)
      );
    }
    function Qt(e, t, n) {
      var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
      if (
        !e.hasOwnProperty(t) &&
        r !== void 0 &&
        typeof r.get == `function` &&
        typeof r.set == `function`
      ) {
        var i = r.get,
          a = r.set;
        return (
          Object.defineProperty(e, t, {
            configurable: !0,
            get: function () {
              return i.call(this);
            },
            set: function (e) {
              (n = `` + e), a.call(this, e);
            },
          }),
          Object.defineProperty(e, t, { enumerable: r.enumerable }),
          {
            getValue: function () {
              return n;
            },
            setValue: function (e) {
              n = `` + e;
            },
            stopTracking: function () {
              (e._valueTracker = null), delete e[t];
            },
          }
        );
      }
    }
    function $t(e) {
      if (!e._valueTracker) {
        var t = Zt(e) ? `checked` : `value`;
        e._valueTracker = Qt(e, t, `` + e[t]);
      }
    }
    function en(e) {
      if (!e) return !1;
      var t = e._valueTracker;
      if (!t) return !0;
      var n = t.getValue(),
        r = ``;
      return (
        e && (r = Zt(e) ? (e.checked ? `true` : `false`) : e.value),
        (e = r),
        e !== n && (t.setValue(e), !0)
      );
    }
    var tn = /[\n"\\]/g;
    function nn(e) {
      return e.replace(tn, function (e) {
        return `\\` + e.charCodeAt(0).toString(16) + ` `;
      });
    }
    function rn(e, t, n, r, i, a, o, s) {
      (e.name = ``),
        o != null &&
        typeof o != `function` &&
        typeof o != `symbol` &&
        typeof o != `boolean`
          ? (e.type = o)
          : e.removeAttribute(`type`),
        t == null
          ? (o !== `submit` && o !== `reset`) || e.removeAttribute(`value`)
          : o === `number`
          ? ((t === 0 && e.value === ``) || e.value != t) &&
            (e.value = `` + Xt(t))
          : e.value !== `` + Xt(t) && (e.value = `` + Xt(t)),
        t == null
          ? n == null
            ? r != null && e.removeAttribute(`value`)
            : on(e, Xt(n))
          : o === `number` && e.value == t
          ? on(e, Xt(e.value))
          : on(e, Xt(t)),
        i == null && a != null && (e.defaultChecked = !!a),
        i != null &&
          (e.checked = i && typeof i != `function` && typeof i != `symbol`),
        s != null &&
        typeof s != `function` &&
        typeof s != `symbol` &&
        typeof s != `boolean`
          ? (e.name = `` + Xt(s))
          : e.removeAttribute(`name`);
    }
    function an(e, t, n, r, i, a, o, s) {
      if (
        (a != null &&
          typeof a != `function` &&
          typeof a != `symbol` &&
          typeof a != `boolean` &&
          (e.type = a),
        t != null || n != null)
      ) {
        if (!((a !== `submit` && a !== `reset`) || t != null)) {
          $t(e);
          return;
        }
        (n = n == null ? `` : `` + Xt(n)),
          (t = t == null ? n : `` + Xt(t)),
          s || t === e.value || (e.value = t),
          (e.defaultValue = t);
      }
      (r ??= i),
        (r = typeof r != `function` && typeof r != `symbol` && !!r),
        (e.checked = s ? e.checked : !!r),
        (e.defaultChecked = !!r),
        o != null &&
          typeof o != `function` &&
          typeof o != `symbol` &&
          typeof o != `boolean` &&
          (e.name = o),
        $t(e);
    }
    function on(e, t) {
      e.defaultValue !== `` + t && (e.defaultValue = `` + t);
    }
    function sn(e, t, n, r) {
      if (((e = e.options), t)) {
        t = {};
        for (var i = 0; i < n.length; i++) t[`$` + n[i]] = !0;
        for (n = 0; n < e.length; n++)
          (i = t.hasOwnProperty(`$` + e[n].value)),
            e[n].selected !== i && (e[n].selected = i),
            i && r && (e[n].defaultSelected = !0);
      } else {
        for (n = `` + Xt(n), t = null, i = 0; i < e.length; i++) {
          if (e[i].value === n) {
            (e[i].selected = !0), r && (e[i].defaultSelected = !0);
            return;
          }
          t !== null || e[i].disabled || (t = e[i]);
        }
        t !== null && (t.selected = !0);
      }
    }
    function cn(e, t, n) {
      t != null && ((t = `` + Xt(t)), t !== e.value && (e.value = t), n == null)
        ? e.defaultValue !== t && (e.defaultValue = t)
        : (e.defaultValue = n == null ? `` : `` + Xt(n));
    }
    function ln(e, t, n, r) {
      if (t == null) {
        if (r != null) {
          if (n != null) throw Error(s(92));
          if (_e(r)) {
            if (1 < r.length) throw Error(s(93));
            r = r[0];
          }
          n = r;
        }
        (n ??= ``), (t = n);
      }
      (n = Xt(t)),
        (e.defaultValue = n),
        (r = e.textContent),
        r === n && r !== `` && r !== null && (e.value = r),
        $t(e);
    }
    function un(e, t) {
      if (t) {
        var n = e.firstChild;
        if (n && n === e.lastChild && n.nodeType === 3) {
          n.nodeValue = t;
          return;
        }
      }
      e.textContent = t;
    }
    var dn = new Set(
      `animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(
        ` `
      )
    );
    function fn(e, t, n) {
      var r = t.indexOf(`--`) === 0;
      n == null || typeof n == `boolean` || n === ``
        ? r
          ? e.setProperty(t, ``)
          : t === `float`
          ? (e.cssFloat = ``)
          : (e[t] = ``)
        : r
        ? e.setProperty(t, n)
        : typeof n != `number` || n === 0 || dn.has(t)
        ? t === `float`
          ? (e.cssFloat = n)
          : (e[t] = (`` + n).trim())
        : (e[t] = n + `px`);
    }
    function pn(e, t, n) {
      if (t != null && typeof t != `object`) throw Error(s(62));
      if (((e = e.style), n != null)) {
        for (var r in n)
          !n.hasOwnProperty(r) ||
            (t != null && t.hasOwnProperty(r)) ||
            (r.indexOf(`--`) === 0
              ? e.setProperty(r, ``)
              : r === `float`
              ? (e.cssFloat = ``)
              : (e[r] = ``),
            (z = !0));
        for (var i in t)
          (r = t[i]),
            t.hasOwnProperty(i) && n[i] !== r && (fn(e, i, r), (z = !0));
      } else for (var a in t) t.hasOwnProperty(a) && fn(e, a, t[a]);
    }
    function mn(e) {
      if (e.indexOf(`-`) === -1) return !1;
      switch (e) {
        case `annotation-xml`:
        case `color-profile`:
        case `font-face`:
        case `font-face-src`:
        case `font-face-uri`:
        case `font-face-format`:
        case `font-face-name`:
        case `missing-glyph`:
          return !1;
        default:
          return !0;
      }
    }
    var hn = new Map([
        [`acceptCharset`, `accept-charset`],
        [`htmlFor`, `for`],
        [`httpEquiv`, `http-equiv`],
        [`crossOrigin`, `crossorigin`],
        [`accentHeight`, `accent-height`],
        [`alignmentBaseline`, `alignment-baseline`],
        [`arabicForm`, `arabic-form`],
        [`baselineShift`, `baseline-shift`],
        [`capHeight`, `cap-height`],
        [`clipPath`, `clip-path`],
        [`clipRule`, `clip-rule`],
        [`colorInterpolation`, `color-interpolation`],
        [`colorInterpolationFilters`, `color-interpolation-filters`],
        [`colorProfile`, `color-profile`],
        [`colorRendering`, `color-rendering`],
        [`dominantBaseline`, `dominant-baseline`],
        [`enableBackground`, `enable-background`],
        [`fillOpacity`, `fill-opacity`],
        [`fillRule`, `fill-rule`],
        [`floodColor`, `flood-color`],
        [`floodOpacity`, `flood-opacity`],
        [`fontFamily`, `font-family`],
        [`fontSize`, `font-size`],
        [`fontSizeAdjust`, `font-size-adjust`],
        [`fontStretch`, `font-stretch`],
        [`fontStyle`, `font-style`],
        [`fontVariant`, `font-variant`],
        [`fontWeight`, `font-weight`],
        [`glyphName`, `glyph-name`],
        [`glyphOrientationHorizontal`, `glyph-orientation-horizontal`],
        [`glyphOrientationVertical`, `glyph-orientation-vertical`],
        [`horizAdvX`, `horiz-adv-x`],
        [`horizOriginX`, `horiz-origin-x`],
        [`imageRendering`, `image-rendering`],
        [`letterSpacing`, `letter-spacing`],
        [`lightingColor`, `lighting-color`],
        [`markerEnd`, `marker-end`],
        [`markerMid`, `marker-mid`],
        [`markerStart`, `marker-start`],
        [`maskType`, `mask-type`],
        [`overlinePosition`, `overline-position`],
        [`overlineThickness`, `overline-thickness`],
        [`paintOrder`, `paint-order`],
        [`panose-1`, `panose-1`],
        [`pointerEvents`, `pointer-events`],
        [`renderingIntent`, `rendering-intent`],
        [`shapeRendering`, `shape-rendering`],
        [`stopColor`, `stop-color`],
        [`stopOpacity`, `stop-opacity`],
        [`strikethroughPosition`, `strikethrough-position`],
        [`strikethroughThickness`, `strikethrough-thickness`],
        [`strokeDasharray`, `stroke-dasharray`],
        [`strokeDashoffset`, `stroke-dashoffset`],
        [`strokeLinecap`, `stroke-linecap`],
        [`strokeLinejoin`, `stroke-linejoin`],
        [`strokeMiterlimit`, `stroke-miterlimit`],
        [`strokeOpacity`, `stroke-opacity`],
        [`strokeWidth`, `stroke-width`],
        [`textAnchor`, `text-anchor`],
        [`textDecoration`, `text-decoration`],
        [`textRendering`, `text-rendering`],
        [`transformOrigin`, `transform-origin`],
        [`underlinePosition`, `underline-position`],
        [`underlineThickness`, `underline-thickness`],
        [`unicodeBidi`, `unicode-bidi`],
        [`unicodeRange`, `unicode-range`],
        [`unitsPerEm`, `units-per-em`],
        [`vAlphabetic`, `v-alphabetic`],
        [`vHanging`, `v-hanging`],
        [`vIdeographic`, `v-ideographic`],
        [`vMathematical`, `v-mathematical`],
        [`vectorEffect`, `vector-effect`],
        [`vertAdvY`, `vert-adv-y`],
        [`vertOriginX`, `vert-origin-x`],
        [`vertOriginY`, `vert-origin-y`],
        [`wordSpacing`, `word-spacing`],
        [`writingMode`, `writing-mode`],
        [`xmlnsXlink`, `xmlns:xlink`],
        [`xHeight`, `x-height`],
      ]),
      gn =
        /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function _n(e) {
      return gn.test(`` + e)
        ? `javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`
        : e;
    }
    function vn() {}
    var yn = null;
    function bn(e) {
      return (
        (e = e.target || e.srcElement || window),
        e.correspondingUseElement && (e = e.correspondingUseElement),
        e.nodeType === 3 ? e.parentNode : e
      );
    }
    var xn = null,
      Sn = null;
    function Cn(e) {
      var t = Nt(e);
      if (t && (e = t.stateNode)) {
        var n = e[R] || null;
        a: switch (((e = t.stateNode), t.type)) {
          case `input`:
            if (
              (rn(
                e,
                n.value,
                n.defaultValue,
                n.defaultValue,
                n.checked,
                n.defaultChecked,
                n.type,
                n.name
              ),
              (t = n.name),
              n.type === `radio` && t != null)
            ) {
              for (n = e; n.parentNode; ) n = n.parentNode;
              for (
                n = n.querySelectorAll(
                  `input[name="` + nn(`` + t) + `"][type="radio"]`
                ),
                  t = 0;
                t < n.length;
                t++
              ) {
                var r = n[t];
                if (r !== e && r.form === e.form) {
                  var i = r[R] || null;
                  if (!i) throw Error(s(90));
                  rn(
                    r,
                    i.value,
                    i.defaultValue,
                    i.defaultValue,
                    i.checked,
                    i.defaultChecked,
                    i.type,
                    i.name
                  );
                }
              }
              for (t = 0; t < n.length; t++)
                (r = n[t]), r.form === e.form && en(r);
            }
            break a;
          case `textarea`:
            cn(e, n.value, n.defaultValue);
            break a;
          case `select`:
            (t = n.value), t != null && sn(e, !!n.multiple, t, !1);
        }
      }
    }
    var wn = !1;
    function Tn(e, t, n) {
      if (wn) return e(t, n);
      wn = !0;
      try {
        return e(t);
      } finally {
        if (
          ((wn = !1),
          (xn !== null || Sn !== null) &&
            (zd(), xn && ((t = xn), (e = Sn), (Sn = xn = null), Cn(t), e)))
        )
          for (t = 0; t < e.length; t++) Cn(e[t]);
      }
    }
    function En(e, t) {
      var n = e.stateNode;
      if (n === null) return null;
      var r = n[R] || null;
      if (r === null) return null;
      n = r[t];
      a: switch (t) {
        case `onClick`:
        case `onClickCapture`:
        case `onDoubleClick`:
        case `onDoubleClickCapture`:
        case `onMouseDown`:
        case `onMouseDownCapture`:
        case `onMouseMove`:
        case `onMouseMoveCapture`:
        case `onMouseUp`:
        case `onMouseUpCapture`:
        case `onMouseEnter`:
          (r = !r.disabled) ||
            ((e = e.type),
            (r =
              e !== `button` &&
              e !== `input` &&
              e !== `select` &&
              e !== `textarea`)),
            (e = !r);
          break a;
        default:
          e = !1;
      }
      if (e) return null;
      if (n && typeof n != `function`) throw Error(s(231, t, typeof n));
      return n;
    }
    var Dn =
        typeof window < `u` &&
        window.document !== void 0 &&
        window.document.createElement !== void 0,
      On = !1;
    if (Dn)
      try {
        var kn = {};
        Object.defineProperty(kn, "passive", {
          get: function () {
            On = !0;
          },
        }),
          window.addEventListener(`test`, kn, kn),
          window.removeEventListener(`test`, kn, kn);
      } catch {
        On = !1;
      }
    var An = null,
      jn = null,
      Mn = null;
    function Nn() {
      if (Mn) return Mn;
      var e,
        t = jn,
        n = t.length,
        r,
        i = `value` in An ? An.value : An.textContent,
        a = i.length;
      for (e = 0; e < n && t[e] === i[e]; e++);
      var o = n - e;
      for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
      return (Mn = i.slice(e, 1 < r ? 1 - r : void 0));
    }
    function Pn(e) {
      var t = e.keyCode;
      return (
        `charCode` in e
          ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
          : (e = t),
        e === 10 && (e = 13),
        32 <= e || e === 13 ? e : 0
      );
    }
    function Fn() {
      return !0;
    }
    function In() {
      return !1;
    }
    function Ln(e) {
      function t(t, n, r, i, a) {
        for (var o in ((this._reactName = t),
        (this._targetInst = r),
        (this.type = n),
        (this.nativeEvent = i),
        (this.target = a),
        (this.currentTarget = null),
        e))
          e.hasOwnProperty(o) && ((t = e[o]), (this[o] = t ? t(i) : i[o]));
        return (
          (this.isDefaultPrevented = (
            i.defaultPrevented == null
              ? !1 === i.returnValue
              : i.defaultPrevented
          )
            ? Fn
            : In),
          (this.isPropagationStopped = In),
          this
        );
      }
      return (
        E(t.prototype, {
          preventDefault: function () {
            this.defaultPrevented = !0;
            var e = this.nativeEvent;
            e &&
              (e.preventDefault
                ? e.preventDefault()
                : typeof e.returnValue != `unknown` && (e.returnValue = !1),
              (this.isDefaultPrevented = Fn));
          },
          stopPropagation: function () {
            var e = this.nativeEvent;
            e &&
              (e.stopPropagation
                ? e.stopPropagation()
                : typeof e.cancelBubble != `unknown` && (e.cancelBubble = !0),
              (this.isPropagationStopped = Fn));
          },
          persist: function () {},
          isPersistent: Fn,
        }),
        t
      );
    }
    var Rn = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function (e) {
          return e.timeStamp || Date.now();
        },
        defaultPrevented: 0,
        isTrusted: 0,
      },
      zn = Ln(Rn),
      Bn = E({}, Rn, { view: 0, detail: 0 }),
      Vn = Ln(Bn),
      Hn,
      Un,
      Wn,
      Gn = E({}, Bn, {
        screenX: 0,
        screenY: 0,
        clientX: 0,
        clientY: 0,
        pageX: 0,
        pageY: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        getModifierState: nr,
        button: 0,
        buttons: 0,
        relatedTarget: function (e) {
          return e.relatedTarget === void 0
            ? e.fromElement === e.srcElement
              ? e.toElement
              : e.fromElement
            : e.relatedTarget;
        },
        movementX: function (e) {
          return `movementX` in e
            ? e.movementX
            : (e !== Wn &&
                (Wn && e.type === `mousemove`
                  ? ((Hn = e.screenX - Wn.screenX),
                    (Un = e.screenY - Wn.screenY))
                  : (Un = Hn = 0),
                (Wn = e)),
              Hn);
        },
        movementY: function (e) {
          return `movementY` in e ? e.movementY : Un;
        },
      }),
      Kn = Ln(Gn),
      qn = Ln(E({}, Gn, { dataTransfer: 0 })),
      Jn = Ln(E({}, Bn, { relatedTarget: 0 })),
      Yn = Ln(
        E({}, Rn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 })
      ),
      Xn = Ln(
        E({}, Rn, {
          clipboardData: function (e) {
            return `clipboardData` in e
              ? e.clipboardData
              : window.clipboardData;
          },
        })
      ),
      Zn = Ln(E({}, Rn, { data: 0 })),
      Qn = {
        Esc: `Escape`,
        Spacebar: ` `,
        Left: `ArrowLeft`,
        Up: `ArrowUp`,
        Right: `ArrowRight`,
        Down: `ArrowDown`,
        Del: `Delete`,
        Win: `OS`,
        Menu: `ContextMenu`,
        Apps: `ContextMenu`,
        Scroll: `ScrollLock`,
        MozPrintableKey: `Unidentified`,
      },
      $n = {
        8: `Backspace`,
        9: `Tab`,
        12: `Clear`,
        13: `Enter`,
        16: `Shift`,
        17: `Control`,
        18: `Alt`,
        19: `Pause`,
        20: `CapsLock`,
        27: `Escape`,
        32: ` `,
        33: `PageUp`,
        34: `PageDown`,
        35: `End`,
        36: `Home`,
        37: `ArrowLeft`,
        38: `ArrowUp`,
        39: `ArrowRight`,
        40: `ArrowDown`,
        45: `Insert`,
        46: `Delete`,
        112: `F1`,
        113: `F2`,
        114: `F3`,
        115: `F4`,
        116: `F5`,
        117: `F6`,
        118: `F7`,
        119: `F8`,
        120: `F9`,
        121: `F10`,
        122: `F11`,
        123: `F12`,
        144: `NumLock`,
        145: `ScrollLock`,
        224: `Meta`,
      },
      er = {
        Alt: `altKey`,
        Control: `ctrlKey`,
        Meta: `metaKey`,
        Shift: `shiftKey`,
      };
    function tr(e) {
      var t = this.nativeEvent;
      return t.getModifierState
        ? t.getModifierState(e)
        : (e = er[e])
        ? !!t[e]
        : !1;
    }
    function nr() {
      return tr;
    }
    var rr = Ln(
        E({}, Bn, {
          key: function (e) {
            if (e.key) {
              var t = Qn[e.key] || e.key;
              if (t !== `Unidentified`) return t;
            }
            return e.type === `keypress`
              ? ((e = Pn(e)), e === 13 ? `Enter` : String.fromCharCode(e))
              : e.type === `keydown` || e.type === `keyup`
              ? $n[e.keyCode] || `Unidentified`
              : ``;
          },
          code: 0,
          location: 0,
          ctrlKey: 0,
          shiftKey: 0,
          altKey: 0,
          metaKey: 0,
          repeat: 0,
          locale: 0,
          getModifierState: nr,
          charCode: function (e) {
            return e.type === `keypress` ? Pn(e) : 0;
          },
          keyCode: function (e) {
            return e.type === `keydown` || e.type === `keyup` ? e.keyCode : 0;
          },
          which: function (e) {
            return e.type === `keypress`
              ? Pn(e)
              : e.type === `keydown` || e.type === `keyup`
              ? e.keyCode
              : 0;
          },
        })
      ),
      ir = Ln(
        E({}, Gn, {
          pointerId: 0,
          width: 0,
          height: 0,
          pressure: 0,
          tangentialPressure: 0,
          tiltX: 0,
          tiltY: 0,
          twist: 0,
          pointerType: 0,
          isPrimary: 0,
        })
      ),
      ar = Ln(E({}, Rn, { submitter: 0 })),
      or = Ln(
        E({}, Bn, {
          touches: 0,
          targetTouches: 0,
          changedTouches: 0,
          altKey: 0,
          metaKey: 0,
          ctrlKey: 0,
          shiftKey: 0,
          getModifierState: nr,
        })
      ),
      sr = Ln(E({}, Rn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 })),
      cr = Ln(
        E({}, Gn, {
          deltaX: function (e) {
            return `deltaX` in e
              ? e.deltaX
              : `wheelDeltaX` in e
              ? -e.wheelDeltaX
              : 0;
          },
          deltaY: function (e) {
            return `deltaY` in e
              ? e.deltaY
              : `wheelDeltaY` in e
              ? -e.wheelDeltaY
              : `wheelDelta` in e
              ? -e.wheelDelta
              : 0;
          },
          deltaZ: 0,
          deltaMode: 0,
        })
      ),
      lr = Ln(E({}, Rn, { newState: 0, oldState: 0, source: 0 })),
      ur = [9, 13, 27, 32],
      dr = Dn && `CompositionEvent` in window,
      fr = null;
    Dn && `documentMode` in document && (fr = document.documentMode);
    var pr = Dn && `TextEvent` in window && !fr,
      mr = Dn && (!dr || (fr && 8 < fr && 11 >= fr)),
      hr = ` `,
      gr = !1;
    function _r(e, t) {
      switch (e) {
        case `keyup`:
          return ur.indexOf(t.keyCode) !== -1;
        case `keydown`:
          return t.keyCode !== 229;
        case `keypress`:
        case `mousedown`:
        case `focusout`:
          return !0;
        default:
          return !1;
      }
    }
    function vr(e) {
      return (
        (e = e.detail), typeof e == `object` && `data` in e ? e.data : null
      );
    }
    var yr = !1;
    function br(e, t) {
      switch (e) {
        case `compositionend`:
          return vr(t);
        case `keypress`:
          return t.which === 32 ? ((gr = !0), hr) : null;
        case `textInput`:
          return (e = t.data), e === hr && gr ? null : e;
        default:
          return null;
      }
    }
    function xr(e, t) {
      if (yr)
        return e === `compositionend` || (!dr && _r(e, t))
          ? ((e = Nn()), (Mn = jn = An = null), (yr = !1), e)
          : null;
      switch (e) {
        case `paste`:
          return null;
        case `keypress`:
          if (
            !(t.ctrlKey || t.altKey || t.metaKey) ||
            (t.ctrlKey && t.altKey)
          ) {
            if (t.char && 1 < t.char.length) return t.char;
            if (t.which) return String.fromCharCode(t.which);
          }
          return null;
        case `compositionend`:
          return mr && t.locale !== `ko` ? null : t.data;
        default:
          return null;
      }
    }
    var Sr = {
      color: !0,
      date: !0,
      datetime: !0,
      "datetime-local": !0,
      email: !0,
      month: !0,
      number: !0,
      password: !0,
      range: !0,
      search: !0,
      tel: !0,
      text: !0,
      time: !0,
      url: !0,
      week: !0,
    };
    function Cr(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return t === `input` ? !!Sr[e.type] : t === `textarea`;
    }
    function wr(e, t, n, r) {
      xn ? (Sn ? Sn.push(r) : (Sn = [r])) : (xn = r),
        (t = Jf(t, `onChange`)),
        0 < t.length &&
          ((n = new zn(`onChange`, `change`, null, n, r)),
          e.push({ event: n, listeners: t }));
    }
    var Tr = null,
      Er = null;
    function Dr(e) {
      Vf(e, 0);
    }
    function Or(e) {
      if (en(Pt(e))) return e;
    }
    function kr(e, t) {
      if (e === `change`) return t;
    }
    var Ar = !1;
    if (Dn) {
      var jr;
      if (Dn) {
        var Mr = `oninput` in document;
        if (!Mr) {
          var Nr = document.createElement(`div`);
          Nr.setAttribute(`oninput`, `return;`),
            (Mr = typeof Nr.oninput == `function`);
        }
        jr = Mr;
      } else jr = !1;
      Ar = jr && (!document.documentMode || 9 < document.documentMode);
    }
    function Pr() {
      Tr && (Tr.detachEvent(`onpropertychange`, Fr), (Er = Tr = null));
    }
    function Fr(e) {
      if (e.propertyName === `value` && Or(Er)) {
        var t = [];
        wr(t, Er, e, bn(e)), Tn(Dr, t);
      }
    }
    function Ir(e, t, n) {
      e === `focusin`
        ? (Pr(), (Tr = t), (Er = n), Tr.attachEvent(`onpropertychange`, Fr))
        : e === `focusout` && Pr();
    }
    function Lr(e) {
      if (e === `selectionchange` || e === `keyup` || e === `keydown`)
        return Or(Er);
    }
    function Rr(e, t) {
      if (e === `click`) return Or(t);
    }
    function zr(e, t) {
      if (e === `input` || e === `change`) return Or(t);
    }
    function Br(e, t) {
      return (e === t && (e !== 0 || 1 / e == 1 / t)) || (e !== e && t !== t);
    }
    var Vr = typeof Object.is == `function` ? Object.is : Br;
    function Hr(e, t) {
      if (Vr(e, t)) return !0;
      if (typeof e != `object` || !e || typeof t != `object` || !t) return !1;
      var n = Object.keys(e),
        r = Object.keys(t);
      if (n.length !== r.length) return !1;
      for (r = 0; r < n.length; r++) {
        var i = n[r];
        if (!Le.call(t, i) || !Vr(e[i], t[i])) return !1;
      }
      return !0;
    }
    function Ur(e) {
      if (((e ||= typeof document < `u` ? document : void 0), e === void 0))
        return null;
      try {
        return e.activeElement || e.body;
      } catch {
        return e.body;
      }
    }
    function Wr(e) {
      for (; e && e.firstChild; ) e = e.firstChild;
      return e;
    }
    function Gr(e, t) {
      var n = Wr(e);
      e = 0;
      for (var r; n; ) {
        if (n.nodeType === 3) {
          if (((r = e + n.textContent.length), e <= t && r >= t))
            return { node: n, offset: t - e };
          e = r;
        }
        a: {
          for (; n; ) {
            if (n.nextSibling) {
              n = n.nextSibling;
              break a;
            }
            n = n.parentNode;
          }
          n = void 0;
        }
        n = Wr(n);
      }
    }
    function Kr(e, t) {
      return e && t
        ? e === t
          ? !0
          : e && e.nodeType === 3
          ? !1
          : t && t.nodeType === 3
          ? Kr(e, t.parentNode)
          : `contains` in e
          ? e.contains(t)
          : e.compareDocumentPosition
          ? !!(e.compareDocumentPosition(t) & 16)
          : !1
        : !1;
    }
    function qr(e) {
      e =
        e != null &&
        e.ownerDocument != null &&
        e.ownerDocument.defaultView != null
          ? e.ownerDocument.defaultView
          : window;
      for (var t = Ur(e.document); t instanceof e.HTMLIFrameElement; ) {
        try {
          var n = typeof t.contentWindow.location.href == `string`;
        } catch {
          n = !1;
        }
        if (n) e = t.contentWindow;
        else break;
        t = Ur(e.document);
      }
      return t;
    }
    function Jr(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return (
        t &&
        ((t === `input` &&
          (e.type === `text` ||
            e.type === `search` ||
            e.type === `tel` ||
            e.type === `url` ||
            e.type === `password`)) ||
          t === `textarea` ||
          e.contentEditable === `true`)
      );
    }
    var Yr = Dn && `documentMode` in document && 11 >= document.documentMode,
      Xr = null,
      Zr = null,
      Qr = null,
      $r = !1;
    function ei(e, t, n) {
      var r =
        n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
      $r ||
        Xr == null ||
        Xr !== Ur(r) ||
        ((r = Xr),
        `selectionStart` in r && Jr(r)
          ? (r = { start: r.selectionStart, end: r.selectionEnd })
          : ((r = (
              (r.ownerDocument && r.ownerDocument.defaultView) ||
              window
            ).getSelection()),
            (r = {
              anchorNode: r.anchorNode,
              anchorOffset: r.anchorOffset,
              focusNode: r.focusNode,
              focusOffset: r.focusOffset,
            })),
        (Qr && Hr(Qr, r)) ||
          ((Qr = r),
          (r = Jf(Zr, `onSelect`)),
          0 < r.length &&
            ((t = new zn(`onSelect`, `select`, null, t, n)),
            e.push({ event: t, listeners: r }),
            (t.target = Xr))));
    }
    function ti(e, t) {
      var n = {};
      return (
        (n[e.toLowerCase()] = t.toLowerCase()),
        (n[`Webkit` + e] = `webkit` + t),
        (n[`Moz` + e] = `moz` + t),
        n
      );
    }
    var ni = {
        animationend: ti(`Animation`, `AnimationEnd`),
        animationiteration: ti(`Animation`, `AnimationIteration`),
        animationstart: ti(`Animation`, `AnimationStart`),
        transitionrun: ti(`Transition`, `TransitionRun`),
        transitionstart: ti(`Transition`, `TransitionStart`),
        transitioncancel: ti(`Transition`, `TransitionCancel`),
        transitionend: ti(`Transition`, `TransitionEnd`),
      },
      ri = {},
      ii = {};
    Dn &&
      ((ii = document.createElement(`div`).style),
      `AnimationEvent` in window ||
        (delete ni.animationend.animation,
        delete ni.animationiteration.animation,
        delete ni.animationstart.animation),
      `TransitionEvent` in window || delete ni.transitionend.transition);
    function ai(e) {
      if (ri[e]) return ri[e];
      if (!ni[e]) return e;
      var t = ni[e],
        n;
      for (n in t) if (t.hasOwnProperty(n) && n in ii) return (ri[e] = t[n]);
      return e;
    }
    var oi = ai(`animationend`),
      si = ai(`animationiteration`),
      ci = ai(`animationstart`),
      li = ai(`transitionrun`),
      ui = ai(`transitionstart`),
      di = ai(`transitioncancel`),
      fi = ai(`transitionend`),
      pi = new Map(),
      mi =
        `abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(
          ` `
        );
    mi.push(`scrollEnd`);
    function hi(e, t) {
      pi.set(e, t), Bt(t, [e]);
    }
    var gi = 0;
    function _i(e, t) {
      if (e.name != null && e.name !== `auto`) return e.name;
      if (t.autoName !== null) return t.autoName;
      e = bd.identifierPrefix;
      var n = gi++;
      return (e = `_` + e + `t_` + n.toString(32) + `_`), (t.autoName = e);
    }
    function vi(e) {
      if (e == null || typeof e == `string`) return e;
      var t = null,
        n = Od;
      if (n !== null)
        for (var r = 0; r < n.length; r++) {
          var i = e[n[r]];
          if (i != null) {
            if (i === `none`) return `none`;
            t = t == null ? i : t + (` ` + i);
          }
        }
      return t ?? e.default;
    }
    function yi(e, t) {
      return (
        (e = vi(e)),
        (t = vi(t)),
        t == null ? (e === `auto` ? null : e) : t === `auto` ? null : t
      );
    }
    var bi =
        typeof reportError == `function`
          ? reportError
          : function (e) {
              if (
                typeof window == `object` &&
                typeof window.ErrorEvent == `function`
              ) {
                var t = new window.ErrorEvent(`error`, {
                  bubbles: !0,
                  cancelable: !0,
                  message:
                    typeof e == `object` && e && typeof e.message == `string`
                      ? String(e.message)
                      : String(e),
                  error: e,
                });
                if (!window.dispatchEvent(t)) return;
              } else if (
                typeof process == `object` &&
                typeof process.emit == `function`
              ) {
                process.emit(`uncaughtException`, e);
                return;
              }
              console.error(e);
            },
      xi = [],
      Si = 0,
      Ci = 0;
    function wi() {
      for (var e = Si, t = (Ci = Si = 0); t < e; ) {
        var n = xi[t];
        xi[t++] = null;
        var r = xi[t];
        xi[t++] = null;
        var i = xi[t];
        xi[t++] = null;
        var a = xi[t];
        if (((xi[t++] = null), r !== null && i !== null)) {
          var o = r.pending;
          o === null ? (i.next = i) : ((i.next = o.next), (o.next = i)),
            (r.pending = i);
        }
        a !== 0 && Oi(n, i, a);
      }
    }
    function Ti(e, t, n, r) {
      (xi[Si++] = e),
        (xi[Si++] = t),
        (xi[Si++] = n),
        (xi[Si++] = r),
        (Ci |= r),
        (e.lanes |= r),
        (e = e.alternate),
        e !== null && (e.lanes |= r);
    }
    function Ei(e, t, n, r) {
      return Ti(e, t, n, r), ki(e);
    }
    function Di(e, t) {
      return Ti(e, null, null, t), ki(e);
    }
    function Oi(e, t, n) {
      e.lanes |= n;
      var r = e.alternate;
      r !== null && (r.lanes |= n);
      for (var i = !1, a = e.return; a !== null; )
        (a.childLanes |= n),
          (r = a.alternate),
          r !== null && (r.childLanes |= n),
          a.tag === 22 &&
            ((e = a.stateNode), e === null || e._visibility & 1 || (i = !0)),
          (e = a),
          (a = a.return);
      return e.tag === 3
        ? ((a = e.stateNode),
          i &&
            t !== null &&
            ((i = 31 - $e(n)),
            (e = a.hiddenUpdates),
            (r = e[i]),
            r === null ? (e[i] = [t]) : r.push(t),
            (t.lane = n | 536870912)),
          a)
        : null;
    }
    function ki(e) {
      if (50 < kd) throw ((kd = 0), (Ad = null), Error(s(185)));
      for (var t = e.return; t !== null; ) (e = t), (t = e.return);
      return e.tag === 3 ? e.stateNode : null;
    }
    var Ai = {};
    function ji(e, t, n, r) {
      (this.tag = e),
        (this.key = n),
        (this.sibling =
          this.child =
          this.return =
          this.stateNode =
          this.type =
          this.elementType =
            null),
        (this.index = 0),
        (this.refCleanup = this.ref = null),
        (this.pendingProps = t),
        (this.dependencies =
          this.memoizedState =
          this.updateQueue =
          this.memoizedProps =
            null),
        (this.mode = r),
        (this.subtreeFlags = this.flags = 0),
        (this.deletions = null),
        (this.childLanes = this.lanes = 0),
        (this.alternate = null);
    }
    function Mi(e, t, n, r) {
      return new ji(e, t, n, r);
    }
    function Ni(e) {
      return (e = e.prototype), !(!e || !e.isReactComponent);
    }
    function Pi(e, t) {
      var n = e.alternate;
      return (
        n === null
          ? ((n = Mi(e.tag, t, e.key, e.mode)),
            (n.elementType = e.elementType),
            (n.type = e.type),
            (n.stateNode = e.stateNode),
            (n.alternate = e),
            (e.alternate = n))
          : ((n.pendingProps = t),
            (n.type = e.type),
            (n.flags = 0),
            (n.subtreeFlags = 0),
            (n.deletions = null)),
        (n.flags = e.flags & 1206910976),
        (n.childLanes = e.childLanes),
        (n.lanes = e.lanes),
        (n.child = e.child),
        (n.memoizedProps = e.memoizedProps),
        (n.memoizedState = e.memoizedState),
        (n.updateQueue = e.updateQueue),
        (t = e.dependencies),
        (n.dependencies =
          t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
        (n.sibling = e.sibling),
        (n.index = e.index),
        (n.ref = e.ref),
        (n.refCleanup = e.refCleanup),
        n
      );
    }
    function Fi(e, t) {
      e.flags &= 1206910978;
      var n = e.alternate;
      return (
        n === null
          ? ((e.childLanes = 0),
            (e.lanes = t),
            (e.child = null),
            (e.subtreeFlags = 0),
            (e.memoizedProps = null),
            (e.memoizedState = null),
            (e.updateQueue = null),
            (e.dependencies = null),
            (e.stateNode = null))
          : ((e.childLanes = n.childLanes),
            (e.lanes = n.lanes),
            (e.child = n.child),
            (e.subtreeFlags = 0),
            (e.deletions = null),
            (e.memoizedProps = n.memoizedProps),
            (e.memoizedState = n.memoizedState),
            (e.updateQueue = n.updateQueue),
            (e.type = n.type),
            (t = n.dependencies),
            (e.dependencies =
              t === null
                ? null
                : { lanes: t.lanes, firstContext: t.firstContext })),
        e
      );
    }
    function Ii(e, t, n, r, i, a) {
      var o = 0;
      if (((r = e), typeof r == `function`)) Ni(r) && (o = 1);
      else if (typeof r == `string`)
        o = qm(e, n, Ce.current)
          ? 26
          : e === `html` || e === `head` || e === `body`
          ? 27
          : 5;
      else
        a: switch (r) {
          case le:
            return (
              (e = Mi(31, n, t, i)), (e.elementType = le), (e.lanes = a), e
            );
          case k:
            return Li(n.children, i, a, t);
          case ne:
            (o = 8), (i |= 24);
            break;
          case re:
            return (
              (e = Mi(12, n, t, i | 2)), (e.elementType = re), (e.lanes = a), e
            );
          case ae:
            return (
              (e = Mi(13, n, t, i)), (e.elementType = ae), (e.lanes = a), e
            );
          case oe:
            return (
              (e = Mi(19, n, t, i)), (e.elementType = oe), (e.lanes = a), e
            );
          case ue:
          case fe:
            return (
              (e = i | 32),
              (e = Mi(30, n, t, e)),
              (e.elementType = fe),
              (e.lanes = a),
              (e.stateNode = {
                autoName: null,
                paired: null,
                clones: null,
                ref: null,
              }),
              e
            );
          default:
            if (typeof r == `object` && r)
              switch (r.$$typeof) {
                case A:
                  o = 10;
                  break a;
                case ie:
                  o = 9;
                  break a;
                case j:
                  o = 11;
                  break a;
                case se:
                  o = 14;
                  break a;
                case ce:
                  (o = 16), (r = null);
                  break a;
              }
            (o = 29),
              (n = Error(s(130, e === null ? `null` : typeof e, ``))),
              (r = null);
        }
      return (
        (t = Mi(o, n, t, i)),
        (t.elementType = e),
        (t.type = r),
        (t.lanes = a),
        t
      );
    }
    function Li(e, t, n, r) {
      return (e = Mi(7, e, r, t)), (e.lanes = n), e;
    }
    function Ri(e, t, n) {
      return (e = Mi(6, e, null, t)), (e.lanes = n), e;
    }
    function zi(e) {
      var t = Mi(18, null, null, 0);
      return (t.stateNode = e), t;
    }
    function Bi(e, t, n) {
      return (
        (t = Mi(4, e.children === null ? [] : e.children, e.key, t)),
        (t.lanes = n),
        (t.stateNode = {
          containerInfo: e.containerInfo,
          pendingChildren: null,
          implementation: e.implementation,
        }),
        t
      );
    }
    var Vi = new WeakMap();
    function Hi(e, t) {
      if (typeof e == `object` && e) {
        var n = Vi.get(e);
        return n === void 0
          ? ((t = { value: e, source: t, stack: Ie(t) }), Vi.set(e, t), t)
          : n;
      }
      return { value: e, source: t, stack: Ie(t) };
    }
    var Ui = [],
      Wi = 0,
      Gi = null,
      Ki = 0,
      qi = [],
      Ji = 0,
      Yi = null,
      Xi = 1,
      Zi = ``;
    function Qi(e, t) {
      (Ui[Wi++] = Ki), (Ui[Wi++] = Gi), (Gi = e), (Ki = t);
    }
    function $i(e, t, n) {
      (qi[Ji++] = Xi), (qi[Ji++] = Zi), (qi[Ji++] = Yi), (Yi = e);
      var r = Xi;
      e = Zi;
      var i = 32 - $e(r) - 1;
      (r &= ~(1 << i)), (n += 1);
      var a = 32 - $e(t) + i;
      if (30 < a) {
        var o = i - (i % 5);
        (a = (r & ((1 << o) - 1)).toString(32)),
          (r >>= o),
          (i -= o),
          (Xi = (1 << (32 - $e(t) + i)) | (n << i) | r),
          (Zi = a + e);
      } else (Xi = (1 << a) | (n << i) | r), (Zi = e);
    }
    function ea(e) {
      e.return !== null && (Qi(e, 1), $i(e, 1, 0));
    }
    function ta(e) {
      for (; e === Gi; )
        (Gi = Ui[--Wi]), (Ui[Wi] = null), (Ki = Ui[--Wi]), (Ui[Wi] = null);
      for (; e === Yi; )
        (Yi = qi[--Ji]),
          (qi[Ji] = null),
          (Zi = qi[--Ji]),
          (qi[Ji] = null),
          (Xi = qi[--Ji]),
          (qi[Ji] = null);
    }
    function na(e, t) {
      (qi[Ji++] = Xi),
        (qi[Ji++] = Zi),
        (qi[Ji++] = Yi),
        (Xi = t.id),
        (Zi = t.overflow),
        (Yi = e);
    }
    var ra = null,
      B = null,
      V = !1,
      ia = null,
      aa = !1,
      oa = Error(s(519));
    function sa(e) {
      throw (
        (pa(
          Hi(
            Error(
              s(
                418,
                1 < arguments.length && arguments[1] !== void 0 && arguments[1]
                  ? `text`
                  : `HTML`,
                ``
              )
            ),
            e
          )
        ),
        oa)
      );
    }
    function ca(e) {
      var t = e.stateNode,
        n = e.type,
        r = e.memoizedProps;
      switch (((t[Ct] = e), (t[R] = r), n)) {
        case `dialog`:
          Q(`cancel`, t), Q(`close`, t);
          break;
        case `iframe`:
        case `object`:
        case `embed`:
          Q(`load`, t);
          break;
        case `video`:
        case `audio`:
          for (n = 0; n < zf.length; n++) Q(zf[n], t);
          break;
        case `source`:
          Q(`error`, t);
          break;
        case `img`:
        case `image`:
        case `link`:
          Q(`error`, t), Q(`load`, t);
          break;
        case `details`:
          Q(`toggle`, t);
          break;
        case `input`:
          Q(`invalid`, t),
            an(
              t,
              r.value,
              r.defaultValue,
              r.checked,
              r.defaultChecked,
              r.type,
              r.name,
              !0
            );
          break;
        case `select`:
          Q(`invalid`, t);
          break;
        case `textarea`:
          Q(`invalid`, t), ln(t, r.value, r.defaultValue, r.children);
      }
      (n = r.children),
        (typeof n != `string` &&
          typeof n != `number` &&
          typeof n != `bigint`) ||
        t.textContent === `` + n ||
        !0 === r.suppressHydrationWarning ||
        ep(t.textContent, n)
          ? (r.popover != null && (Q(`beforetoggle`, t), Q(`toggle`, t)),
            r.onScroll != null && Q(`scroll`, t),
            r.onScrollEnd != null && Q(`scrollend`, t),
            r.onClick != null && (t.onclick = vn),
            (t = !0))
          : (t = !1),
        t || sa(e, !0);
    }
    function la(e) {
      for (ra = e.return; ra; )
        switch (ra.tag) {
          case 5:
          case 31:
          case 13:
            aa = !1;
            return;
          case 27:
          case 3:
            aa = !0;
            return;
          default:
            ra = ra.return;
        }
    }
    function ua(e) {
      if (e !== ra) return !1;
      if (!V) return la(e), (V = !0), !1;
      var t = e.tag,
        n;
      if (
        ((n = t !== 3 && t !== 27) &&
          ((n = t === 5) &&
            ((n = e.type),
            (n =
              n === `form` || n === `button` || pp(e.type, e.memoizedProps))),
          (n = !n)),
        n && B && sa(e),
        la(e),
        t === 13)
      ) {
        if (((e = e.memoizedState), (e = e === null ? null : e.dehydrated), !e))
          throw Error(s(317));
        B = dm(e);
      } else if (t === 31) {
        if (((e = e.memoizedState), (e = e === null ? null : e.dehydrated), !e))
          throw Error(s(317));
        B = dm(e);
      } else
        t === 27
          ? ((t = B), Sp(e.type) ? ((e = um), (um = null), (B = e)) : (B = t))
          : (B = ra ? lm(e.stateNode.nextSibling) : null);
      return !0;
    }
    function da() {
      (B = ra = null), (V = !1);
    }
    function fa() {
      var e = ia;
      return (
        e !== null &&
          (fd === null ? (fd = e) : fd.push.apply(fd, e), (ia = null)),
        e
      );
    }
    function pa(e) {
      ia === null ? (ia = [e]) : ia.push(e);
    }
    var ma = xe(null),
      ha = null,
      ga = null;
    function _a(e, t, n) {
      F(ma, t._currentValue), (t._currentValue = n);
    }
    function va(e) {
      (e._currentValue = ma.current), Se(ma);
    }
    function ya(e, t, n) {
      for (; e !== null; ) {
        var r = e.alternate;
        if (
          ((e.childLanes & t) === t
            ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t)
            : ((e.childLanes |= t), r !== null && (r.childLanes |= t)),
          e === n)
        )
          break;
        e = e.return;
      }
    }
    function ba(e, t, n, r) {
      var i = e.child;
      for (i !== null && (i.return = e); i !== null; ) {
        var a = i.dependencies;
        if (a !== null) {
          var o = i.child;
          a = a.firstContext;
          a: for (; a !== null; ) {
            var c = a;
            a = i;
            for (var l = 0; l < t.length; l++)
              if (c.context === t[l]) {
                (a.lanes |= n),
                  (c = a.alternate),
                  c !== null && (c.lanes |= n),
                  ya(a.return, n, e),
                  r || (o = null);
                break a;
              }
            a = c.next;
          }
        } else if (i.tag === 18) {
          if (((o = i.return), o === null)) throw Error(s(341));
          (o.lanes |= n),
            (a = o.alternate),
            a !== null && (a.lanes |= n),
            ya(o, n, e),
            (o = null);
        } else
          i.tag === 13 &&
          i.memoizedState !== null &&
          i.memoizedState.dehydrated === null
            ? ((i.lanes |= n),
              (o = i.alternate),
              o !== null && (o.lanes |= n),
              ya(i.return, n, e),
              (o = i.child),
              (o = o === null ? null : o.sibling))
            : (o = i.child);
        if (o !== null) o.return = i;
        else
          for (o = i; o !== null; ) {
            if (o === e) {
              o = null;
              break;
            }
            if (((i = o.sibling), i !== null)) {
              (i.return = o.return), (o = i);
              break;
            }
            o = o.return;
          }
        i = o;
      }
    }
    function xa(e, t, n, r) {
      e = null;
      for (var i = t, a = !1; i !== null; ) {
        if (!a) {
          if (i.flags & 524288) a = !0;
          else if (i.flags & 262144) break;
        }
        if (i.tag === 10) {
          var o = i.alternate;
          if (o === null) throw Error(s(387));
          if (((o = o.memoizedProps), o !== null)) {
            var c = i.type;
            Vr(i.pendingProps.value, o.value) ||
              (e === null ? (e = [c]) : e.push(c));
          }
        } else if (i === Ee.current) {
          if (((o = i.alternate), o === null)) throw Error(s(387));
          o.memoizedState.memoizedState !== i.memoizedState.memoizedState &&
            (e === null ? (e = [sh]) : e.push(sh));
        }
        i = i.return;
      }
      return e !== null && ba(t, e, n, r), (t.flags |= 262144), e !== null;
    }
    function Sa(e) {
      for (e = e.firstContext; e !== null; ) {
        if (!Vr(e.context._currentValue, e.memoizedValue)) return !0;
        e = e.next;
      }
      return !1;
    }
    function Ca(e) {
      (ha = e),
        (ga = null),
        (e = e.dependencies),
        e !== null && (e.firstContext = null);
    }
    function wa(e) {
      return Ea(ha, e);
    }
    function Ta(e, t) {
      return ha === null && Ca(e), Ea(e, t);
    }
    function Ea(e, t) {
      var n = t._currentValue;
      if (((t = { context: t, memoizedValue: n, next: null }), ga === null)) {
        if (e === null) throw Error(s(308));
        (ga = t),
          (e.dependencies = { lanes: 0, firstContext: t }),
          (e.flags |= 524288);
      } else ga = ga.next = t;
      return n;
    }
    var Da =
        typeof AbortController < `u`
          ? AbortController
          : function () {
              var e = [],
                t = (this.signal = {
                  aborted: !1,
                  addEventListener: function (t, n) {
                    e.push(n);
                  },
                });
              this.abort = function () {
                (t.aborted = !0),
                  e.forEach(function (e) {
                    return e();
                  });
              };
            },
      Oa = t.unstable_scheduleCallback,
      ka = t.unstable_NormalPriority,
      Aa = {
        $$typeof: A,
        Consumer: null,
        Provider: null,
        _currentValue: null,
        _currentValue2: null,
        _threadCount: 0,
      };
    function ja() {
      return { controller: new Da(), data: new Map(), refCount: 0 };
    }
    function Ma(e) {
      e.refCount--,
        e.refCount === 0 &&
          Oa(ka, function () {
            e.controller.abort();
          });
    }
    function Na(e, t) {
      if (e.pendingLanes & 4194048) {
        var n = e.transitionTypes;
        for (
          n === null && (n = e.transitionTypes = []), e = 0;
          e < t.length;
          e++
        ) {
          var r = t[e];
          n.indexOf(r) === -1 && n.push(r);
        }
      }
    }
    var Pa = null;
    function Fa(e) {
      var t = e.transitionTypes;
      return (e.transitionTypes = null), t;
    }
    var Ia = null,
      La = 0,
      Ra = 0,
      za = null;
    function Ba(e, t) {
      if (Ia === null) {
        var n = (Ia = []);
        (La = 0),
          (Ra = Pf()),
          (za = {
            status: `pending`,
            value: void 0,
            then: function (e) {
              n.push(e);
            },
          });
      }
      return La++, t.then(Va, Va), t;
    }
    function Va() {
      if (--La === 0 && ((Pa = null), Ia !== null)) {
        za !== null && (za.status = `fulfilled`);
        var e = Ia;
        (Ia = null), (Ra = 0), (za = null);
        for (var t = 0; t < e.length; t++) (0, e[t])();
      }
    }
    function Ha(e, t) {
      var n = [],
        r = {
          status: `pending`,
          value: null,
          reason: null,
          then: function (e) {
            n.push(e);
          },
        };
      return (
        e.then(
          function () {
            (r.status = `fulfilled`), (r.value = t);
            for (var e = 0; e < n.length; e++) (0, n[e])(t);
          },
          function (e) {
            for (r.status = `rejected`, r.reason = e, e = 0; e < n.length; e++)
              (0, n[e])(void 0);
          }
        ),
        r
      );
    }
    var Ua = N.S;
    N.S = function (e, t) {
      if (
        ((hd = Ve()),
        typeof t == `object` && t && typeof t.then == `function` && Ba(e, t),
        Pa !== null)
      )
        for (var n = bf; n !== null; ) Na(n, Pa), (n = n.next);
      if (((n = e.types), n !== null)) {
        for (var r = bf; r !== null; ) Na(r, n), (r = r.next);
        if (Ra !== 0) {
          (r = Pa), r === null && (r = Pa = []);
          for (var i = 0; i < n.length; i++) {
            var a = n[i];
            r.indexOf(a) === -1 && r.push(a);
          }
        }
      }
      Ua !== null && Ua(e, t);
    };
    var Wa = xe(null);
    function Ga() {
      var e = Wa.current;
      return e === null ? q.pooledCache : e;
    }
    function Ka(e, t) {
      t === null ? F(Wa, Wa.current) : F(Wa, t.pool);
    }
    function qa() {
      var e = Ga();
      return e === null ? null : { parent: Aa._currentValue, pool: e };
    }
    var Ja = Error(s(460)),
      Ya = Error(s(474)),
      Xa = Error(s(542)),
      Za = { then: function () {} };
    function Qa(e) {
      return (e = e.status), e === `fulfilled` || e === `rejected`;
    }
    function $a(e, t, n) {
      switch (
        ((n = e[n]),
        n === void 0 ? e.push(t) : n !== t && (t.then(vn, vn), (t = n)),
        t.status)
      ) {
        case `fulfilled`:
          return t.value;
        case `rejected`:
          throw (
            ((e = t.reason),
            ro(e),
            e === void 0 && !(`reason` in t) ? Error(s(600)) : e)
          );
        default:
          if (typeof t.status == `string`) t.then(vn, vn);
          else {
            if (((e = q), e !== null && 100 < e.shellSuspendCounter))
              throw Error(s(482));
            (e = t),
              (e.status = `pending`),
              e.then(
                function (e) {
                  if (t.status === `pending`) {
                    var n = t;
                    (n.status = `fulfilled`), (n.value = e);
                  }
                },
                function (e) {
                  if (t.status === `pending`) {
                    var n = t;
                    (n.status = `rejected`), (n.reason = e);
                  }
                }
              );
          }
          switch (t.status) {
            case `fulfilled`:
              return t.value;
            case `rejected`:
              throw ((e = t.reason), ro(e), e);
          }
          throw ((to = t), Ja);
      }
    }
    function eo(e) {
      try {
        var t = e._init;
        return t(e._payload);
      } catch (e) {
        throw typeof e == `object` && e && typeof e.then == `function`
          ? ((to = e), Ja)
          : e;
      }
    }
    var to = null;
    function no() {
      if (to === null) throw Error(s(459));
      var e = to;
      return (to = null), e;
    }
    function ro(e) {
      if (e === Ja || e === Xa) throw Error(s(483));
    }
    var io = null,
      ao = 0;
    function oo(e) {
      var t = ao;
      return (ao += 1), io === null && (io = []), $a(io, e, t);
    }
    function so(e, t) {
      (t = t.props.ref), (e.ref = t === void 0 ? null : t);
    }
    function co(e, t) {
      throw t.$$typeof === te
        ? Error(s(525))
        : ((e = Object.prototype.toString.call(t)),
          Error(
            s(
              31,
              e === `[object Object]`
                ? `object with keys {` + Object.keys(t).join(`, `) + `}`
                : e
            )
          ));
    }
    function lo(e) {
      function t(t, n) {
        if (e) {
          var r = t.deletions;
          r === null ? ((t.deletions = [n]), (t.flags |= 16)) : r.push(n);
        }
      }
      function n(n, r) {
        if (!e) return null;
        for (; r !== null; ) t(n, r), (r = r.sibling);
        return null;
      }
      function r(e) {
        for (var t = new Map(); e !== null; )
          e.key === null ? t.set(e.index, e) : t.set(e.key, e), (e = e.sibling);
        return t;
      }
      function i(e, t) {
        return (e = Pi(e, t)), (e.index = 0), (e.sibling = null), e;
      }
      function a(t, n, r) {
        return (
          (t.index = r),
          e
            ? ((r = t.alternate),
              r === null
                ? ((t.flags |= 134217730), n)
                : ((r = r.index), r < n ? ((t.flags |= 2), n) : r))
            : ((t.flags |= 1048576), n)
        );
      }
      function o(t) {
        return e && t.alternate === null && (t.flags |= 134217730), t;
      }
      function c(e, t, n, r) {
        return t === null || t.tag !== 6
          ? ((t = Ri(n, e.mode, r)), (t.return = e), t)
          : ((t = i(t, n)), (t.return = e), t);
      }
      function l(e, t, n, r) {
        var a = n.type;
        return a === k
          ? ((e = d(e, t, n.props.children, r, n.key)), so(e, n), e)
          : t !== null &&
            (t.elementType === a ||
              (typeof a == `object` &&
                a &&
                a.$$typeof === ce &&
                eo(a) === t.type))
          ? ((t = i(t, n.props)), so(t, n), (t.return = e), t)
          : ((t = Ii(n.type, n.key, n.props, null, e.mode, r)),
            so(t, n),
            (t.return = e),
            t);
      }
      function u(e, t, n, r) {
        return t === null ||
          t.tag !== 4 ||
          t.stateNode.containerInfo !== n.containerInfo ||
          t.stateNode.implementation !== n.implementation
          ? ((t = Bi(n, e.mode, r)), (t.return = e), t)
          : ((t = i(t, n.children || [])), (t.return = e), t);
      }
      function d(e, t, n, r, a) {
        return t === null || t.tag !== 7
          ? ((t = Li(n, e.mode, r, a)), (t.return = e), t)
          : ((t = i(t, n)), (t.return = e), t);
      }
      function f(e, t, n) {
        if (
          (typeof t == `string` && t !== ``) ||
          typeof t == `number` ||
          typeof t == `bigint`
        )
          return (t = Ri(`` + t, e.mode, n)), (t.return = e), t;
        if (typeof t == `object` && t) {
          switch (t.$$typeof) {
            case D:
              return (
                (n = Ii(t.type, t.key, t.props, null, e.mode, n)),
                so(n, t),
                (n.return = e),
                n
              );
            case O:
              return (t = Bi(t, e.mode, n)), (t.return = e), t;
            case ce:
              return (t = eo(t)), f(e, t, n);
          }
          if (_e(t) || M(t))
            return (t = Li(t, e.mode, n, null)), (t.return = e), t;
          if (typeof t.then == `function`) return f(e, oo(t), n);
          if (t.$$typeof === A) return f(e, Ta(e, t), n);
          co(e, t);
        }
        return null;
      }
      function p(e, t, n, r) {
        var i = t === null ? null : t.key;
        if (
          (typeof n == `string` && n !== ``) ||
          typeof n == `number` ||
          typeof n == `bigint`
        )
          return i === null ? c(e, t, `` + n, r) : null;
        if (typeof n == `object` && n) {
          switch (n.$$typeof) {
            case D:
              return n.key === i ? l(e, t, n, r) : null;
            case O:
              return n.key === i ? u(e, t, n, r) : null;
            case ce:
              return (n = eo(n)), p(e, t, n, r);
          }
          if (_e(n) || M(n)) return i === null ? d(e, t, n, r, null) : null;
          if (typeof n.then == `function`) return p(e, t, oo(n), r);
          if (n.$$typeof === A) return p(e, t, Ta(e, n), r);
          co(e, n);
        }
        return null;
      }
      function m(e, t, n, r, i) {
        if (
          (typeof r == `string` && r !== ``) ||
          typeof r == `number` ||
          typeof r == `bigint`
        )
          return (e = e.get(n) || null), c(t, e, `` + r, i);
        if (typeof r == `object` && r) {
          switch (r.$$typeof) {
            case D:
              return (
                (e = e.get(r.key === null ? n : r.key) || null), l(t, e, r, i)
              );
            case O:
              return (
                (e = e.get(r.key === null ? n : r.key) || null), u(t, e, r, i)
              );
            case ce:
              return (r = eo(r)), m(e, t, n, r, i);
          }
          if (_e(r) || M(r)) return (e = e.get(n) || null), d(t, e, r, i, null);
          if (typeof r.then == `function`) return m(e, t, n, oo(r), i);
          if (r.$$typeof === A) return m(e, t, n, Ta(t, r), i);
          co(t, r);
        }
        return null;
      }
      function h(i, o, s, c) {
        for (
          var l = null, u = null, d = o, h = (o = 0), g = null;
          d !== null && h < s.length;
          h++
        ) {
          d.index > h ? ((g = d), (d = null)) : (g = d.sibling);
          var _ = p(i, d, s[h], c);
          if (_ === null) {
            d === null && (d = g);
            break;
          }
          e && d && _.alternate === null && t(i, d),
            (o = a(_, o, h)),
            u === null ? (l = _) : (u.sibling = _),
            (u = _),
            (d = g);
        }
        if (h === s.length) return n(i, d), V && Qi(i, h), l;
        if (d === null) {
          for (; h < s.length; h++)
            (d = f(i, s[h], c)),
              d !== null &&
                ((o = a(d, o, h)),
                u === null ? (l = d) : (u.sibling = d),
                (u = d));
          return V && Qi(i, h), l;
        }
        for (d = r(d); h < s.length; h++)
          (g = m(d, i, h, s[h], c)),
            g !== null &&
              (e &&
                ((_ = g.alternate),
                _ !== null && d.delete(_.key === null ? h : _.key)),
              (o = a(g, o, h)),
              u === null ? (l = g) : (u.sibling = g),
              (u = g));
        return (
          e &&
            d.forEach(function (e) {
              return t(i, e);
            }),
          V && Qi(i, h),
          l
        );
      }
      function g(i, o, c, l) {
        if (c == null) throw Error(s(151));
        for (
          var u = null, d = null, h = o, g = (o = 0), _ = null, v = c.next();
          h !== null && !v.done;
          g++, v = c.next()
        ) {
          h.index > g ? ((_ = h), (h = null)) : (_ = h.sibling);
          var y = p(i, h, v.value, l);
          if (y === null) {
            h === null && (h = _);
            break;
          }
          e && h && y.alternate === null && t(i, h),
            (o = a(y, o, g)),
            d === null ? (u = y) : (d.sibling = y),
            (d = y),
            (h = _);
        }
        if (v.done) return n(i, h), V && Qi(i, g), u;
        if (h === null) {
          for (; !v.done; g++, v = c.next())
            (v = f(i, v.value, l)),
              v !== null &&
                ((o = a(v, o, g)),
                d === null ? (u = v) : (d.sibling = v),
                (d = v));
          return V && Qi(i, g), u;
        }
        for (h = r(h); !v.done; g++, v = c.next())
          (v = m(h, i, g, v.value, l)),
            v !== null &&
              (e &&
                ((_ = v.alternate),
                _ !== null && h.delete(_.key === null ? g : _.key)),
              (o = a(v, o, g)),
              d === null ? (u = v) : (d.sibling = v),
              (d = v));
        return (
          e &&
            h.forEach(function (e) {
              return t(i, e);
            }),
          V && Qi(i, g),
          u
        );
      }
      function _(e, r, a, c) {
        if (
          (typeof a == `object` &&
            a &&
            a.type === k &&
            a.key === null &&
            a.props.ref === void 0 &&
            (a = a.props.children),
          typeof a == `object` && a)
        ) {
          switch (a.$$typeof) {
            case D:
              a: {
                for (var l = a.key; r !== null; ) {
                  if (r.key === l) {
                    if (((l = a.type), l === k)) {
                      if (r.tag === 7) {
                        n(e, r.sibling),
                          (c = i(r, a.props.children)),
                          so(c, a),
                          (c.return = e),
                          (e = c);
                        break a;
                      }
                    } else if (
                      r.elementType === l ||
                      (typeof l == `object` &&
                        l &&
                        l.$$typeof === ce &&
                        eo(l) === r.type)
                    ) {
                      n(e, r.sibling),
                        (c = i(r, a.props)),
                        so(c, a),
                        (c.return = e),
                        (e = c);
                      break a;
                    }
                    n(e, r);
                    break;
                  }
                  t(e, r), (r = r.sibling);
                }
                a.type === k
                  ? ((c = Li(a.props.children, e.mode, c, a.key)),
                    so(c, a),
                    (c.return = e),
                    (e = c))
                  : ((c = Ii(a.type, a.key, a.props, null, e.mode, c)),
                    so(c, a),
                    (c.return = e),
                    (e = c));
              }
              return o(e);
            case O:
              a: {
                for (l = a.key; r !== null; ) {
                  if (r.key === l) {
                    if (
                      r.tag === 4 &&
                      r.stateNode.containerInfo === a.containerInfo &&
                      r.stateNode.implementation === a.implementation
                    ) {
                      n(e, r.sibling),
                        (c = i(r, a.children || [])),
                        (c.return = e),
                        (e = c);
                      break a;
                    }
                    n(e, r);
                    break;
                  }
                  t(e, r), (r = r.sibling);
                }
                (c = Bi(a, e.mode, c)), (c.return = e), (e = c);
              }
              return o(e);
            case ce:
              return (a = eo(a)), _(e, r, a, c);
          }
          if (_e(a)) return h(e, r, a, c);
          if (M(a)) {
            if (((l = M(a)), typeof l != `function`)) throw Error(s(150));
            return (a = l.call(a)), g(e, r, a, c);
          }
          if (typeof a.then == `function`) return _(e, r, oo(a), c);
          if (a.$$typeof === A) return _(e, r, Ta(e, a), c);
          co(e, a);
        }
        return (typeof a == `string` && a !== ``) ||
          typeof a == `number` ||
          typeof a == `bigint`
          ? ((a = `` + a),
            r !== null && r.tag === 6
              ? (n(e, r.sibling), (c = i(r, a)), (c.return = e), (e = c))
              : (n(e, r), (c = Ri(a, e.mode, c)), (c.return = e), (e = c)),
            o(e))
          : n(e, r);
      }
      return function (e, t, n, r) {
        try {
          ao = 0;
          var i = _(e, t, n, r);
          return (io = null), i;
        } catch (t) {
          if (t === Ja || t === Xa) throw t;
          var a = Mi(29, t, null, e.mode);
          return (a.lanes = r), (a.return = e), a;
        }
      };
    }
    var uo = lo(!0),
      fo = lo(!1),
      po = !1;
    function mo(e) {
      e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: { pending: null, lanes: 0, hiddenCallbacks: null },
        callbacks: null,
      };
    }
    function ho(e, t) {
      (e = e.updateQueue),
        t.updateQueue === e &&
          (t.updateQueue = {
            baseState: e.baseState,
            firstBaseUpdate: e.firstBaseUpdate,
            lastBaseUpdate: e.lastBaseUpdate,
            shared: e.shared,
            callbacks: null,
          });
    }
    function go(e) {
      return { lane: e, tag: 0, payload: null, callback: null, next: null };
    }
    function _o(e, t, n) {
      var r = e.updateQueue;
      if (r === null) return null;
      if (((r = r.shared), K & 2)) {
        var i = r.pending;
        return (
          i === null ? (t.next = t) : ((t.next = i.next), (i.next = t)),
          (r.pending = t),
          (t = ki(e)),
          Oi(e, null, n),
          t
        );
      }
      return Ti(e, r, t, n), ki(e);
    }
    function vo(e, t, n) {
      if (((t = t.updateQueue), t !== null && ((t = t.shared), n & 4194048))) {
        var r = t.lanes;
        (r &= e.pendingLanes), (n |= r), (t.lanes = n), gt(e, n);
      }
    }
    function yo(e, t) {
      var n = e.updateQueue,
        r = e.alternate;
      if (r !== null && ((r = r.updateQueue), n === r)) {
        var i = null,
          a = null;
        if (((n = n.firstBaseUpdate), n !== null)) {
          do {
            var o = {
              lane: n.lane,
              tag: n.tag,
              payload: n.payload,
              callback: null,
              next: null,
            };
            a === null ? (i = a = o) : (a = a.next = o), (n = n.next);
          } while (n !== null);
          a === null ? (i = a = t) : (a = a.next = t);
        } else i = a = t;
        (n = {
          baseState: r.baseState,
          firstBaseUpdate: i,
          lastBaseUpdate: a,
          shared: r.shared,
          callbacks: r.callbacks,
        }),
          (e.updateQueue = n);
      } else
        (e = n.lastBaseUpdate),
          e === null ? (n.firstBaseUpdate = t) : (e.next = t),
          (n.lastBaseUpdate = t);
    }
    var bo = !1;
    function xo() {
      if (bo) {
        var e = za;
        if (e !== null) throw e;
      }
    }
    function So(e, t, n, r) {
      bo = !1;
      var i = e.updateQueue;
      po = !1;
      var a = i.firstBaseUpdate,
        o = i.lastBaseUpdate,
        s = i.shared.pending;
      if (s !== null) {
        i.shared.pending = null;
        var c = s,
          l = c.next;
        (c.next = null), o === null ? (a = l) : (o.next = l), (o = c);
        var u = e.alternate;
        u !== null &&
          ((u = u.updateQueue),
          (s = u.lastBaseUpdate),
          s !== o &&
            (s === null ? (u.firstBaseUpdate = l) : (s.next = l),
            (u.lastBaseUpdate = c)));
      }
      if (a !== null) {
        var d = i.baseState;
        (o = 0), (u = l = c = null), (s = a);
        do {
          var f = s.lane & -536870913,
            p = f !== s.lane;
          if (p ? (Y & f) === f : (r & f) === f) {
            f !== 0 && f === Ra && (bo = !0),
              u !== null &&
                (u = u.next =
                  {
                    lane: 0,
                    tag: s.tag,
                    payload: s.payload,
                    callback: null,
                    next: null,
                  });
            a: {
              var m = e,
                h = s;
              f = t;
              var g = n;
              switch (h.tag) {
                case 1:
                  if (((m = h.payload), typeof m == `function`)) {
                    d = m.call(g, d, f);
                    break a;
                  }
                  d = m;
                  break a;
                case 3:
                  m.flags = (m.flags & -65537) | 128;
                case 0:
                  if (
                    ((m = h.payload),
                    (f = typeof m == `function` ? m.call(g, d, f) : m),
                    f == null)
                  )
                    break a;
                  d = E({}, d, f);
                  break a;
                case 2:
                  po = !0;
              }
            }
            (f = s.callback),
              f !== null &&
                ((e.flags |= 64),
                p && (e.flags |= 8192),
                (p = i.callbacks),
                p === null ? (i.callbacks = [f]) : p.push(f));
          } else
            (p = {
              lane: f,
              tag: s.tag,
              payload: s.payload,
              callback: s.callback,
              next: null,
            }),
              u === null ? ((l = u = p), (c = d)) : (u = u.next = p),
              (o |= f);
          if (((s = s.next), s === null)) {
            if (((s = i.shared.pending), s === null)) break;
            (p = s),
              (s = p.next),
              (p.next = null),
              (i.lastBaseUpdate = p),
              (i.shared.pending = null);
          }
        } while (1);
        u === null && (c = d),
          (i.baseState = c),
          (i.firstBaseUpdate = l),
          (i.lastBaseUpdate = u),
          a === null && (i.shared.lanes = 0),
          (od |= o),
          (e.lanes = o),
          (e.memoizedState = d);
      }
    }
    function Co(e, t) {
      if (typeof e != `function`) throw Error(s(191, e));
      e.call(t);
    }
    function wo(e, t) {
      var n = e.callbacks;
      if (n !== null)
        for (e.callbacks = null, e = 0; e < n.length; e++) Co(n[e], t);
    }
    var To = xe(null),
      Eo = xe(0);
    function Do(e, t) {
      (e = id), F(Eo, e), F(To, t), (id = e | t.baseLanes);
    }
    function Oo() {
      F(Eo, id), F(To, To.current);
    }
    function ko() {
      (id = Eo.current), Se(To), Se(Eo);
    }
    var Ao = xe(null),
      jo = null;
    function Mo(e) {
      var t = e.alternate;
      F(Lo, Lo.current & 1),
        F(Ao, e),
        jo === null &&
          (t === null || To.current !== null || t.memoizedState !== null) &&
          (jo = e);
    }
    function No(e) {
      F(Lo, Lo.current), F(Ao, e), jo === null && (jo = e);
    }
    function Po(e) {
      e.tag === 22
        ? (F(Lo, Lo.current), F(Ao, e), jo === null && (jo = e))
        : Fo();
    }
    function Fo() {
      F(Lo, Lo.current), F(Ao, Ao.current);
    }
    function Io(e) {
      Se(Ao), jo === e && (jo = null), Se(Lo);
    }
    var Lo = xe(0);
    function Ro(e, t) {
      F(Ao, Ao.current), F(Lo, t);
    }
    function zo(e) {
      Se(Lo), Se(Ao), jo === e && (jo = null);
    }
    function Bo(e) {
      for (var t = e; t !== null; ) {
        if (t.tag === 13) {
          var n = t.memoizedState;
          if (n !== null && ((n = n.dehydrated), n === null || om(n) || sm(n)))
            return t;
        } else if (
          t.tag === 19 &&
          t.memoizedProps.revealOrder !== `independent`
        ) {
          if (t.flags & 128) return t;
        } else if (t.child !== null) {
          (t.child.return = t), (t = t.child);
          continue;
        }
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return null;
          t = t.return;
        }
        (t.sibling.return = t.return), (t = t.sibling);
      }
      return null;
    }
    var Vo = 0,
      H = null,
      U = null,
      Ho = null,
      Uo = !1,
      Wo = !1,
      Go = !1,
      Ko = 0,
      qo = 0,
      Jo = null,
      Yo = 0;
    function Xo() {
      throw Error(s(321));
    }
    function Zo(e, t) {
      if (t === null) return !1;
      for (var n = 0; n < t.length && n < e.length; n++)
        if (!Vr(e[n], t[n])) return !1;
      return !0;
    }
    function Qo(e, t, n, r, i, a) {
      return (
        (Vo = a),
        (H = t),
        (t.memoizedState = null),
        (t.updateQueue = null),
        (t.lanes = 0),
        (N.H = e === null || e.memoizedState === null ? hc : gc),
        (Go = !1),
        (a = n(r, i)),
        (Go = !1),
        Wo && (a = es(t, n, r, i)),
        $o(e),
        a
      );
    }
    function $o(e) {
      N.H = mc;
      var t = U !== null && U.next !== null;
      if (((Vo = 0), (Ho = U = H = null), (Uo = !1), (qo = 0), (Jo = null), t))
        throw Error(s(300));
      e === null ||
        Nc ||
        ((e = e.dependencies), e !== null && Sa(e) && (Nc = !0));
    }
    function es(e, t, n, r) {
      H = e;
      var i = 0;
      do {
        if ((Wo && (Jo = null), (qo = 0), (Wo = !1), 25 <= i))
          throw Error(s(301));
        if (((i += 1), (Ho = U = null), e.updateQueue != null)) {
          var a = e.updateQueue;
          (a.lastEffect = null),
            (a.events = null),
            (a.stores = null),
            a.memoCache != null && (a.memoCache.index = 0);
        }
        (N.H = _c), (a = t(n, r));
      } while (Wo);
      return a;
    }
    function ts() {
      var e = N.H,
        t = e.useState()[0];
      return (
        (t = typeof t.then == `function` ? cs(t) : t),
        (e = e.useState()[0]),
        (U === null ? null : U.memoizedState) !== e && (H.flags |= 1024),
        t
      );
    }
    function ns() {
      var e = Ko !== 0;
      return (Ko = 0), e;
    }
    function rs(e, t, n) {
      (t.updateQueue = e.updateQueue), (t.flags &= -2053), (e.lanes &= ~n);
    }
    function is(e) {
      if (Uo) {
        for (e = e.memoizedState; e !== null; ) {
          var t = e.queue;
          t !== null && (t.pending = null), (e = e.next);
        }
        Uo = !1;
      }
      (Vo = 0), (Ho = U = H = null), (Wo = !1), (qo = Ko = 0), (Jo = null);
    }
    function as() {
      var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null,
      };
      return Ho === null ? (H.memoizedState = Ho = e) : (Ho = Ho.next = e), Ho;
    }
    function os() {
      if (U === null) {
        var e = H.alternate;
        e = e === null ? null : e.memoizedState;
      } else e = U.next;
      var t = Ho === null ? H.memoizedState : Ho.next;
      if (t !== null) (Ho = t), (U = e);
      else {
        if (e === null)
          throw H.alternate === null ? Error(s(467)) : Error(s(310));
        (U = e),
          (e = {
            memoizedState: U.memoizedState,
            baseState: U.baseState,
            baseQueue: U.baseQueue,
            queue: U.queue,
            next: null,
          }),
          Ho === null ? (H.memoizedState = Ho = e) : (Ho = Ho.next = e);
      }
      return Ho;
    }
    function ss() {
      return { lastEffect: null, events: null, stores: null, memoCache: null };
    }
    function cs(e) {
      var t = qo;
      return (
        (qo += 1),
        Jo === null && (Jo = []),
        (e = $a(Jo, e, t)),
        (t = H),
        (Ho === null ? t.memoizedState : Ho.next) === null &&
          ((t = t.alternate),
          (N.H = t === null || t.memoizedState === null ? hc : gc)),
        e
      );
    }
    function ls(e) {
      if (typeof e == `object` && e) {
        if (typeof e.then == `function`) return cs(e);
        if (e.$$typeof === pe) return;
        if (e.$$typeof === A) return wa(e);
      }
      throw Error(s(438, String(e)));
    }
    function us(e) {
      var t = null,
        n = H.updateQueue;
      if ((n !== null && (t = n.memoCache), t == null)) {
        var r = H.alternate;
        r !== null &&
          ((r = r.updateQueue),
          r !== null &&
            ((r = r.memoCache),
            r != null &&
              (t = {
                data: r.data.map(function (e) {
                  return e.slice();
                }),
                index: 0,
              })));
      }
      if (
        ((t ??= { data: [], index: 0 }),
        n === null && ((n = ss()), (H.updateQueue = n)),
        (n.memoCache = t),
        (n = t.data[t.index]),
        n === void 0)
      )
        for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = de;
      return t.index++, n;
    }
    function ds(e, t) {
      return typeof t == `function` ? t(e) : t;
    }
    function fs(e) {
      return ps(os(), U, e);
    }
    function ps(e, t, n) {
      var r = e.queue;
      if (r === null) throw Error(s(311));
      r.lastRenderedReducer = n;
      var i = e.baseQueue,
        a = r.pending;
      if (a !== null) {
        if (i !== null) {
          var o = i.next;
          (i.next = a.next), (a.next = o);
        }
        (t.baseQueue = i = a), (r.pending = null);
      }
      if (((a = e.baseState), i === null)) e.memoizedState = a;
      else {
        t = i.next;
        var c = (o = null),
          l = null,
          u = t,
          d = !1;
        do {
          var f = u.lane & -536870913;
          if (f === u.lane ? (Vo & f) === f : (Y & f) === f) {
            var p = u.revertLane;
            if (p === 0)
              l !== null &&
                (l = l.next =
                  {
                    lane: 0,
                    revertLane: 0,
                    gesture: null,
                    action: u.action,
                    hasEagerState: u.hasEagerState,
                    eagerState: u.eagerState,
                    next: null,
                  }),
                f === Ra && (d = !0);
            else if ((Vo & p) === p) {
              (u = u.next), p === Ra && (d = !0);
              continue;
            } else
              (f = {
                lane: 0,
                revertLane: u.revertLane,
                gesture: null,
                action: u.action,
                hasEagerState: u.hasEagerState,
                eagerState: u.eagerState,
                next: null,
              }),
                l === null ? ((c = l = f), (o = a)) : (l = l.next = f),
                (H.lanes |= p),
                (od |= p);
            (f = u.action),
              Go && n(a, f),
              (a = u.hasEagerState ? u.eagerState : n(a, f));
          } else
            (p = {
              lane: f,
              revertLane: u.revertLane,
              gesture: u.gesture,
              action: u.action,
              hasEagerState: u.hasEagerState,
              eagerState: u.eagerState,
              next: null,
            }),
              l === null ? ((c = l = p), (o = a)) : (l = l.next = p),
              (H.lanes |= f),
              (od |= f);
          u = u.next;
        } while (u !== null && u !== t);
        if (
          (l === null ? (o = a) : (l.next = c),
          !Vr(a, e.memoizedState) && ((Nc = !0), d && ((n = za), n !== null)))
        )
          throw n;
        (e.memoizedState = a),
          (e.baseState = o),
          (e.baseQueue = l),
          (r.lastRenderedState = a);
      }
      return i === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
    }
    function ms(e) {
      var t = os(),
        n = t.queue;
      if (n === null) throw Error(s(311));
      n.lastRenderedReducer = e;
      var r = n.dispatch,
        i = n.pending,
        a = t.memoizedState;
      if (i !== null) {
        n.pending = null;
        var o = (i = i.next);
        do (a = e(a, o.action)), (o = o.next);
        while (o !== i);
        Vr(a, t.memoizedState) || (Nc = !0),
          (t.memoizedState = a),
          t.baseQueue === null && (t.baseState = a),
          (n.lastRenderedState = a);
      }
      return [a, r];
    }
    function hs(e, t, n) {
      var r = H,
        i = os(),
        a = V;
      if (a) {
        if (n === void 0) throw Error(s(407));
        n = n();
      } else n = t();
      var o = !Vr((U || i).memoizedState, n);
      if (
        (o && ((i.memoizedState = n), (Nc = !0)),
        (i = i.queue),
        Bs(vs.bind(null, r, i, e), [e]),
        (e =
          i.getSnapshot !== t ||
          o ||
          (Ho !== null && !!(Ho.memoizedState.tag & 1))),
        Fs(e ? 9 : 8, { destroy: void 0 }, _s.bind(null, r, i, n, t), null),
        e)
      ) {
        if (((r.flags |= 2048), q === null)) throw Error(s(349));
        a || Vo & 127 || gs(r, t, n);
      }
      return n;
    }
    function gs(e, t, n) {
      (e.flags |= 16384),
        (e = { getSnapshot: t, value: n }),
        (t = H.updateQueue),
        t === null
          ? ((t = ss()), (H.updateQueue = t), (t.stores = [e]))
          : ((n = t.stores), n === null ? (t.stores = [e]) : n.push(e));
    }
    function _s(e, t, n, r) {
      (t.value = n), (t.getSnapshot = r), ys(t) && bs(e);
    }
    function vs(e, t, n) {
      return n(function () {
        ys(t) && bs(e);
      });
    }
    function ys(e) {
      var t = e.getSnapshot;
      e = e.value;
      try {
        var n = t();
        return !Vr(e, n);
      } catch {
        return !0;
      }
    }
    function bs(e) {
      var t = Di(e, 2);
      t !== null && Pd(t, e, 2);
    }
    function xs(e) {
      var t = as();
      if (typeof e == `function`) {
        var n = e;
        if (((e = n()), Go)) {
          Qe(!0);
          try {
            n();
          } finally {
            Qe(!1);
          }
        }
      }
      return (
        (t.memoizedState = t.baseState = e),
        (t.queue = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: ds,
          lastRenderedState: e,
        }),
        t
      );
    }
    function Ss(e, t, n, r) {
      return (e.baseState = n), ps(e, U, typeof r == `function` ? r : ds);
    }
    function Cs(e, t, n, r, i) {
      if (dc(e)) throw Error(s(485));
      if (((e = t.action), e !== null)) {
        var a = {
          payload: i,
          action: e,
          next: null,
          isTransition: !0,
          status: `pending`,
          value: null,
          reason: null,
          listeners: [],
          then: function (e) {
            a.listeners.push(e);
          },
        };
        N.T === null ? (a.isTransition = !1) : n(!0),
          r(a),
          (n = t.pending),
          n === null
            ? ((a.next = t.pending = a), ws(t, a))
            : ((a.next = n.next), (t.pending = n.next = a));
      }
    }
    function ws(e, t) {
      var n = t.action,
        r = t.payload,
        i = e.state;
      if (t.isTransition) {
        var a = N.T,
          o = {};
        (o.types = a === null ? null : a.types), (N.T = o);
        try {
          var s = n(i, r),
            c = N.S;
          c !== null && c(o, s), Ts(e, t, s);
        } catch (n) {
          Ds(e, t, n);
        } finally {
          a !== null && o.types !== null && (a.types = o.types), (N.T = a);
        }
      } else
        try {
          (a = n(i, r)), Ts(e, t, a);
        } catch (n) {
          Ds(e, t, n);
        }
    }
    function Ts(e, t, n) {
      typeof n == `object` && n && typeof n.then == `function`
        ? n.then(
            function (n) {
              Es(e, t, n);
            },
            function (n) {
              return Ds(e, t, n);
            }
          )
        : Es(e, t, n);
    }
    function Es(e, t, n) {
      (t.status = `fulfilled`),
        (t.value = n),
        Os(t),
        (e.state = n),
        (t = e.pending),
        t !== null &&
          ((n = t.next),
          n === t
            ? (e.pending = null)
            : ((n = n.next), (t.next = n), ws(e, n)));
    }
    function Ds(e, t, n) {
      var r = e.pending;
      if (((e.pending = null), r !== null)) {
        r = r.next;
        do (t.status = `rejected`), (t.reason = n), Os(t), (t = t.next);
        while (t !== r);
      }
      e.action = null;
    }
    function Os(e) {
      e = e.listeners;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
    function ks(e, t) {
      return t;
    }
    function As(e, t) {
      if (V) {
        var n = q.formState;
        if (n !== null) {
          a: {
            var r = H;
            if (V) {
              if (B) {
                b: {
                  for (var i = B, a = aa; i.nodeType !== 8; )
                    if (!a || ((i = lm(i.nextSibling)), i === null)) {
                      i = null;
                      break b;
                    }
                  (a = i.data), (i = a === `F!` || a === `F` ? i : null);
                }
                if (i) {
                  (B = lm(i.nextSibling)), (r = i.data === `F!`);
                  break a;
                }
              }
              sa(r);
            }
            r = !1;
          }
          r && (t = n[0]);
        }
      }
      return (
        (n = as()),
        (n.memoizedState = n.baseState = t),
        (r = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: ks,
          lastRenderedState: t,
        }),
        (n.queue = r),
        (n = cc.bind(null, H, r)),
        (r.dispatch = n),
        (r = xs(!1)),
        (a = uc.bind(null, H, !1, r.queue)),
        (r = as()),
        (i = { state: t, dispatch: null, action: e, pending: null }),
        (r.queue = i),
        (n = Cs.bind(null, H, i, a, n)),
        (i.dispatch = n),
        (r.memoizedState = e),
        [t, n, !1]
      );
    }
    function js(e) {
      return Ms(os(), U, e);
    }
    function Ms(e, t, n) {
      if (
        ((t = ps(e, t, ks)[0]),
        (e = fs(ds)[0]),
        typeof t == `object` && t && typeof t.then == `function`)
      )
        try {
          var r = cs(t);
        } catch (e) {
          throw e === Ja ? Xa : e;
        }
      else r = t;
      t = os();
      var i = t.queue,
        a = i.dispatch;
      return (
        n !== t.memoizedState &&
          ((H.flags |= 2048),
          Fs(9, { destroy: void 0 }, Ns.bind(null, i, n), null)),
        [r, a, e]
      );
    }
    function Ns(e, t) {
      e.action = t;
    }
    function Ps(e) {
      var t = os(),
        n = U;
      if (n !== null) return Ms(t, n, e);
      os(), (t = t.memoizedState), (n = os());
      var r = n.queue.dispatch;
      return (n.memoizedState = e), [t, r, !1];
    }
    function Fs(e, t, n, r) {
      return (
        (e = { tag: e, create: n, deps: r, inst: t, next: null }),
        (t = H.updateQueue),
        t === null && ((t = ss()), (H.updateQueue = t)),
        (n = t.lastEffect),
        n === null
          ? (t.lastEffect = e.next = e)
          : ((r = n.next), (n.next = e), (e.next = r), (t.lastEffect = e)),
        e
      );
    }
    function Is() {
      return os().memoizedState;
    }
    function Ls(e, t, n, r) {
      var i = as();
      (H.flags |= e),
        (i.memoizedState = Fs(
          1 | t,
          { destroy: void 0 },
          n,
          r === void 0 ? null : r
        ));
    }
    function Rs(e, t, n, r) {
      var i = os();
      r = r === void 0 ? null : r;
      var a = i.memoizedState.inst;
      U !== null && r !== null && Zo(r, U.memoizedState.deps)
        ? (i.memoizedState = Fs(t, a, n, r))
        : ((H.flags |= e), (i.memoizedState = Fs(1 | t, a, n, r)));
    }
    function zs(e, t) {
      Ls(8390656, 8, e, t);
    }
    function Bs(e, t) {
      Rs(2048, 8, e, t);
    }
    function Vs(e) {
      H.flags |= 4;
      var t = H.updateQueue;
      if (t === null) (t = ss()), (H.updateQueue = t), (t.events = [e]);
      else {
        var n = t.events;
        n === null ? (t.events = [e]) : n.push(e);
      }
    }
    function Hs(e) {
      var t = os().memoizedState;
      return (
        Vs({ ref: t, nextImpl: e }),
        function () {
          if (K & 2) throw Error(s(440));
          return t.impl.apply(void 0, arguments);
        }
      );
    }
    function Us(e, t) {
      return Rs(4, 2, e, t);
    }
    function Ws(e, t) {
      return Rs(4, 4, e, t);
    }
    function Gs(e, t) {
      if (typeof t == `function`) {
        e = e();
        var n = t(e);
        return function () {
          typeof n == `function` ? n() : t(null);
        };
      }
      if (t != null)
        return (
          (e = e()),
          (t.current = e),
          function () {
            t.current = null;
          }
        );
    }
    function Ks(e, t, n) {
      (n = n == null ? null : n.concat([e])), Rs(4, 4, Gs.bind(null, t, e), n);
    }
    function qs() {}
    function Js(e, t) {
      var n = os();
      t = t === void 0 ? null : t;
      var r = n.memoizedState;
      return t !== null && Zo(t, r[1]) ? r[0] : ((n.memoizedState = [e, t]), e);
    }
    function Ys(e, t) {
      var n = os();
      t = t === void 0 ? null : t;
      var r = n.memoizedState;
      if (t !== null && Zo(t, r[1])) return r[0];
      if (((r = e()), Go)) {
        Qe(!0);
        try {
          e();
        } finally {
          Qe(!1);
        }
      }
      return (n.memoizedState = [r, t]), r;
    }
    function Xs(e, t, n) {
      return n === void 0 || (Vo & 1073741824 && !(Y & 261930))
        ? (e.memoizedState = t)
        : ((e.memoizedState = n), (e = Md()), (H.lanes |= e), (od |= e), n);
    }
    function Zs(e, t, n, r) {
      return Vr(n, t)
        ? n
        : To.current === null
        ? !(Vo & 106) || (Vo & 1073741824 && !(Y & 261930))
          ? ((Nc = !0), (e.memoizedState = n))
          : ((e = Md()), (H.lanes |= e), (od |= e), t)
        : ((e = Xs(e, n, r)), Vr(e, t) || (Nc = !0), e);
    }
    function Qs(e, t, n, r, i) {
      var a = P.p;
      P.p = a !== 0 && 8 > a ? a : 8;
      var o = N.T,
        s = {};
      (s.types = o === null ? null : o.types), (N.T = s), uc(e, !1, t, n);
      try {
        var c = i(),
          l = N.S;
        l !== null && l(s, c),
          typeof c == `object` && c && typeof c.then == `function`
            ? lc(e, t, Ha(c, r), jd(e))
            : lc(e, t, r, jd(e));
      } catch (n) {
        lc(e, t, { then: function () {}, status: `rejected`, reason: n }, jd());
      } finally {
        (P.p = a),
          o !== null && s.types !== null && (o.types = s.types),
          (N.T = o);
      }
    }
    function $s() {}
    function ec(e, t, n, r) {
      if (e.tag !== 5) throw Error(s(476));
      var i = tc(e).queue;
      Qs(
        e,
        i,
        t,
        ve,
        n === null
          ? $s
          : function () {
              return nc(e), n(r);
            }
      );
    }
    function tc(e) {
      var t = e.memoizedState;
      if (t !== null) return t;
      t = {
        memoizedState: ve,
        baseState: ve,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: ds,
          lastRenderedState: ve,
        },
        next: null,
      };
      var n = {};
      return (
        (t.next = {
          memoizedState: n,
          baseState: n,
          baseQueue: null,
          queue: {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: ds,
            lastRenderedState: n,
          },
          next: null,
        }),
        (e.memoizedState = t),
        (e = e.alternate),
        e !== null && (e.memoizedState = t),
        t
      );
    }
    function nc(e) {
      var t = tc(e);
      t.next === null && (t = e.alternate.memoizedState),
        lc(e, t.next.queue, {}, jd());
    }
    function rc() {
      return wa(sh);
    }
    function ic() {
      return os().memoizedState;
    }
    function ac() {
      return os().memoizedState;
    }
    function oc(e) {
      for (var t = e.return; t !== null; ) {
        switch (t.tag) {
          case 24:
          case 3:
            var n = jd();
            e = go(n);
            var r = _o(t, e, n);
            r !== null && (Pd(r, t, n), vo(r, t, n)),
              (t = { cache: ja() }),
              (e.payload = t);
            return;
        }
        t = t.return;
      }
    }
    function sc(e, t, n) {
      var r = jd();
      (n = {
        lane: r,
        revertLane: 0,
        gesture: null,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
        dc(e)
          ? fc(t, n)
          : ((n = Ei(e, t, n, r)), n !== null && (Pd(n, e, r), pc(n, t, r)));
    }
    function cc(e, t, n) {
      lc(e, t, n, jd());
    }
    function lc(e, t, n, r) {
      var i = {
        lane: r,
        revertLane: 0,
        gesture: null,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      };
      if (dc(e)) fc(t, i);
      else {
        var a = e.alternate;
        if (
          e.lanes === 0 &&
          (a === null || a.lanes === 0) &&
          ((a = t.lastRenderedReducer), a !== null)
        )
          try {
            var o = t.lastRenderedState,
              s = a(o, n);
            if (((i.hasEagerState = !0), (i.eagerState = s), Vr(s, o)))
              return Ti(e, t, i, 0), q === null && wi(), !1;
          } catch {}
        if (((n = Ei(e, t, i, r)), n !== null))
          return Pd(n, e, r), pc(n, t, r), !0;
      }
      return !1;
    }
    function uc(e, t, n, r) {
      if (
        ((r = {
          lane: 2,
          revertLane: Pf(),
          gesture: null,
          action: r,
          hasEagerState: !1,
          eagerState: null,
          next: null,
        }),
        dc(e))
      ) {
        if (t) throw Error(s(479));
      } else (t = Ei(e, n, r, 2)), t !== null && Pd(t, e, 2);
    }
    function dc(e) {
      var t = e.alternate;
      return e === H || (t !== null && t === H);
    }
    function fc(e, t) {
      Wo = Uo = !0;
      var n = e.pending;
      n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
        (e.pending = t);
    }
    function pc(e, t, n) {
      if (n & 4194048) {
        var r = t.lanes;
        (r &= e.pendingLanes), (n |= r), (t.lanes = n), gt(e, n);
      }
    }
    var mc = {
        readContext: wa,
        use: ls,
        useCallback: Xo,
        useContext: Xo,
        useEffect: Xo,
        useImperativeHandle: Xo,
        useLayoutEffect: Xo,
        useInsertionEffect: Xo,
        useMemo: Xo,
        useReducer: Xo,
        useRef: Xo,
        useState: Xo,
        useDebugValue: Xo,
        useDeferredValue: Xo,
        useTransition: Xo,
        useSyncExternalStore: Xo,
        useId: Xo,
        useHostTransitionStatus: Xo,
        useFormState: Xo,
        useActionState: Xo,
        useOptimistic: Xo,
        useMemoCache: Xo,
        useCacheRefresh: Xo,
        useEffectEvent: Xo,
      },
      hc = {
        readContext: wa,
        use: ls,
        useCallback: function (e, t) {
          return (as().memoizedState = [e, t === void 0 ? null : t]), e;
        },
        useContext: wa,
        useEffect: zs,
        useImperativeHandle: function (e, t, n) {
          (n = n == null ? null : n.concat([e])),
            Ls(4194308, 4, Gs.bind(null, t, e), n);
        },
        useLayoutEffect: function (e, t) {
          return Ls(4194308, 4, e, t);
        },
        useInsertionEffect: function (e, t) {
          Ls(4, 2, e, t);
        },
        useMemo: function (e, t) {
          var n = as();
          t = t === void 0 ? null : t;
          var r = e();
          if (Go) {
            Qe(!0);
            try {
              e();
            } finally {
              Qe(!1);
            }
          }
          return (n.memoizedState = [r, t]), r;
        },
        useReducer: function (e, t, n) {
          var r = as();
          if (n !== void 0) {
            var i = n(t);
            if (Go) {
              Qe(!0);
              try {
                n(t);
              } finally {
                Qe(!1);
              }
            }
          } else i = t;
          return (
            (r.memoizedState = r.baseState = i),
            (e = {
              pending: null,
              lanes: 0,
              dispatch: null,
              lastRenderedReducer: e,
              lastRenderedState: i,
            }),
            (r.queue = e),
            (e = e.dispatch = sc.bind(null, H, e)),
            [r.memoizedState, e]
          );
        },
        useRef: function (e) {
          var t = as();
          return (e = { current: e }), (t.memoizedState = e);
        },
        useState: function (e) {
          e = xs(e);
          var t = e.queue,
            n = cc.bind(null, H, t);
          return (t.dispatch = n), [e.memoizedState, n];
        },
        useDebugValue: qs,
        useDeferredValue: function (e, t) {
          return Xs(as(), e, t);
        },
        useTransition: function () {
          var e = xs(!1);
          return (
            (e = Qs.bind(null, H, e.queue, !0, !1)),
            (as().memoizedState = e),
            [!1, e]
          );
        },
        useSyncExternalStore: function (e, t, n) {
          var r = H,
            i = as();
          if (V) {
            if (n === void 0) throw Error(s(407));
            n = n();
          } else {
            if (((n = t()), q === null)) throw Error(s(349));
            Y & 127 || gs(r, t, n);
          }
          i.memoizedState = n;
          var a = { value: n, getSnapshot: t };
          return (
            (i.queue = a),
            zs(vs.bind(null, r, a, e), [e]),
            (r.flags |= 2048),
            Fs(9, { destroy: void 0 }, _s.bind(null, r, a, n, t), null),
            n
          );
        },
        useId: function () {
          var e = as(),
            t = q.identifierPrefix;
          if (V) {
            var n = Zi,
              r = Xi;
            (n = (r & ~(1 << (32 - $e(r) - 1))).toString(32) + n),
              (t = `_` + t + `R_` + n),
              (n = Ko++),
              0 < n && (t += `H` + n.toString(32)),
              (t += `_`);
          } else (n = Yo++), (t = `_` + t + `r_` + n.toString(32) + `_`);
          return (e.memoizedState = t);
        },
        useHostTransitionStatus: rc,
        useFormState: As,
        useActionState: As,
        useOptimistic: function (e) {
          var t = as();
          t.memoizedState = t.baseState = e;
          var n = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: null,
            lastRenderedState: null,
          };
          return (
            (t.queue = n),
            (t = uc.bind(null, H, !0, n)),
            (n.dispatch = t),
            [e, t]
          );
        },
        useMemoCache: us,
        useCacheRefresh: function () {
          return (as().memoizedState = oc.bind(null, H));
        },
        useEffectEvent: function (e) {
          var t = as(),
            n = { impl: e };
          return (
            (t.memoizedState = n),
            function () {
              if (K & 2) throw Error(s(440));
              return n.impl.apply(void 0, arguments);
            }
          );
        },
      },
      gc = {
        readContext: wa,
        use: ls,
        useCallback: Js,
        useContext: wa,
        useEffect: Bs,
        useImperativeHandle: Ks,
        useInsertionEffect: Us,
        useLayoutEffect: Ws,
        useMemo: Ys,
        useReducer: fs,
        useRef: Is,
        useState: function () {
          return fs(ds);
        },
        useDebugValue: qs,
        useDeferredValue: function (e, t) {
          return Zs(os(), U.memoizedState, e, t);
        },
        useTransition: function () {
          var e = fs(ds)[0],
            t = os().memoizedState;
          return [typeof e == `boolean` ? e : cs(e), t];
        },
        useSyncExternalStore: hs,
        useId: ic,
        useHostTransitionStatus: rc,
        useFormState: js,
        useActionState: js,
        useOptimistic: function (e, t) {
          return Ss(os(), U, e, t);
        },
        useMemoCache: us,
        useCacheRefresh: ac,
        useEffectEvent: Hs,
      },
      _c = {
        readContext: wa,
        use: ls,
        useCallback: Js,
        useContext: wa,
        useEffect: Bs,
        useImperativeHandle: Ks,
        useInsertionEffect: Us,
        useLayoutEffect: Ws,
        useMemo: Ys,
        useReducer: ms,
        useRef: Is,
        useState: function () {
          return ms(ds);
        },
        useDebugValue: qs,
        useDeferredValue: function (e, t) {
          var n = os();
          return U === null ? Xs(n, e, t) : Zs(n, U.memoizedState, e, t);
        },
        useTransition: function () {
          var e = ms(ds)[0],
            t = os().memoizedState;
          return [typeof e == `boolean` ? e : cs(e), t];
        },
        useSyncExternalStore: hs,
        useId: ic,
        useHostTransitionStatus: rc,
        useFormState: Ps,
        useActionState: Ps,
        useOptimistic: function (e, t) {
          var n = os();
          return U === null
            ? ((n.baseState = e), [e, n.queue.dispatch])
            : Ss(n, U, e, t);
        },
        useMemoCache: us,
        useCacheRefresh: ac,
        useEffectEvent: Hs,
      };
    function vc(e, t, n, r) {
      (t = e.memoizedState),
        (n = n(r, t)),
        (n = n == null ? t : E({}, t, n)),
        (e.memoizedState = n),
        e.lanes === 0 && (e.updateQueue.baseState = n);
    }
    var yc = {
      enqueueSetState: function (e, t, n) {
        e = e._reactInternals;
        var r = jd(),
          i = go(r);
        (i.payload = t),
          n != null && (i.callback = n),
          (t = _o(e, i, r)),
          t !== null && (Pd(t, e, r), vo(t, e, r));
      },
      enqueueReplaceState: function (e, t, n) {
        e = e._reactInternals;
        var r = jd(),
          i = go(r);
        (i.tag = 1),
          (i.payload = t),
          n != null && (i.callback = n),
          (t = _o(e, i, r)),
          t !== null && (Pd(t, e, r), vo(t, e, r));
      },
      enqueueForceUpdate: function (e, t) {
        e = e._reactInternals;
        var n = jd(),
          r = go(n);
        (r.tag = 2),
          t != null && (r.callback = t),
          (t = _o(e, r, n)),
          t !== null && (Pd(t, e, n), vo(t, e, n));
      },
    };
    function bc(e, t, n, r, i, a, o) {
      return (
        (e = e.stateNode),
        typeof e.shouldComponentUpdate == `function`
          ? e.shouldComponentUpdate(r, a, o)
          : t.prototype && t.prototype.isPureReactComponent
          ? !Hr(n, r) || !Hr(i, a)
          : !0
      );
    }
    function xc(e, t, n, r) {
      (e = t.state),
        typeof t.componentWillReceiveProps == `function` &&
          t.componentWillReceiveProps(n, r),
        typeof t.UNSAFE_componentWillReceiveProps == `function` &&
          t.UNSAFE_componentWillReceiveProps(n, r),
        t.state !== e && yc.enqueueReplaceState(t, t.state, null);
    }
    function Sc(e, t) {
      var n = t;
      if (`ref` in t) for (var r in ((n = {}), t)) r !== `ref` && (n[r] = t[r]);
      if ((e = e.defaultProps))
        for (var i in (n === t && (n = E({}, n)), e))
          n[i] === void 0 && (n[i] = e[i]);
      return n;
    }
    function Cc(e) {
      bi(e);
    }
    function wc(e) {
      console.error(e);
    }
    function Tc(e) {
      bi(e);
    }
    function Ec(e, t) {
      try {
        var n = e.onUncaughtError;
        n(t.value, { componentStack: t.stack });
      } catch (e) {
        setTimeout(function () {
          throw e;
        });
      }
    }
    function Dc(e, t, n) {
      try {
        var r = e.onCaughtError;
        r(n.value, {
          componentStack: n.stack,
          errorBoundary: t.tag === 1 ? t.stateNode : null,
        });
      } catch (e) {
        setTimeout(function () {
          throw e;
        });
      }
    }
    function Oc(e, t, n) {
      return (
        (n = go(n)),
        (n.tag = 3),
        (n.payload = { element: null }),
        (n.callback = function () {
          Ec(e, t);
        }),
        n
      );
    }
    function kc(e) {
      return (e = go(e)), (e.tag = 3), e;
    }
    function Ac(e, t, n, r) {
      var i = n.type.getDerivedStateFromError;
      if (typeof i == `function`) {
        var a = r.value;
        (e.payload = function () {
          return i(a);
        }),
          (e.callback = function () {
            Dc(t, n, r);
          });
      }
      var o = n.stateNode;
      o !== null &&
        typeof o.componentDidCatch == `function` &&
        (e.callback = function () {
          Dc(t, n, r),
            typeof i != `function` &&
              (vd === null ? (vd = new Set([this])) : vd.add(this));
          var e = r.stack;
          this.componentDidCatch(r.value, {
            componentStack: e === null ? `` : e,
          });
        });
    }
    function jc(e, t, n, r, i) {
      if (
        ((n.flags |= 32768),
        typeof r == `object` && r && typeof r.then == `function`)
      ) {
        if (
          ((t = n.alternate),
          t !== null && xa(t, n, i, !0),
          (n = Ao.current),
          n !== null)
        ) {
          switch (n.tag) {
            case 31:
            case 13:
            case 19:
              return (
                jo === null
                  ? Kd()
                  : n.alternate === null && ad === 0 && (ad = 3),
                (n.flags &= -257),
                (n.flags |= 65536),
                (n.lanes = i),
                r === Za
                  ? (n.flags |= 16384)
                  : ((t = n.updateQueue),
                    t === null ? (n.updateQueue = new Set([r])) : t.add(r),
                    mf(e, r, i)),
                !1
              );
            case 22:
              return (
                (n.flags |= 65536),
                r === Za
                  ? (n.flags |= 16384)
                  : ((t = n.updateQueue),
                    t === null
                      ? ((t = {
                          transitions: null,
                          markerInstances: null,
                          retryQueue: new Set([r]),
                        }),
                        (n.updateQueue = t))
                      : ((n = t.retryQueue),
                        n === null ? (t.retryQueue = new Set([r])) : n.add(r)),
                    mf(e, r, i)),
                !1
              );
          }
          throw Error(s(435, n.tag));
        }
        return mf(e, r, i), Kd(), !1;
      }
      if (V)
        return (
          (t = Ao.current),
          t === null
            ? (r !== oa && ((t = Error(s(423), { cause: r })), pa(Hi(t, n))),
              (e = e.current.alternate),
              (e.flags |= 65536),
              (i &= -i),
              (e.lanes |= i),
              (r = Hi(r, n)),
              (i = Oc(e.stateNode, r, i)),
              yo(e, i),
              ad !== 4 && (ad = 2))
            : (!(t.flags & 65536) && (t.flags |= 256),
              (t.flags |= 65536),
              (t.lanes = i),
              r !== oa && ((e = Error(s(422), { cause: r })), pa(Hi(e, n)))),
          !1
        );
      var a = Error(s(520), { cause: r });
      if (
        ((a = Hi(a, n)),
        dd === null ? (dd = [a]) : dd.push(a),
        ad !== 4 && (ad = 2),
        t === null)
      )
        return !0;
      (r = Hi(r, n)), (n = t);
      do {
        switch (n.tag) {
          case 3:
            return (
              (n.flags |= 65536),
              (e = i & -i),
              (n.lanes |= e),
              (e = Oc(n.stateNode, r, e)),
              yo(n, e),
              !1
            );
          case 1:
            if (
              ((t = n.type),
              (a = n.stateNode),
              !(n.flags & 128) &&
                (typeof t.getDerivedStateFromError == `function` ||
                  (a !== null &&
                    typeof a.componentDidCatch == `function` &&
                    (vd === null || !vd.has(a)))))
            )
              return (
                (n.flags |= 65536),
                (i &= -i),
                (n.lanes |= i),
                (i = kc(i)),
                Ac(i, e, n, r),
                yo(n, i),
                !1
              );
            break;
          case 22:
            if (n.memoizedState !== null) return (n.flags |= 65536), !1;
        }
        n = n.return;
      } while (n !== null);
      return !1;
    }
    var Mc = Error(s(461)),
      Nc = !1;
    function Pc(e, t, n, r) {
      t.child = e === null ? fo(t, null, n, r) : uo(t, e.child, n, r);
    }
    function Fc(e, t, n, r, i) {
      n = n.render;
      var a = t.ref;
      if (`ref` in r) {
        var o = {};
        for (var s in r) s !== `ref` && (o[s] = r[s]);
      } else o = r;
      return (
        Ca(t),
        (r = Qo(e, t, n, o, a, i)),
        (s = ns()),
        e !== null && !Nc
          ? (rs(e, t, i), ll(e, t, i))
          : (V && s && ea(t), (t.flags |= 1), Pc(e, t, r, i), t.child)
      );
    }
    function Ic(e, t, n, r, i) {
      if (e === null) {
        var a = n.type;
        return typeof a == `function` &&
          !Ni(a) &&
          a.defaultProps === void 0 &&
          n.compare === null
          ? ((t.tag = 15), (t.type = a), Lc(e, t, a, r, i))
          : ((e = Ii(n.type, null, r, t, t.mode, i)),
            (e.ref = t.ref),
            (e.return = t),
            (t.child = e));
      }
      if (((a = e.child), !ul(e, i))) {
        var o = a.memoizedProps;
        if (
          ((n = n.compare),
          (n = n === null ? Hr : n),
          n(o, r) && e.ref === t.ref)
        )
          return ll(e, t, i);
      }
      return (
        (t.flags |= 1),
        (e = Pi(a, r)),
        (e.ref = t.ref),
        (e.return = t),
        (t.child = e)
      );
    }
    function Lc(e, t, n, r, i) {
      if (e !== null) {
        var a = e.memoizedProps;
        if (Hr(a, r) && e.ref === t.ref) {
          if (((Nc = !1), (t.pendingProps = r = a), ul(e, i)))
            e.flags & 131072 && (Nc = !0);
          else return (t.lanes = e.lanes), ll(e, t, i);
        }
      }
      return Gc(e, t, n, r, i);
    }
    function Rc(e, t, n, r) {
      var i = r.children,
        a = e === null ? null : e.memoizedState;
      if (
        (e === null &&
          t.stateNode === null &&
          (t.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null,
          }),
        r.mode === `hidden`)
      ) {
        if (t.flags & 128) {
          if (((a = a === null ? n : a.baseLanes | n), e !== null)) {
            for (r = t.child = e.child, i = 0; r !== null; )
              (i = i | r.lanes | r.childLanes), (r = r.sibling);
            r = i & ~a;
          } else (r = 0), (t.child = null);
          return Bc(e, t, a, n, r);
        }
        if (n & 536870912)
          (t.memoizedState = { baseLanes: 0, cachePool: null }),
            e !== null && Ka(t, a === null ? null : a.cachePool),
            a === null ? Oo() : Do(t, a),
            Po(t);
        else
          return (
            (r = t.lanes = 536870912),
            Bc(e, t, a === null ? n : a.baseLanes | n, n, r)
          );
      } else
        a === null
          ? (e !== null && Ka(t, null), Oo(), Fo())
          : (Ka(t, a.cachePool), Do(t, a), Fo(), (t.memoizedState = null));
      return Pc(e, t, i, n), t.child;
    }
    function zc(e, t) {
      return (
        (e !== null && e.tag === 22) ||
          t.stateNode !== null ||
          (t.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null,
          }),
        t.sibling
      );
    }
    function Bc(e, t, n, r, i) {
      var a = Ga();
      return (
        (a = a === null ? null : { parent: Aa._currentValue, pool: a }),
        (t.memoizedState = { baseLanes: n, cachePool: a }),
        e !== null && Ka(t, null),
        Oo(),
        Po(t),
        e !== null && xa(e, t, r, !0),
        (t.childLanes = i),
        null
      );
    }
    function Vc(e, t) {
      return (
        (t = el({ mode: t.mode, children: t.children }, e.mode)),
        (t.ref = e.ref),
        (e.child = t),
        (t.return = e),
        t
      );
    }
    function Hc(e, t, n) {
      return (
        uo(t, e.child, null, n),
        (e = Vc(t, t.pendingProps)),
        (e.flags |= 2),
        Io(t),
        (t.memoizedState = null),
        e
      );
    }
    function Uc(e, t, n) {
      var r = t.pendingProps,
        i = !!(t.flags & 128);
      if (((t.flags &= -129), e === null)) {
        if (V) {
          if (r.mode === `hidden`)
            return (
              (e = Vc(t, r)),
              (t.lanes = 536870912),
              (e.memoizedState = { baseLanes: 0, cachePool: null }),
              zc(null, e)
            );
          if (
            (No(t),
            (e = B)
              ? ((e = am(e, aa)),
                (e = e !== null && e.data === `&` ? e : null),
                e !== null &&
                  ((t.memoizedState = {
                    dehydrated: e,
                    treeContext: Yi === null ? null : { id: Xi, overflow: Zi },
                    retryLane: 536870912,
                    hydrationErrors: null,
                  }),
                  (n = zi(e)),
                  (n.return = t),
                  (t.child = n),
                  (ra = t),
                  (B = null)))
              : (e = null),
            e === null)
          )
            throw sa(t);
          return (t.lanes = 536870912), null;
        }
        return Vc(t, r);
      }
      var a = e.memoizedState;
      if (a !== null) {
        var o = a.dehydrated;
        if ((No(t), i)) {
          if (t.flags & 256) (t.flags &= -257), (t = Hc(e, t, n));
          else if (t.memoizedState !== null)
            (t.child = e.child), (t.flags |= 128), (t = null);
          else throw Error(s(558));
        } else if (
          (Nc || xa(e, t, n, !1), (i = (n & e.childLanes) !== 0), Nc || i)
        ) {
          if (To.current === null) {
            if (
              ((r = q),
              r !== null && ((o = _t(r, n)), o !== 0 && o !== a.retryLane))
            )
              throw ((a.retryLane = o), Di(e, o), Pd(r, e, o), Mc);
            Kd();
          }
          t = Hc(e, t, n);
        } else
          (e = a.treeContext),
            (B = lm(o.nextSibling)),
            (ra = t),
            (V = !0),
            (ia = null),
            (aa = !1),
            e !== null && na(t, e),
            (t = Vc(t, r)),
            (t.flags |= 134221824);
        return t;
      }
      return (
        (e = Pi(e.child, { mode: r.mode, children: r.children })),
        (e.ref = t.ref),
        (t.child = e),
        (e.return = t),
        e
      );
    }
    function Wc(e, t) {
      var n = t.ref;
      if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
      else {
        if (typeof n != `function` && typeof n != `object`) throw Error(s(284));
        (e === null || e.ref !== n) && (t.flags |= 4194816);
      }
    }
    function Gc(e, t, n, r, i) {
      return (
        Ca(t),
        (n = Qo(e, t, n, r, void 0, i)),
        (r = ns()),
        e !== null && !Nc
          ? (rs(e, t, i), ll(e, t, i))
          : (V && r && ea(t), (t.flags |= 1), Pc(e, t, n, i), t.child)
      );
    }
    function Kc(e, t, n, r, i, a) {
      return (
        Ca(t),
        (t.updateQueue = null),
        (n = es(t, r, n, i)),
        $o(e),
        (r = ns()),
        e !== null && !Nc
          ? (rs(e, t, a), ll(e, t, a))
          : (V && r && ea(t), (t.flags |= 1), Pc(e, t, n, a), t.child)
      );
    }
    function qc(e, t, n, r, i) {
      if ((Ca(t), t.stateNode === null)) {
        var a = Ai,
          o = n.contextType;
        typeof o == `object` && o && (a = wa(o)),
          (a = new n(r, a)),
          (t.memoizedState =
            a.state !== null && a.state !== void 0 ? a.state : null),
          (a.updater = yc),
          (t.stateNode = a),
          (a._reactInternals = t),
          (a = t.stateNode),
          (a.props = r),
          (a.state = t.memoizedState),
          (a.refs = {}),
          mo(t),
          (o = n.contextType),
          (a.context = typeof o == `object` && o ? wa(o) : Ai),
          (a.state = t.memoizedState),
          (o = n.getDerivedStateFromProps),
          typeof o == `function` &&
            (vc(t, n, o, r), (a.state = t.memoizedState)),
          typeof n.getDerivedStateFromProps == `function` ||
            typeof a.getSnapshotBeforeUpdate == `function` ||
            (typeof a.UNSAFE_componentWillMount != `function` &&
              typeof a.componentWillMount != `function`) ||
            ((o = a.state),
            typeof a.componentWillMount == `function` && a.componentWillMount(),
            typeof a.UNSAFE_componentWillMount == `function` &&
              a.UNSAFE_componentWillMount(),
            o !== a.state && yc.enqueueReplaceState(a, a.state, null),
            So(t, r, a, i),
            xo(),
            (a.state = t.memoizedState)),
          typeof a.componentDidMount == `function` && (t.flags |= 4194308),
          (r = !0);
      } else if (e === null) {
        a = t.stateNode;
        var s = t.memoizedProps,
          c = Sc(n, s);
        a.props = c;
        var l = a.context,
          u = n.contextType;
        (o = Ai), typeof u == `object` && u && (o = wa(u));
        var d = n.getDerivedStateFromProps;
        (u =
          typeof d == `function` ||
          typeof a.getSnapshotBeforeUpdate == `function`),
          (s = t.pendingProps !== s),
          u ||
            (typeof a.UNSAFE_componentWillReceiveProps != `function` &&
              typeof a.componentWillReceiveProps != `function`) ||
            ((s || l !== o) && xc(t, a, r, o)),
          (po = !1);
        var f = t.memoizedState;
        (a.state = f),
          So(t, r, a, i),
          xo(),
          (l = t.memoizedState),
          s || f !== l || po
            ? (typeof d == `function` &&
                (vc(t, n, d, r), (l = t.memoizedState)),
              (c = po || bc(t, n, c, r, f, l, o))
                ? (u ||
                    (typeof a.UNSAFE_componentWillMount != `function` &&
                      typeof a.componentWillMount != `function`) ||
                    (typeof a.componentWillMount == `function` &&
                      a.componentWillMount(),
                    typeof a.UNSAFE_componentWillMount == `function` &&
                      a.UNSAFE_componentWillMount()),
                  typeof a.componentDidMount == `function` &&
                    (t.flags |= 4194308))
                : (typeof a.componentDidMount == `function` &&
                    (t.flags |= 4194308),
                  (t.memoizedProps = r),
                  (t.memoizedState = l)),
              (a.props = r),
              (a.state = l),
              (a.context = o),
              (r = c))
            : (typeof a.componentDidMount == `function` && (t.flags |= 4194308),
              (r = !1));
      } else {
        (a = t.stateNode),
          ho(e, t),
          (o = t.memoizedProps),
          (u = Sc(n, o)),
          (a.props = u),
          (d = t.pendingProps),
          (f = a.context),
          (l = n.contextType),
          (c = Ai),
          typeof l == `object` && l && (c = wa(l)),
          (s = n.getDerivedStateFromProps),
          (l =
            typeof s == `function` ||
            typeof a.getSnapshotBeforeUpdate == `function`) ||
            (typeof a.UNSAFE_componentWillReceiveProps != `function` &&
              typeof a.componentWillReceiveProps != `function`) ||
            ((o !== d || f !== c) && xc(t, a, r, c)),
          (po = !1),
          (f = t.memoizedState),
          (a.state = f),
          So(t, r, a, i),
          xo();
        var p = t.memoizedState;
        o !== d ||
        f !== p ||
        po ||
        (e !== null && e.dependencies !== null && Sa(e.dependencies))
          ? (typeof s == `function` && (vc(t, n, s, r), (p = t.memoizedState)),
            (u =
              po ||
              bc(t, n, u, r, f, p, c) ||
              (e !== null && e.dependencies !== null && Sa(e.dependencies)))
              ? (l ||
                  (typeof a.UNSAFE_componentWillUpdate != `function` &&
                    typeof a.componentWillUpdate != `function`) ||
                  (typeof a.componentWillUpdate == `function` &&
                    a.componentWillUpdate(r, p, c),
                  typeof a.UNSAFE_componentWillUpdate == `function` &&
                    a.UNSAFE_componentWillUpdate(r, p, c)),
                typeof a.componentDidUpdate == `function` && (t.flags |= 4),
                typeof a.getSnapshotBeforeUpdate == `function` &&
                  (t.flags |= 1024))
              : (typeof a.componentDidUpdate != `function` ||
                  (o === e.memoizedProps && f === e.memoizedState) ||
                  (t.flags |= 4),
                typeof a.getSnapshotBeforeUpdate != `function` ||
                  (o === e.memoizedProps && f === e.memoizedState) ||
                  (t.flags |= 1024),
                (t.memoizedProps = r),
                (t.memoizedState = p)),
            (a.props = r),
            (a.state = p),
            (a.context = c),
            (r = u))
          : (typeof a.componentDidUpdate != `function` ||
              (o === e.memoizedProps && f === e.memoizedState) ||
              (t.flags |= 4),
            typeof a.getSnapshotBeforeUpdate != `function` ||
              (o === e.memoizedProps && f === e.memoizedState) ||
              (t.flags |= 1024),
            (r = !1));
      }
      return (
        (a = r),
        Wc(e, t),
        (r = !!(t.flags & 128)),
        a || r
          ? ((a = t.stateNode),
            (n =
              r && typeof n.getDerivedStateFromError != `function`
                ? null
                : a.render()),
            (t.flags |= 1),
            e !== null && r
              ? ((t.child = uo(t, e.child, null, i)),
                (t.child = uo(t, null, n, i)))
              : Pc(e, t, n, i),
            (t.memoizedState = a.state),
            (e = t.child))
          : (e = ll(e, t, i)),
        e
      );
    }
    function Jc(e, t, n, r) {
      return da(), (t.flags |= 256), Pc(e, t, n, r), t.child;
    }
    var Yc = {
      dehydrated: null,
      treeContext: null,
      retryLane: 0,
      hydrationErrors: null,
    };
    function Xc(e) {
      return { baseLanes: e, cachePool: qa() };
    }
    function Zc(e, t, n) {
      return (e = e === null ? 0 : e.childLanes & ~n), t && (e |= ld), e;
    }
    function Qc(e, t, n) {
      var r = t.pendingProps,
        i = !1,
        a = !!(t.flags & 128),
        o;
      if (
        ((o = a) ||
          (o =
            e !== null && e.memoizedState === null ? !1 : !!(Lo.current & 2)),
        o && ((i = !0), (t.flags &= -129)),
        (o = !!(t.flags & 32)),
        (t.flags &= -33),
        e === null)
      ) {
        if (V) {
          if (
            (i ? Mo(t) : Fo(),
            (e = B)
              ? ((e = am(e, aa)),
                (e = e !== null && e.data !== `&` ? e : null),
                e !== null &&
                  ((t.memoizedState = {
                    dehydrated: e,
                    treeContext: Yi === null ? null : { id: Xi, overflow: Zi },
                    retryLane: 536870912,
                    hydrationErrors: null,
                  }),
                  (n = zi(e)),
                  (n.return = t),
                  (t.child = n),
                  (ra = t),
                  (B = null)))
              : (e = null),
            e === null)
          )
            throw sa(t);
          return (t.lanes = sm(e) ? 32 : 536870912), null;
        }
        return (
          (a = r.children),
          (r = r.fallback),
          i
            ? (Fo(),
              (i = t.mode),
              (a = el({ mode: `hidden`, children: a }, i)),
              (r = Li(r, i, n, null)),
              (a.return = t),
              (r.return = t),
              (a.sibling = r),
              (t.child = a),
              (r = t.child),
              (r.memoizedState = Xc(n)),
              (r.childLanes = Zc(e, o, n)),
              (t.memoizedState = Yc),
              zc(null, r))
            : (Mo(t), $c(t, a))
        );
      }
      var s = e.memoizedState;
      if (s !== null) {
        var c = s.dehydrated;
        if (c !== null) return nl(e, t, a, o, r, c, s, n);
      }
      return i
        ? (Fo(),
          (i = r.fallback),
          (a = t.mode),
          (s = e.child),
          (c = s.sibling),
          (r = Pi(s, { mode: `hidden`, children: r.children })),
          (r.subtreeFlags = s.subtreeFlags & 1206910976),
          c === null
            ? ((i = Li(i, a, n, null)), (i.flags |= 2))
            : (i = Pi(c, i)),
          (i.return = t),
          (r.return = t),
          (r.sibling = i),
          (t.child = r),
          zc(null, r),
          (r = t.child),
          (i = e.child.memoizedState),
          i === null
            ? (i = Xc(n))
            : ((a = i.cachePool),
              a === null
                ? (a = qa())
                : ((s = Aa._currentValue),
                  (a = a.parent === s ? a : { parent: s, pool: s })),
              (i = { baseLanes: i.baseLanes | n, cachePool: a })),
          (r.memoizedState = i),
          (r.childLanes = Zc(e, o, n)),
          (t.memoizedState = Yc),
          zc(e.child, r))
        : (Mo(t),
          (n = e.child),
          (e = n.sibling),
          (n = Pi(n, { mode: `visible`, children: r.children })),
          (n.return = t),
          (n.sibling = null),
          e !== null &&
            ((o = t.deletions),
            o === null ? ((t.deletions = [e]), (t.flags |= 16)) : o.push(e)),
          (t.child = n),
          (t.memoizedState = null),
          n);
    }
    function $c(e, t) {
      return (
        (t = el({ mode: `visible`, children: t }, e.mode)),
        (t.return = e),
        (e.child = t)
      );
    }
    function el(e, t) {
      return (e = Mi(22, e, null, t)), (e.lanes = 0), e;
    }
    function tl(e, t, n) {
      return (
        uo(t, e.child, null, n),
        (e = $c(t, t.pendingProps.children)),
        (e.flags |= 2),
        (t.memoizedState = null),
        e
      );
    }
    function nl(e, t, n, r, i, a, o, c) {
      if (n)
        return t.flags & 256
          ? (Mo(t), (t.flags &= -257), tl(e, t, c))
          : t.memoizedState === null
          ? (Fo(),
            (a = i.fallback),
            (o = t.mode),
            (i = el({ mode: `visible`, children: i.children }, o)),
            (a = Li(a, o, c, null)),
            (a.flags |= 2),
            (i.return = t),
            (a.return = t),
            (i.sibling = a),
            (t.child = i),
            uo(t, e.child, null, c),
            (i = t.child),
            (i.memoizedState = Xc(c)),
            (i.childLanes = Zc(e, r, c)),
            (t.memoizedState = Yc),
            zc(null, i))
          : (Fo(), (t.child = e.child), (t.flags |= 128), null);
      if ((Mo(t), sm(a))) {
        if (((r = a.nextSibling && a.nextSibling.dataset), r)) var l = r.dgst;
        return (
          (r = l),
          r !== `` &&
            ((i = Error(s(419))),
            (i.stack = ``),
            (i.digest = r),
            pa({ value: i, source: null, stack: null })),
          tl(e, t, c)
        );
      }
      if ((Nc || xa(e, t, c, !1), (r = (c & e.childLanes) !== 0), Nc || r)) {
        if (To.current !== null) return tl(e, t, c);
        if (
          ((r = q),
          r !== null && ((i = _t(r, c)), i !== 0 && i !== o.retryLane))
        )
          throw ((o.retryLane = i), Di(e, i), Pd(r, e, i), Mc);
        return om(a) || Kd(), tl(e, t, c);
      }
      return om(a)
        ? ((t.flags |= 192), (t.child = e.child), null)
        : ((e = o.treeContext),
          (B = lm(a.nextSibling)),
          (ra = t),
          (V = !0),
          (ia = null),
          (aa = !1),
          e !== null && na(t, e),
          (t = $c(t, i.children)),
          (t.flags |= 134221824),
          t);
    }
    function rl(e, t, n) {
      e.lanes |= t;
      var r = e.alternate;
      r !== null && (r.lanes |= t), ya(e.return, t, n);
    }
    function il(e) {
      for (var t = null; e !== null; ) {
        var n = e.alternate;
        n !== null && Bo(n) === null && (t = e), (e = e.sibling);
      }
      return t;
    }
    function al(e, t, n, r, i, a) {
      var o = e.memoizedState;
      o === null
        ? (e.memoizedState = {
            isBackwards: t,
            rendering: null,
            renderingStartTime: 0,
            last: r,
            tail: n,
            tailMode: i,
            treeForkCount: a,
          })
        : ((o.isBackwards = t),
          (o.rendering = null),
          (o.renderingStartTime = 0),
          (o.last = r),
          (o.tail = n),
          (o.tailMode = i),
          (o.treeForkCount = a));
    }
    function ol(e) {
      var t = e.child;
      for (e.child = null; t !== null; ) {
        var n = t.sibling;
        (t.sibling = e.child), (e.child = t), (t = n);
      }
    }
    function sl(e, t, n) {
      var r = t.pendingProps,
        i = r.revealOrder,
        a = r.tail;
      r = r.children;
      var o = Lo.current;
      if (t.flags & 128) return Ro(t, o), null;
      var s = !!(o & 2);
      if (
        (s ? ((o = (o & 1) | 2), (t.flags |= 128)) : (o &= 1),
        Ro(t, o),
        i === `backwards` && e !== null
          ? (ol(e), Pc(e, t, r, n), ol(e))
          : Pc(e, t, r, n),
        (r = V ? Ki : 0),
        !s && e !== null && e.flags & 128)
      )
        a: for (e = t.child; e !== null; ) {
          if (e.tag === 13) e.memoizedState !== null && rl(e, n, t);
          else if (e.tag === 19) rl(e, n, t);
          else if (e.child !== null) {
            (e.child.return = e), (e = e.child);
            continue;
          }
          if (e === t) break a;
          for (; e.sibling === null; ) {
            if (e.return === null || e.return === t) break a;
            e = e.return;
          }
          (e.sibling.return = e.return), (e = e.sibling);
        }
      switch (i) {
        case `backwards`:
          (n = il(t.child)),
            n === null
              ? ((i = t.child), (t.child = null))
              : ((i = n.sibling), (n.sibling = null), ol(t)),
            al(t, !0, i, null, a, r);
          break;
        case `unstable_legacy-backwards`:
          for (n = null, i = t.child, t.child = null; i !== null; ) {
            if (((e = i.alternate), e !== null && Bo(e) === null)) {
              t.child = i;
              break;
            }
            (e = i.sibling), (i.sibling = n), (n = i), (i = e);
          }
          al(t, !0, n, null, a, r);
          break;
        case `together`:
          al(t, !1, null, null, void 0, r);
          break;
        case `independent`:
          t.memoizedState = null;
          break;
        default:
          (n = il(t.child)),
            n === null
              ? ((i = t.child), (t.child = null))
              : ((i = n.sibling), (n.sibling = null)),
            al(t, !1, i, n, a, r);
      }
      return t.child;
    }
    function cl(e, t, n) {
      var r = t.pendingProps;
      return _a(t, t.type, r.value), Pc(e, t, r.children, n), t.child;
    }
    function ll(e, t, n) {
      if (
        (e !== null && (t.dependencies = e.dependencies),
        (od |= t.lanes),
        (n & t.childLanes) === 0)
      ) {
        if (e !== null) {
          if ((xa(e, t, n, !1), (n & t.childLanes) === 0)) return null;
        } else return null;
      }
      if (e !== null && t.child !== e.child) throw Error(s(153));
      if (t.child !== null) {
        for (
          e = t.child, n = Pi(e, e.pendingProps), t.child = n, n.return = t;
          e.sibling !== null;

        )
          (e = e.sibling),
            (n = n.sibling = Pi(e, e.pendingProps)),
            (n.return = t);
        n.sibling = null;
      }
      return t.child;
    }
    function ul(e, t) {
      return (
        (e.lanes & t) !== 0 || ((e = e.dependencies), !!(e !== null && Sa(e)))
      );
    }
    function dl(e, t, n) {
      switch (t.tag) {
        case 3:
          De(t, t.stateNode.containerInfo),
            _a(t, Aa, e.memoizedState.cache),
            da();
          break;
        case 27:
        case 5:
          ke(t);
          break;
        case 4:
          De(t, t.stateNode.containerInfo);
          break;
        case 10:
          _a(t, t.type, t.memoizedProps.value);
          break;
        case 31:
          if (t.memoizedState !== null) return (t.flags |= 128), No(t), null;
          break;
        case 13:
          var r = t.memoizedState;
          if (r !== null) {
            if (r.dehydrated !== null) return Mo(t), (t.flags |= 128), null;
            r = xa(e, t, n, !1);
            var i = t.child.childLanes;
            return r || (n & i) !== 0
              ? Qc(e, t, n)
              : (Mo(t), (e = ll(e, t, n)), e === null ? null : e.sibling);
          }
          Mo(t);
          break;
        case 19:
          if (t.flags & 128) return sl(e, t, n);
          if (
            ((i = !!(e.flags & 128)),
            (r = (n & t.childLanes) !== 0),
            (r ||= (xa(e, t, n, !1), (n & t.childLanes) !== 0)),
            i)
          ) {
            if (r) return sl(e, t, n);
            t.flags |= 128;
          }
          if (
            ((i = t.memoizedState),
            i !== null &&
              ((i.rendering = null), (i.tail = null), (i.lastEffect = null)),
            Ro(t, Lo.current),
            r)
          )
            break;
          return null;
        case 22:
          return (t.lanes = 0), Rc(e, t, n, t.pendingProps);
        case 24:
          _a(t, Aa, e.memoizedState.cache);
      }
      return ll(e, t, n);
    }
    function fl(e, t, n) {
      if (e !== null) {
        if (e.memoizedProps !== t.pendingProps) Nc = !0;
        else {
          if (!ul(e, n) && !(t.flags & 128)) return (Nc = !1), dl(e, t, n);
          Nc = !!(e.flags & 131072);
        }
      } else (Nc = !1), V && t.flags & 1048576 && $i(t, Ki, t.index);
      switch (((t.lanes = 0), t.tag)) {
        case 16:
          a: {
            var r = t.pendingProps;
            if (((e = eo(t.elementType)), (t.type = e), typeof e == `function`))
              Ni(e)
                ? ((r = Sc(e, r)), (t.tag = 1), (t = qc(null, t, e, r, n)))
                : ((t.tag = 0), (t = Gc(null, t, e, r, n)));
            else {
              if (e != null) {
                var i = e.$$typeof;
                if (i === j) {
                  (t.tag = 11), (t = Fc(null, t, e, r, n));
                  break a;
                }
                if (i === se) {
                  (t.tag = 14), (t = Ic(null, t, e, r, n));
                  break a;
                }
                if (i === A) {
                  (t.tag = 10), (t.type = e), (t = cl(null, t, n));
                  break a;
                }
              }
              throw ((t = ge(e) || e), Error(s(306, t, ``)));
            }
          }
          return t;
        case 0:
          return Gc(e, t, t.type, t.pendingProps, n);
        case 1:
          return (r = t.type), (i = Sc(r, t.pendingProps)), qc(e, t, r, i, n);
        case 3:
          a: {
            if ((De(t, t.stateNode.containerInfo), e === null))
              throw Error(s(387));
            r = t.pendingProps;
            var a = t.memoizedState;
            (i = a.element), ho(e, t), So(t, r, null, n);
            var o = t.memoizedState;
            if (
              ((r = o.cache),
              _a(t, Aa, r),
              r !== a.cache && ba(t, [Aa], n, !0),
              xo(),
              (r = o.element),
              a.isDehydrated)
            ) {
              if (
                ((a = { element: r, isDehydrated: !1, cache: o.cache }),
                (t.updateQueue.baseState = a),
                (t.memoizedState = a),
                t.flags & 256)
              ) {
                t = Jc(e, t, r, n);
                break a;
              }
              if (r !== i) {
                (i = Hi(Error(s(424)), t)), pa(i), (t = Jc(e, t, r, n));
                break a;
              }
              switch (((e = t.stateNode.containerInfo), e.nodeType)) {
                case 9:
                  e = e.body;
                  break;
                default:
                  e = e.nodeName === `HTML` ? e.ownerDocument.body : e;
              }
              for (
                B = lm(e.firstChild),
                  ra = t,
                  V = !0,
                  ia = null,
                  aa = !0,
                  n = fo(t, null, r, n),
                  t.child = n;
                n;

              )
                (n.flags = (n.flags & -3) | 134221824), (n = n.sibling);
            } else {
              if ((da(), r === i)) {
                t = ll(e, t, n);
                break a;
              }
              Pc(e, t, r, n);
            }
            t = t.child;
          }
          return t;
        case 26:
          return (
            Wc(e, t),
            e === null
              ? (n = Nm(t.type, null, t.pendingProps, null))
                ? (t.memoizedState = n)
                : V || (t.stateNode = fp(t.type, t.pendingProps, Te.current, t))
              : (t.memoizedState = Nm(
                  t.type,
                  e.memoizedProps,
                  t.pendingProps,
                  e.memoizedState
                )),
            null
          );
        case 27:
          return (
            ke(t),
            e === null &&
              V &&
              ((r = t.stateNode = hm(t.type, t.pendingProps, Te.current)),
              (ra = t),
              (aa = !0),
              (i = B),
              Sp(t.type) ? ((um = i), (B = lm(r.firstChild))) : (B = i)),
            Pc(e, t, t.pendingProps.children, n),
            Wc(e, t),
            e === null && (t.flags |= 4194304),
            t.child
          );
        case 5:
          return (
            e === null &&
              V &&
              ((i = r = B) &&
                ((r = rm(r, t.type, t.pendingProps, aa)),
                r === null
                  ? (i = !1)
                  : ((t.stateNode = r),
                    (ra = t),
                    (B = lm(r.firstChild)),
                    (aa = !1),
                    (i = !0))),
              i || sa(t)),
            ke(t),
            (i = t.type),
            (a = t.pendingProps),
            (o = e === null ? null : e.memoizedProps),
            (r = a.children),
            pp(i, a) ? (r = null) : o !== null && pp(i, o) && (t.flags |= 32),
            t.memoizedState !== null &&
              ((i = Qo(e, t, ts, null, null, n)), (sh._currentValue = i)),
            Wc(e, t),
            Pc(e, t, r, n),
            t.child
          );
        case 6:
          return (
            e === null &&
              V &&
              ((e = n = B) &&
                ((n = im(n, t.pendingProps, aa)),
                n === null
                  ? (e = !1)
                  : ((t.stateNode = n), (ra = t), (B = null), (e = !0))),
              e || sa(t)),
            null
          );
        case 13:
          return Qc(e, t, n);
        case 4:
          return (
            De(t, t.stateNode.containerInfo),
            (r = t.pendingProps),
            e === null ? (t.child = uo(t, null, r, n)) : Pc(e, t, r, n),
            t.child
          );
        case 11:
          return Fc(e, t, t.type, t.pendingProps, n);
        case 7:
          return (r = t.pendingProps), Wc(e, t), Pc(e, t, r, n), t.child;
        case 8:
          return Pc(e, t, t.pendingProps.children, n), t.child;
        case 12:
          return Pc(e, t, t.pendingProps.children, n), t.child;
        case 10:
          return cl(e, t, n);
        case 9:
          return (
            (i = t.type._context),
            (r = t.pendingProps.children),
            Ca(t),
            (i = wa(i)),
            (r = r(i)),
            (t.flags |= 1),
            Pc(e, t, r, n),
            t.child
          );
        case 14:
          return Ic(e, t, t.type, t.pendingProps, n);
        case 15:
          return Lc(e, t, t.type, t.pendingProps, n);
        case 19:
          return sl(e, t, n);
        case 31:
          return Uc(e, t, n);
        case 22:
          return Rc(e, t, n, t.pendingProps);
        case 24:
          return (
            Ca(t),
            (r = wa(Aa)),
            e === null
              ? ((i = Ga()),
                i === null &&
                  ((i = q),
                  (a = ja()),
                  (i.pooledCache = a),
                  a.refCount++,
                  a !== null && (i.pooledCacheLanes |= n),
                  (i = a)),
                (t.memoizedState = { parent: r, cache: i }),
                mo(t),
                _a(t, Aa, i))
              : ((e.lanes & n) !== 0 && (ho(e, t), So(t, null, null, n), xo()),
                (i = e.memoizedState),
                (a = t.memoizedState),
                i.parent === r
                  ? ((r = a.cache),
                    _a(t, Aa, r),
                    r !== i.cache && ba(t, [Aa], n, !0))
                  : ((i = { parent: r, cache: r }),
                    (t.memoizedState = i),
                    t.lanes === 0 &&
                      (t.memoizedState = t.updateQueue.baseState = i),
                    _a(t, Aa, r))),
            Pc(e, t, t.pendingProps.children, n),
            t.child
          );
        case 30:
          return (
            t.stateNode === null &&
              (t.stateNode = {
                autoName: null,
                paired: null,
                clones: null,
                ref: null,
              }),
            (r = t.pendingProps),
            r.name != null && r.name !== `auto`
              ? (t.flags |= e === null ? 18882560 : 18874368)
              : V && ea(t),
            e !== null && e.memoizedProps.name !== r.name
              ? (t.flags |= 4194816)
              : Wc(e, t),
            Pc(e, t, r.children, n),
            t.child
          );
        case 29:
          throw t.pendingProps;
      }
      throw Error(s(156, t.tag));
    }
    function pl(e) {
      e.flags |= 4;
    }
    function ml(e, t, n, r, i) {
      var a;
      if (
        ((a = !!(e.mode & 32)) &&
          (a =
            n === null
              ? Jm(t, r)
              : Jm(t, r) && (r.src !== n.src || r.srcSet !== n.srcSet)),
        a)
      ) {
        if (((e.flags |= 16777216), (i & 335544128) === i)) {
          if (e.stateNode.complete) e.flags |= 8192;
          else if (Ud()) e.flags |= 8192;
          else throw ((to = Za), Ya);
        }
      } else e.flags &= -16777217;
    }
    function hl(e, t) {
      if (t.type !== `stylesheet` || t.state.loading & 4) e.flags &= -16777217;
      else if (((e.flags |= 16777216), !Ym(t))) {
        if (Ud()) e.flags |= 8192;
        else throw ((to = Za), Ya);
      }
    }
    function gl(e, t) {
      t !== null && (e.flags |= 4),
        e.flags & 16384 &&
          ((t = e.tag === 22 ? 536870912 : dt()), (e.lanes |= t), (ud |= t));
    }
    function _l(e, t) {
      if (!V)
        switch (e.tailMode) {
          case `visible`:
            break;
          case `collapsed`:
            for (var n = e.tail, r = null; n !== null; )
              n.alternate !== null && (r = n), (n = n.sibling);
            r === null
              ? t || e.tail === null
                ? (e.tail = null)
                : (e.tail.sibling = null)
              : (r.sibling = null);
            break;
          default:
            for (t = e.tail, n = null; t !== null; )
              t.alternate !== null && (n = t), (t = t.sibling);
            n === null ? (e.tail = null) : (n.sibling = null);
        }
    }
    function W(e) {
      var t = e.alternate !== null && e.alternate.child === e.child,
        n = 0,
        r = 0;
      if (t)
        for (var i = e.child; i !== null; )
          (n |= i.lanes | i.childLanes),
            (r |= i.subtreeFlags & 1206910976),
            (r |= i.flags & 1206910976),
            (i.return = e),
            (i = i.sibling);
      else
        for (i = e.child; i !== null; )
          (n |= i.lanes | i.childLanes),
            (r |= i.subtreeFlags),
            (r |= i.flags),
            (i.return = e),
            (i = i.sibling);
      return (e.subtreeFlags |= r), (e.childLanes = n), t;
    }
    function vl(e, t, n) {
      var r = t.pendingProps;
      switch ((ta(t), t.tag)) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
          return W(t), null;
        case 1:
          return W(t), null;
        case 3:
          return (
            (n = t.stateNode),
            (r = null),
            e !== null && (r = e.memoizedState.cache),
            t.memoizedState.cache !== r && (t.flags |= 2048),
            va(Aa),
            Oe(),
            n.pendingContext &&
              ((n.context = n.pendingContext), (n.pendingContext = null)),
            (e === null || e.child === null) &&
              (ua(t)
                ? pl(t)
                : e === null ||
                  (e.memoizedState.isDehydrated && !(t.flags & 256)) ||
                  ((t.flags |= 1024), fa())),
            W(t),
            null
          );
        case 26:
          var i = t.type,
            a = t.memoizedState;
          return (
            e === null
              ? (pl(t),
                a === null ? (W(t), ml(t, i, null, r, n)) : (W(t), hl(t, a)))
              : a
              ? a === e.memoizedState
                ? (W(t), (t.flags &= -16777217))
                : (pl(t), W(t), hl(t, a))
              : ((e = e.memoizedProps),
                e !== r && pl(t),
                W(t),
                ml(t, i, e, r, n)),
            null
          );
        case 27:
          if (
            (Ae(t),
            (n = Te.current),
            (i = t.type),
            e !== null && t.stateNode != null)
          )
            e.memoizedProps !== r && pl(t);
          else {
            if (!r) {
              if (t.stateNode === null) throw Error(s(166));
              return W(t), (t.subtreeFlags &= -33554433), null;
            }
            (e = Ce.current),
              ua(t) ? ca(t, e) : ((e = hm(i, r, n)), (t.stateNode = e), pl(t));
          }
          return W(t), (t.subtreeFlags &= -33554433), null;
        case 5:
          if ((Ae(t), (i = t.type), e !== null && t.stateNode != null))
            e.memoizedProps !== r && pl(t);
          else {
            if (!r) {
              if (t.stateNode === null) throw Error(s(166));
              return W(t), (t.subtreeFlags &= -33554433), null;
            }
            if (((a = Ce.current), ua(t))) ca(t, a);
            else {
              var o = lp(Te.current);
              switch (a) {
                case 1:
                  a = o.createElementNS(`http://www.w3.org/2000/svg`, i);
                  break;
                case 2:
                  a = o.createElementNS(
                    `http://www.w3.org/1998/Math/MathML`,
                    i
                  );
                  break;
                default:
                  switch (i) {
                    case `svg`:
                      a = o.createElementNS(`http://www.w3.org/2000/svg`, i);
                      break;
                    case `math`:
                      a = o.createElementNS(
                        `http://www.w3.org/1998/Math/MathML`,
                        i
                      );
                      break;
                    case `script`:
                      (a = o.createElement(`div`)),
                        (a.innerHTML = `<script><\/script>`),
                        (a = a.removeChild(a.firstChild));
                      break;
                    case `select`:
                      (a =
                        typeof r.is == `string`
                          ? o.createElement(`select`, { is: r.is })
                          : o.createElement(`select`)),
                        r.multiple
                          ? (a.multiple = !0)
                          : r.size && (a.size = r.size);
                      break;
                    default:
                      a =
                        typeof r.is == `string`
                          ? o.createElement(i, { is: r.is })
                          : o.createElement(i);
                  }
              }
              (a[Ct] = t), (a[R] = r);
              a: for (o = t.child; o !== null; ) {
                if (o.tag === 5 || o.tag === 6) a.appendChild(o.stateNode);
                else if (o.tag !== 4 && o.tag !== 27 && o.child !== null) {
                  (o.child.return = o), (o = o.child);
                  continue;
                }
                if (o === t) break a;
                for (; o.sibling === null; ) {
                  if (o.return === null || o.return === t) break a;
                  o = o.return;
                }
                (o.sibling.return = o.return), (o = o.sibling);
              }
              t.stateNode = a;
              a: switch ((np(a, i, r), i)) {
                case `button`:
                case `input`:
                case `select`:
                case `textarea`:
                  r = !!r.autoFocus;
                  break a;
                case `img`:
                  r = !0;
                  break a;
                default:
                  r = !1;
              }
              r && pl(t);
            }
          }
          return (
            W(t),
            (t.subtreeFlags &= -33554433),
            ml(
              t,
              t.type,
              e === null ? null : e.memoizedProps,
              t.pendingProps,
              n
            ),
            null
          );
        case 6:
          if (e && t.stateNode != null) e.memoizedProps !== r && pl(t);
          else {
            if (typeof r != `string` && t.stateNode === null)
              throw Error(s(166));
            if (((e = Te.current), ua(t))) {
              if (
                ((e = t.stateNode),
                (n = t.memoizedProps),
                (r = null),
                (i = ra),
                i !== null)
              )
                switch (i.tag) {
                  case 27:
                  case 5:
                    r = i.memoizedProps;
                }
              (e[Ct] = t),
                (e = !!(
                  e.nodeValue === n ||
                  (r !== null && !0 === r.suppressHydrationWarning) ||
                  ep(e.nodeValue, n)
                )),
                e || sa(t, !0);
            } else
              (e = lp(e).createTextNode(r)), (e[Ct] = t), (t.stateNode = e);
          }
          return W(t), null;
        case 31:
          if (((n = t.memoizedState), e === null || e.memoizedState !== null)) {
            if (((r = ua(t)), n !== null)) {
              if (e === null) {
                if (!r) throw Error(s(318));
                if (
                  ((e = t.memoizedState),
                  (e = e === null ? null : e.dehydrated),
                  !e)
                )
                  throw Error(s(557));
                e[Ct] = t;
              } else
                da(),
                  !(t.flags & 128) && (t.memoizedState = null),
                  (t.flags |= 4);
              W(t), (e = !1);
            } else
              (n = fa()),
                e !== null &&
                  e.memoizedState !== null &&
                  (e.memoizedState.hydrationErrors = n),
                (e = !0);
            if (!e) return t.flags & 256 ? (Io(t), t) : (Io(t), null);
            if (t.flags & 128) throw Error(s(558));
          }
          return W(t), null;
        case 13:
          if (
            ((r = t.memoizedState),
            e === null ||
              (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
          ) {
            if (((i = ua(t)), r !== null && r.dehydrated !== null)) {
              if (e === null) {
                if (!i) throw Error(s(318));
                if (
                  ((i = t.memoizedState),
                  (i = i === null ? null : i.dehydrated),
                  !i)
                )
                  throw Error(s(317));
                i[Ct] = t;
              } else
                da(),
                  !(t.flags & 128) && (t.memoizedState = null),
                  (t.flags |= 4);
              W(t), (i = !1);
            } else
              (i = fa()),
                e !== null &&
                  e.memoizedState !== null &&
                  (e.memoizedState.hydrationErrors = i),
                (i = !0);
            if (!i) return t.flags & 256 ? (Io(t), t) : (Io(t), null);
          }
          return (
            Io(t),
            t.flags & 128
              ? ((t.lanes = n), t)
              : ((n = r !== null),
                (e = e !== null && e.memoizedState !== null),
                n &&
                  ((r = t.child),
                  (i = null),
                  r.alternate !== null &&
                    r.alternate.memoizedState !== null &&
                    r.alternate.memoizedState.cachePool !== null &&
                    (i = r.alternate.memoizedState.cachePool.pool),
                  (a = null),
                  r.memoizedState !== null &&
                    r.memoizedState.cachePool !== null &&
                    (a = r.memoizedState.cachePool.pool),
                  a !== i && (r.flags |= 2048)),
                n !== e && n && (t.child.flags |= 8192),
                gl(t, t.updateQueue),
                W(t),
                null)
          );
        case 4:
          return (
            Oe(),
            e === null && Wf(t.stateNode.containerInfo),
            (t.flags |= 67108864),
            W(t),
            null
          );
        case 10:
          return va(t.type), W(t), null;
        case 19:
          if ((zo(t), (r = t.memoizedState), r === null)) return W(t), null;
          if (((i = !!(t.flags & 128)), (a = r.rendering), a === null)) {
            if (i) _l(r, !1);
            else {
              if (ad !== 0 || (e !== null && e.flags & 128))
                for (e = t.child; e !== null; ) {
                  if (((a = Bo(e)), a !== null)) {
                    for (
                      t.flags |= 128,
                        _l(r, !1),
                        e = a.updateQueue,
                        t.updateQueue = e,
                        gl(t, e),
                        t.subtreeFlags = 0,
                        e = n,
                        n = t.child;
                      n !== null;

                    )
                      Fi(n, e), (n = n.sibling);
                    return (
                      Ro(t, (Lo.current & 1) | 2),
                      V && Qi(t, r.treeForkCount),
                      t.child
                    );
                  }
                  e = e.sibling;
                }
              r.tail !== null &&
                Ve() > gd &&
                ((t.flags |= 128), (i = !0), _l(r, !1), (t.lanes = 4194304));
            }
          } else {
            if (!i) {
              if (((e = Bo(a)), e !== null)) {
                if (
                  ((t.flags |= 128),
                  (i = !0),
                  (e = e.updateQueue),
                  (t.updateQueue = e),
                  gl(t, e),
                  _l(r, !0),
                  r.tail === null &&
                    r.tailMode !== `collapsed` &&
                    r.tailMode !== `visible` &&
                    !a.alternate &&
                    !V)
                )
                  return W(t), null;
              } else
                2 * Ve() - r.renderingStartTime > gd &&
                  n !== 536870912 &&
                  ((t.flags |= 128), (i = !0), _l(r, !1), (t.lanes = 4194304));
            }
            r.isBackwards
              ? ((a.sibling = t.child), (t.child = a))
              : ((e = r.last),
                e === null ? (t.child = a) : (e.sibling = a),
                (r.last = a));
          }
          if (r.tail !== null) {
            e = r.tail;
            a: {
              for (n = e; n !== null; ) {
                if (n.alternate !== null) {
                  n = !1;
                  break a;
                }
                n = n.sibling;
              }
              n = !0;
            }
            return (
              (r.rendering = e),
              (r.tail = e.sibling),
              (r.renderingStartTime = Ve()),
              (e.sibling = null),
              (a = Lo.current),
              (a = i ? (a & 1) | 2 : a & 1),
              r.tailMode === `visible` || r.tailMode === `collapsed` || !n || V
                ? Ro(t, a)
                : ((n = a), F(Ao, t), F(Lo, n), jo === null && (jo = t)),
              V && Qi(t, r.treeForkCount),
              e
            );
          }
          return W(t), null;
        case 22:
        case 23:
          return (
            Io(t),
            ko(),
            (r = t.memoizedState !== null),
            e === null
              ? r && (t.flags |= 8192)
              : (e.memoizedState !== null) !== r && (t.flags |= 8192),
            r
              ? n & 536870912 &&
                !(t.flags & 128) &&
                (W(t), t.subtreeFlags & 6 && (t.flags |= 8192))
              : W(t),
            (n = t.updateQueue),
            n !== null && gl(t, n.retryQueue),
            (n = null),
            e !== null &&
              e.memoizedState !== null &&
              e.memoizedState.cachePool !== null &&
              (n = e.memoizedState.cachePool.pool),
            (r = null),
            t.memoizedState !== null &&
              t.memoizedState.cachePool !== null &&
              (r = t.memoizedState.cachePool.pool),
            r !== n && (t.flags |= 2048),
            e !== null && Se(Wa),
            null
          );
        case 24:
          return (
            (n = null),
            e !== null && (n = e.memoizedState.cache),
            t.memoizedState.cache !== n && (t.flags |= 2048),
            va(Aa),
            W(t),
            null
          );
        case 25:
          return null;
        case 30:
          return (t.flags |= 33554432), W(t), null;
      }
      throw Error(s(156, t.tag));
    }
    function yl(e, t) {
      switch ((ta(t), t.tag)) {
        case 1:
          return (
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 3:
          return (
            va(Aa),
            Oe(),
            (e = t.flags),
            e & 65536 && !(e & 128) ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 26:
        case 27:
        case 5:
          return Ae(t), null;
        case 31:
          if (t.memoizedState !== null) {
            if ((Io(t), t.alternate === null)) throw Error(s(340));
            da();
          }
          return (
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 13:
          if (
            (Io(t), (e = t.memoizedState), e !== null && e.dehydrated !== null)
          ) {
            if (t.alternate === null) throw Error(s(340));
            da();
          }
          return (
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 19:
          return (
            zo(t),
            (e = t.flags),
            e & 65536
              ? ((t.flags = (e & -65537) | 128),
                (e = t.memoizedState),
                e !== null && ((e.rendering = null), (e.tail = null)),
                (t.flags |= 4),
                t)
              : null
          );
        case 4:
          return Oe(), null;
        case 10:
          return va(t.type), null;
        case 22:
        case 23:
          return (
            Io(t),
            ko(),
            e !== null && Se(Wa),
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 24:
          return va(Aa), null;
        case 25:
          return null;
        default:
          return null;
      }
    }
    function bl(e, t) {
      switch ((ta(t), t.tag)) {
        case 3:
          va(Aa), Oe();
          break;
        case 26:
        case 27:
        case 5:
          Ae(t);
          break;
        case 4:
          Oe();
          break;
        case 31:
          t.memoizedState !== null && Io(t);
          break;
        case 13:
          Io(t);
          break;
        case 19:
          zo(t);
          break;
        case 10:
          va(t.type);
          break;
        case 22:
        case 23:
          Io(t), ko(), e !== null && Se(Wa);
          break;
        case 24:
          va(Aa);
      }
    }
    function xl(e, t) {
      try {
        var n = t.updateQueue,
          r = n === null ? null : n.lastEffect;
        if (r !== null) {
          var i = r.next;
          n = i;
          do {
            if ((n.tag & e) === e) {
              r = void 0;
              var a = n.create,
                o = n.inst;
              (r = a()), (o.destroy = r);
            }
            n = n.next;
          } while (n !== i);
        }
      } catch (e) {
        Z(t, t.return, e);
      }
    }
    function Sl(e, t, n) {
      try {
        var r = t.updateQueue,
          i = r === null ? null : r.lastEffect;
        if (i !== null) {
          var a = i.next;
          r = a;
          do {
            if ((r.tag & e) === e) {
              var o = r.inst,
                s = o.destroy;
              if (s !== void 0) {
                (o.destroy = void 0), (i = t);
                var c = n,
                  l = s;
                try {
                  l();
                } catch (e) {
                  Z(i, c, e);
                }
              }
            }
            r = r.next;
          } while (r !== a);
        }
      } catch (e) {
        Z(t, t.return, e);
      }
    }
    function Cl(e) {
      var t = e.updateQueue;
      if (t !== null) {
        var n = e.stateNode;
        try {
          wo(t, n);
        } catch (t) {
          Z(e, e.return, t);
        }
      }
    }
    function wl(e, t, n) {
      (n.props = Sc(e.type, e.memoizedProps)), (n.state = e.memoizedState);
      try {
        n.componentWillUnmount();
      } catch (n) {
        Z(e, t, n);
      }
    }
    function Tl(e, t) {
      try {
        var n = e.ref;
        if (n !== null) {
          switch (e.tag) {
            case 26:
            case 27:
            case 5:
              var r = e.stateNode;
              break;
            case 30:
              var i = e.stateNode,
                a = _i(e.memoizedProps, i);
              (i.ref === null || i.ref.name !== a) && (i.ref = Pp(a)),
                (r = i.ref);
              break;
            case 7:
              if (e.stateNode === null) {
                var o = new Fp(e);
                h(e.child, !1, Qp, o, void 0, void 0), (e.stateNode = o);
              }
              r = e.stateNode;
              break;
            default:
              r = e.stateNode;
          }
          typeof n == `function` ? (e.refCleanup = n(r)) : (n.current = r);
        }
      } catch (n) {
        Z(e, t, n);
      }
    }
    function El(e, t) {
      var n = e.ref,
        r = e.refCleanup;
      if (n !== null) {
        if (typeof r == `function`)
          try {
            r();
          } catch (n) {
            Z(e, t, n);
          } finally {
            (e.refCleanup = null),
              (e = e.alternate),
              e != null && (e.refCleanup = null);
          }
        else if (typeof n == `function`)
          try {
            n(null);
          } catch (n) {
            Z(e, t, n);
          }
        else n.current = null;
      }
    }
    function Dl(e, t) {
      if (
        (e.tag === 5 || e.tag === 27 || e.tag === 6) &&
        e.alternate === null &&
        t !== null
      )
        for (var n = 0; n < t.length; n++) em(e.stateNode, t[n]);
    }
    function Ol(e) {
      for (
        var t = e.return;
        t !== null && (jl(t) && em(e.stateNode, t.stateNode), !Al(t));

      )
        t = t.return;
    }
    function kl(e) {
      for (
        var t = e.return;
        t !== null && (jl(t) && tm(e.stateNode, t.stateNode), !Al(t));

      )
        t = t.return;
    }
    function Al(e) {
      return e.tag === 5 || e.tag === 3 || e.tag === 27;
    }
    function jl(e) {
      return e && e.tag === 7 && e.stateNode !== null;
    }
    function Ml(e) {
      var t = e.type,
        n = e.memoizedProps,
        r = e.stateNode;
      try {
        a: switch (t) {
          case `button`:
          case `input`:
          case `select`:
          case `textarea`:
            n.autoFocus && r.focus();
            break a;
          case `img`:
            n.src ? (r.src = n.src) : n.srcSet && (r.srcset = n.srcSet);
        }
      } catch (t) {
        Z(e, e.return, t);
      }
    }
    function Nl(e, t, n) {
      try {
        var r = e.stateNode;
        ip(r, e.type, n, t), (r[R] = t);
      } catch (t) {
        Z(e, e.return, t);
      }
    }
    function Pl(e) {
      return (
        e.tag === 5 ||
        e.tag === 3 ||
        e.tag === 26 ||
        (e.tag === 27 && Sp(e.type)) ||
        e.tag === 4
      );
    }
    function Fl(e) {
      a: for (;;) {
        for (; e.sibling === null; ) {
          if (e.return === null || Pl(e.return)) return null;
          e = e.return;
        }
        for (
          e.sibling.return = e.return, e = e.sibling;
          e.tag !== 5 && e.tag !== 6 && e.tag !== 18;

        ) {
          if (
            (e.tag === 27 && Sp(e.type)) ||
            e.flags & 2 ||
            e.child === null ||
            e.tag === 4
          )
            continue a;
          (e.child.return = e), (e = e.child);
        }
        if (!(e.flags & 2)) return e.stateNode;
      }
    }
    function Il(e, t, n, r) {
      var i = e.tag;
      if (i === 5 || i === 6)
        (i = e.stateNode),
          t
            ? (n.nodeType === 9
                ? n.body
                : n.nodeName === `HTML`
                ? n.ownerDocument.body
                : n
              ).insertBefore(i, t)
            : ((t =
                n.nodeType === 9
                  ? n.body
                  : n.nodeName === `HTML`
                  ? n.ownerDocument.body
                  : n),
              t.appendChild(i),
              (n = n._reactRootContainer),
              n != null || t.onclick !== null || (t.onclick = vn)),
          Dl(e, r),
          (z = !0);
      else if (
        i !== 4 &&
        (i === 27 &&
          (Dl(e, r), (r = null), Sp(e.type) && ((n = e.stateNode), (t = null))),
        (e = e.child),
        e !== null)
      )
        for (Il(e, t, n, r), e = e.sibling; e !== null; )
          Il(e, t, n, r), (e = e.sibling);
    }
    function Ll(e, t, n, r) {
      var i = e.tag;
      if (i === 5 || i === 6)
        (i = e.stateNode),
          t ? n.insertBefore(i, t) : n.appendChild(i),
          Dl(e, r),
          (z = !0);
      else if (
        i !== 4 &&
        (i === 27 && (Dl(e, r), (r = null), Sp(e.type) && (n = e.stateNode)),
        (e = e.child),
        e !== null)
      )
        for (Ll(e, t, n, r), e = e.sibling; e !== null; )
          Ll(e, t, n, r), (e = e.sibling);
    }
    function Rl(e) {
      var t = e.stateNode,
        n = e.memoizedProps;
      try {
        for (var r = e.type, i = t.attributes; i.length; )
          t.removeAttributeNode(i[0]);
        np(t, r, n), (t[Ct] = e), (t[R] = n);
      } catch (t) {
        Z(e, e.return, t);
      }
    }
    var zl = !1,
      Bl = null;
    function Vl(e) {
      (e.tag === 30 || e.subtreeFlags & 33554432) && (zl = !0);
    }
    var Hl = null;
    function Ul() {
      var e = Hl;
      return (Hl = null), e;
    }
    var Wl = 0;
    function Gl(e, t, n, r, i) {
      return (Wl = 0), Kl(e.child, t, n, r, i);
    }
    function Kl(e, t, n, r, i) {
      for (var a = !1; e !== null; ) {
        if (e.tag === 5) {
          var o = e.stateNode;
          if (r !== null) {
            var s = Op(o);
            r.push(s), s.view && (a = !0);
          } else a || (Op(o).view && (a = !0));
          (zl = !0), Tp(o, Wl === 0 ? t : t + `_` + Wl, n), Wl++;
        } else
          (e.tag === 22 && e.memoizedState !== null) ||
            (e.tag === 30 && i) ||
            (Kl(e.child, t, n, r, i) && (a = !0));
        e = e.sibling;
      }
      return a;
    }
    function ql(e, t) {
      for (; e !== null; )
        e.tag === 5
          ? Ep(e.stateNode, e.memoizedProps)
          : (e.tag === 22 && e.memoizedState !== null) ||
            (e.tag === 30 && t) ||
            ql(e.child, t),
          (e = e.sibling);
    }
    function Jl(e) {
      if (e.subtreeFlags & 18874368)
        for (e = e.child; e !== null; ) {
          if (
            (e.tag !== 22 || e.memoizedState === null) &&
            (Jl(e), e.tag === 30 && e.flags & 18874368 && e.stateNode.paired)
          ) {
            var t = e.memoizedProps;
            if (t.name == null || t.name === `auto`) throw Error(s(544));
            var n = t.name;
            (t = yi(t.default, t.share)),
              t !== `none` && (Gl(e, n, t, null, !1) || ql(e.child, !1));
          }
          e = e.sibling;
        }
    }
    function Yl(e, t) {
      if (e.tag === 30) {
        var n = e.stateNode,
          r = e.memoizedProps,
          i = _i(r, n),
          a = yi(r.default, n.paired ? r.share : r.enter);
        a === `none`
          ? Jl(e)
          : Gl(e, i, a, null, !1)
          ? (Jl(e), n.paired || t || Nd(e, r.onEnter))
          : ql(e.child, !1);
      } else if (e.subtreeFlags & 33554432)
        for (e = e.child; e !== null; ) Yl(e, t), (e = e.sibling);
      else Jl(e);
    }
    function Xl(e) {
      if (Bl !== null && Bl.size !== 0) {
        var t = Bl;
        if (e.subtreeFlags & 18874368)
          for (e = e.child; e !== null; ) {
            if (e.tag !== 22 || e.memoizedState === null) {
              if (e.tag === 30 && e.flags & 18874368) {
                var n = e.memoizedProps,
                  r = n.name;
                if (r != null && r !== `auto`) {
                  var i = t.get(r);
                  if (i !== void 0) {
                    var a = yi(n.default, n.share);
                    if (
                      (a !== `none` &&
                        (Gl(e, r, a, null, !1)
                          ? ((a = e.stateNode),
                            (i.paired = a),
                            (a.paired = i),
                            Nd(e, n.onShare))
                          : ql(e.child, !1)),
                      t.delete(r),
                      t.size === 0)
                    )
                      break;
                  }
                }
              }
              Xl(e);
            }
            e = e.sibling;
          }
      }
    }
    function Zl(e) {
      if (e.tag === 30) {
        var t = e.memoizedProps,
          n = _i(t, e.stateNode),
          r = Bl === null ? void 0 : Bl.get(n),
          i = yi(t.default, r === void 0 ? t.exit : t.share);
        i !== `none` &&
          (Gl(e, n, i, null, !1)
            ? r === void 0
              ? Nd(e, t.onExit)
              : ((i = e.stateNode),
                (r.paired = i),
                (i.paired = r),
                Bl.delete(n),
                Nd(e, t.onShare))
            : ql(e.child, !1)),
          Bl !== null && Xl(e);
      } else if (e.subtreeFlags & 33554432)
        for (e = e.child; e !== null; ) Zl(e), (e = e.sibling);
      else Bl !== null && Xl(e);
    }
    function Ql(e) {
      for (e = e.child; e !== null; ) {
        if (e.tag === 30) {
          var t = e.memoizedProps,
            n = _i(t, e.stateNode);
          (t = yi(t.default, t.update)),
            (e.flags &= -5),
            t !== `none` && Gl(e, n, t, (e.memoizedState = []), !1);
        } else e.subtreeFlags & 33554432 && Ql(e);
        e = e.sibling;
      }
    }
    function $l(e) {
      if (e.subtreeFlags & 18874368)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && e.flags & 18874368) {
              var t = e.stateNode;
              t.paired !== null && ((t.paired = null), ql(e.child, !1));
            }
            $l(e);
          }
          e = e.sibling;
        }
    }
    function eu(e) {
      if (e.tag === 30) (e.stateNode.paired = null), ql(e.child, !1), $l(e);
      else if (e.subtreeFlags & 33554432)
        for (e = e.child; e !== null; ) eu(e), (e = e.sibling);
      else $l(e);
    }
    function tu(e) {
      for (e = e.child; e !== null; )
        e.tag === 30 ? ql(e.child, !1) : e.subtreeFlags & 33554432 && tu(e),
          (e = e.sibling);
    }
    function nu(e, t, n, r, i, a, o) {
      for (var s = !1; t !== null; ) {
        if (t.tag === 5) {
          var c = t.stateNode;
          if (a !== null && Wl < a.length) {
            var l = a[Wl],
              u = Op(c);
            (l.view || u.view) && (s = !0);
            var d;
            if ((d = !(e.flags & 4))) {
              if (u.clip) d = !0;
              else {
                d = l.rect;
                var f = u.rect;
                d =
                  d.y !== f.y ||
                  d.x !== f.x ||
                  d.height !== f.height ||
                  d.width !== f.width;
              }
            }
            d && (e.flags |= 4),
              u.abs
                ? (u = !l.abs)
                : ((l = l.rect),
                  (u = u.rect),
                  (u = l.height !== u.height || l.width !== u.width)),
              u && (e.flags |= 32);
          } else e.flags |= 32;
          e.flags & 4 && Tp(c, Wl === 0 ? n : n + `_` + Wl, i),
            (s && e.flags & 4) ||
              (Hl === null && (Hl = []),
              Hl.push(c, Wl === 0 ? r : r + `_` + Wl, t.memoizedProps)),
            Wl++;
        } else
          (t.tag !== 22 || t.memoizedState === null) &&
            (t.tag === 30 && o
              ? (e.flags |= t.flags & 32)
              : nu(e, t.child, n, r, i, a, o) && (s = !0));
        t = t.sibling;
      }
      return s;
    }
    function ru(e, t) {
      for (e = e.child; e !== null; ) {
        if (e.tag === 30) {
          var n = e.memoizedProps,
            r = e.stateNode,
            i = _i(n, r),
            a = yi(n.default, n.update);
          if (t) {
            r = r.clones;
            var o = r === null ? null : r.map(kp);
          } else (o = e.memoizedState), (e.memoizedState = null);
          r = e;
          var s = e.child;
          (Wl = 0),
            (i = nu(r, s, i, i, a, o, !1)),
            e.flags & 4 && i && (t || Nd(e, n.onUpdate));
        } else e.subtreeFlags & 33554432 && ru(e, t);
        e = e.sibling;
      }
    }
    var iu = !1,
      G = !1,
      au = !1,
      ou = !1,
      su = typeof WeakSet == `function` ? WeakSet : Set,
      cu = null,
      lu = !1,
      uu = !1,
      du = !1,
      fu = !1;
    function pu(e, t, n) {
      if (((e = e.containerInfo), (sp = gh), (e = qr(e)), Jr(e))) {
        if (`selectionStart` in e)
          var r = { start: e.selectionStart, end: e.selectionEnd };
        else
          a: {
            r = ((r = e.ownerDocument) && r.defaultView) || window;
            var i = r.getSelection && r.getSelection();
            if (i && i.rangeCount !== 0) {
              r = i.anchorNode;
              var a = i.anchorOffset,
                o = i.focusNode;
              i = i.focusOffset;
              try {
                r.nodeType, o.nodeType;
              } catch {
                r = null;
                break a;
              }
              var s = 0,
                c = -1,
                l = -1,
                u = 0,
                d = 0,
                f = e,
                p = null;
              b: for (;;) {
                for (
                  var m;
                  f !== r || (a !== 0 && f.nodeType !== 3) || (c = s + a),
                    f !== o || (i !== 0 && f.nodeType !== 3) || (l = s + i),
                    f.nodeType === 3 && (s += f.nodeValue.length),
                    (m = f.firstChild) !== null;

                )
                  (p = f), (f = m);
                for (;;) {
                  if (f === e) break b;
                  if (
                    (p === r && ++u === a && (c = s),
                    p === o && ++d === i && (l = s),
                    (m = f.nextSibling) !== null)
                  )
                    break;
                  (f = p), (p = f.parentNode);
                }
                f = m;
              }
              r = c === -1 || l === -1 ? null : { start: c, end: l };
            } else r = null;
          }
        r ||= { start: 0, end: 0 };
      } else r = null;
      for (
        cp = { focusedElem: e, selectionRange: r },
          gh = !1,
          n = (n & 335544064) === n,
          cu = t,
          t = n ? 9270 : 1024;
        cu !== null;

      ) {
        if (((e = cu), n && ((r = e.deletions), r !== null)))
          for (a = 0; a < r.length; a++) n && Zl(r[a]);
        if (e.alternate === null && e.flags & 2) n && Vl(e), mu(n);
        else {
          if (e.tag === 22) {
            if (((r = e.alternate), e.memoizedState !== null)) {
              r !== null && r.memoizedState === null && n && Zl(r), mu(n);
              continue;
            }
            if (r !== null && r.memoizedState !== null) {
              n && Vl(e), mu(n);
              continue;
            }
          }
          (r = e.child),
            (e.subtreeFlags & t) !== 0 && r !== null
              ? ((r.return = e), (cu = r))
              : (n && Ql(e), mu(n));
        }
      }
      Bl = null;
    }
    function mu(e) {
      for (; cu !== null; ) {
        var t = cu,
          n = e,
          r = t.alternate,
          i = t.flags;
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (i & 1024 && r !== null) {
              (n = void 0), (i = r.memoizedProps), (r = r.memoizedState);
              var a = t.stateNode;
              try {
                var o = Sc(t.type, i);
                (n = a.getSnapshotBeforeUpdate(o, r)),
                  (a.__reactInternalSnapshotBeforeUpdate = n);
              } catch (e) {
                Z(t, t.return, e);
              }
            }
            break;
          case 3:
            if (i & 1024) {
              if (((r = t.stateNode.containerInfo), (n = r.nodeType), n === 9))
                nm(r);
              else if (n === 1)
                switch (r.nodeName) {
                  case `HEAD`:
                  case `HTML`:
                  case `BODY`:
                    nm(r);
                    break;
                  default:
                    r.textContent = ``;
                }
            }
            break;
          case 5:
          case 26:
          case 27:
          case 6:
          case 4:
          case 17:
            break;
          case 30:
            n &&
              r !== null &&
              ((n = _i(r.memoizedProps, r.stateNode)),
              (i = t.memoizedProps),
              (i = yi(i.default, i.update)),
              i !== `none` && Gl(r, n, i, (r.memoizedState = []), !0));
            break;
          default:
            if (i & 1024) throw Error(s(163));
        }
        if (((r = t.sibling), r !== null)) {
          (r.return = t.return), (cu = r);
          break;
        }
        cu = t.return;
      }
    }
    function hu(e, t, n) {
      var r = n.flags;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          Fu(e, n), r & 4 && xl(5, n);
          break;
        case 1:
          if ((Fu(e, n), r & 4)) {
            if (((e = n.stateNode), t === null))
              try {
                e.componentDidMount();
              } catch (e) {
                Z(n, n.return, e);
              }
            else {
              var i = Sc(n.type, t.memoizedProps);
              t = t.memoizedState;
              try {
                e.componentDidUpdate(
                  i,
                  t,
                  e.__reactInternalSnapshotBeforeUpdate
                );
              } catch (e) {
                Z(n, n.return, e);
              }
            }
          }
          r & 64 && Cl(n), r & 512 && Tl(n, n.return);
          break;
        case 3:
          if ((Fu(e, n), r & 64 && ((e = n.updateQueue), e !== null))) {
            if (((t = null), n.child !== null))
              switch (n.child.tag) {
                case 27:
                case 5:
                  t = n.child.stateNode;
                  break;
                case 1:
                  t = n.child.stateNode;
              }
            try {
              wo(e, t);
            } catch (e) {
              Z(n, n.return, e);
            }
          }
          break;
        case 27:
          t === null && r & 4 && Rl(n);
        case 26:
        case 5:
          Fu(e, n), t === null && r & 4 && Ml(n), r & 512 && Tl(n, n.return);
          break;
        case 12:
          Fu(e, n);
          break;
        case 31:
          Fu(e, n), r & 4 && wu(e, n);
          break;
        case 13:
          Fu(e, n),
            r & 4 && Tu(e, n),
            r & 64 &&
              ((e = n.memoizedState),
              e !== null &&
                ((e = e.dehydrated),
                e !== null && ((n = _f.bind(null, n)), cm(e, n))));
          break;
        case 22:
          if (((r = n.memoizedState !== null || iu), !r)) {
            var a = (t !== null && t.memoizedState !== null) || G;
            (t = iu),
              (i = G),
              (iu = r),
              (G = a) && !i
                ? ((r = 2), n.subtreeFlags & 8772 && (r |= 1), Lu(e, n, r))
                : Fu(e, n),
              (iu = t),
              (G = i);
          }
          break;
        case 30:
          Fu(e, n), r & 512 && Tl(n, n.return);
          break;
        case 7:
          r & 512 && Tl(n, n.return);
        default:
          Fu(e, n);
      }
    }
    function gu(e, t) {
      for (e = e.child; e !== null; ) _u(e, t), (e = e.sibling);
    }
    function _u(e, t) {
      switch (e.tag) {
        case 5:
        case 26:
          try {
            var n = e.stateNode;
            if (t) {
              var r = n.style;
              typeof r.setProperty == `function`
                ? r.setProperty(`display`, `none`, `important`)
                : (r.display = `none`);
            } else {
              var i = e.stateNode,
                a = e.memoizedProps.style,
                o = a != null && a.hasOwnProperty(`display`) ? a.display : null;
              i.style.display =
                o == null || typeof o == `boolean` ? `` : (`` + o).trim();
            }
          } catch (t) {
            Z(e, e.return, t);
          }
          vu(e, t);
          break;
        case 6:
          try {
            (e.stateNode.nodeValue = t ? `` : e.memoizedProps), (z = !0);
          } catch (t) {
            Z(e, e.return, t);
          }
          break;
        case 18:
          try {
            var s = e.stateNode;
            t ? wp(s, !0) : wp(e.stateNode, !1);
          } catch (t) {
            Z(e, e.return, t);
          }
          break;
        case 22:
        case 23:
          e.memoizedState === null && gu(e, t);
          break;
        default:
          gu(e, t);
      }
    }
    function vu(e, t) {
      if (e.subtreeFlags & 67108864)
        for (e = e.child; e !== null; ) {
          a: {
            var n = e,
              r = t;
            switch (n.tag) {
              case 4:
                _u(n, r);
                break a;
              case 22:
                n.memoizedState === null && vu(n, r);
                break a;
              default:
                vu(n, r);
            }
          }
          e = e.sibling;
        }
    }
    function yu(e) {
      var t = e.alternate;
      t !== null && ((e.alternate = null), yu(t)),
        (e.child = null),
        (e.deletions = null),
        (e.sibling = null),
        e.tag === 5 && ((t = e.stateNode), t !== null && jt(t)),
        (e.stateNode = null),
        (e.return = null),
        (e.dependencies = null),
        (e.memoizedProps = null),
        (e.memoizedState = null),
        (e.pendingProps = null),
        (e.stateNode = null),
        (e.updateQueue = null);
    }
    var bu = null,
      xu = !1;
    function Su(e, t, n) {
      for (n = n.child; n !== null; ) Cu(e, t, n), (n = n.sibling);
    }
    function Cu(e, t, n) {
      if (Ze && typeof Ze.onCommitFiberUnmount == `function`)
        try {
          Ze.onCommitFiberUnmount(Xe, n);
        } catch {}
      switch (n.tag) {
        case 26:
          G || El(n, t),
            Su(e, t, n),
            n.memoizedState
              ? n.memoizedState.count--
              : n.stateNode &&
                !G &&
                ((n = n.stateNode), n.parentNode.removeChild(n));
          break;
        case 27:
          G || El(n, t), kl(n);
          var r = bu,
            i = xu;
          Sp(n.type) && ((bu = n.stateNode), (xu = !1)),
            Su(e, t, n),
            gm(n.stateNode, n.type, n.memoizedProps),
            (bu = r),
            (xu = i);
          break;
        case 5:
          G || El(n, t), kl(n);
        case 6:
          if (
            (n.tag === 6 && kl(n),
            (r = bu),
            (i = xu),
            (bu = null),
            Su(e, t, n),
            (bu = r),
            (xu = i),
            bu !== null)
          ) {
            if (xu)
              try {
                (bu.nodeType === 9
                  ? bu.body
                  : bu.nodeName === `HTML`
                  ? bu.ownerDocument.body
                  : bu
                ).removeChild(n.stateNode),
                  (z = !0);
              } catch (e) {
                Z(n, t, e);
              }
            else
              try {
                bu.removeChild(n.stateNode), (z = !0);
              } catch (e) {
                Z(n, t, e);
              }
          }
          break;
        case 18:
          bu !== null &&
            (xu
              ? ((e = bu),
                Cp(
                  e.nodeType === 9
                    ? e.body
                    : e.nodeName === `HTML`
                    ? e.ownerDocument.body
                    : e,
                  n.stateNode
                ),
                Hh(e))
              : Cp(bu, n.stateNode));
          break;
        case 4:
          (r = bu),
            (i = xu),
            (bu = n.stateNode.containerInfo),
            (xu = !0),
            Su(e, t, n),
            (bu = r),
            (xu = i);
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          Sl(2, n, t), G || Sl(4, n, t), Su(e, t, n);
          break;
        case 1:
          G ||
            (El(n, t),
            (r = n.stateNode),
            typeof r.componentWillUnmount == `function` && wl(n, t, r)),
            Su(e, t, n);
          break;
        case 21:
          Su(e, t, n);
          break;
        case 22:
          (G = (r = G) || n.memoizedState !== null), Su(e, t, n), (G = r);
          break;
        case 30:
          El(n, t), Su(e, t, n);
          break;
        case 7:
          G || El(n, t), Su(e, t, n);
          break;
        default:
          Su(e, t, n);
      }
    }
    function wu(e, t) {
      if (
        t.memoizedState === null &&
        ((e = t.alternate), e !== null && ((e = e.memoizedState), e !== null))
      ) {
        e = e.dehydrated;
        try {
          Hh(e);
        } catch (e) {
          Z(t, t.return, e);
        }
      }
    }
    function Tu(e, t) {
      if (
        t.memoizedState === null &&
        ((e = t.alternate),
        e !== null &&
          ((e = e.memoizedState),
          e !== null && ((e = e.dehydrated), e !== null)))
      )
        try {
          Hh(e);
        } catch (e) {
          Z(t, t.return, e);
        }
    }
    function Eu(e) {
      switch (e.tag) {
        case 31:
        case 13:
        case 19:
          var t = e.stateNode;
          return t === null && (t = e.stateNode = new su()), t;
        case 22:
          return (
            (e = e.stateNode),
            (t = e._retryCache),
            t === null && (t = e._retryCache = new su()),
            t
          );
        default:
          throw Error(s(435, e.tag));
      }
    }
    function Du(e, t) {
      var n = Eu(e);
      t.forEach(function (t) {
        if (!n.has(t)) {
          n.add(t);
          var r = vf.bind(null, e, t);
          t.then(r, r);
        }
      });
    }
    function Ou(e, t, n) {
      var r = t.deletions;
      if (r !== null)
        for (var i = 0; i < r.length; i++) {
          var a = r[i],
            o = e,
            c = t,
            l = c;
          a: for (; l !== null; ) {
            switch (l.tag) {
              case 27:
                if (Sp(l.type)) {
                  (bu = l.stateNode), (xu = !1);
                  break a;
                }
                break;
              case 5:
                (bu = l.stateNode), (xu = !1);
                break a;
              case 3:
              case 4:
                (bu = l.stateNode.containerInfo), (xu = !0);
                break a;
            }
            l = l.return;
          }
          if (bu === null) throw Error(s(160));
          Cu(o, c, a),
            (bu = null),
            (xu = !1),
            (o = a.alternate),
            o !== null && (o.return = null),
            (a.return = null);
        }
      if (t.subtreeFlags & 13886)
        for (t = t.child; t !== null; ) Au(t, e, n), (t = t.sibling);
    }
    var ku = null;
    function Au(e, t, n) {
      var r = e.alternate,
        i = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          if (
            i & 4 &&
            ((r = e.updateQueue),
            (r = r === null ? null : r.events),
            r !== null)
          )
            for (var a = 0; a < r.length; a++) {
              var o = r[a];
              o.ref.impl = o.nextImpl;
            }
          Ou(t, e, n),
            ju(e),
            i & 4 && (Sl(3, e, e.return), xl(3, e), Sl(5, e, e.return));
          break;
        case 1:
          Ou(t, e, n),
            ju(e),
            i & 512 && (G || r === null || El(r, r.return)),
            i & 64 &&
              iu &&
              ((e = e.updateQueue),
              e !== null &&
                ((t = e.callbacks),
                t !== null &&
                  ((n = e.shared.hiddenCallbacks),
                  (e.shared.hiddenCallbacks = n === null ? t : n.concat(t)))));
          break;
        case 26:
          if (
            ((a = ku),
            Ou(t, e, n),
            ju(e),
            i & 512 && (G || r === null || El(r, r.return)),
            i & 4)
          ) {
            if (
              ((i = r === null ? null : r.memoizedState),
              (n = e.memoizedState),
              r === null)
            ) {
              if (n === null) {
                if (e.stateNode === null) {
                  if (iu)
                    e.stateNode = fp(
                      e.type,
                      e.memoizedProps,
                      t.containerInfo,
                      e
                    );
                  else {
                    a: {
                      (t = e.type),
                        (n = e.memoizedProps),
                        (i = a.ownerDocument || a);
                      b: switch (t) {
                        case `title`:
                          (r = i.getElementsByTagName(`title`)[0]),
                            (!r ||
                              r[kt] ||
                              r[Ct] ||
                              r.namespaceURI === `http://www.w3.org/2000/svg` ||
                              r.hasAttribute(`itemprop`)) &&
                              ((r = i.createElement(t)),
                              i.head.insertBefore(
                                r,
                                i.querySelector(`head > title`)
                              )),
                            np(r, t, n),
                            (r[Ct] = e),
                            It(r),
                            (t = r);
                          break a;
                        case `link`:
                          if (
                            (a = Gm(`link`, `href`, i).get(t + (n.href || ``)))
                          ) {
                            for (o = 0; o < a.length; o++)
                              if (
                                ((r = a[o]),
                                r.getAttribute(`href`) ===
                                  (n.href == null || n.href === ``
                                    ? null
                                    : n.href) &&
                                  r.getAttribute(`rel`) ===
                                    (n.rel == null ? null : n.rel) &&
                                  r.getAttribute(`title`) ===
                                    (n.title == null ? null : n.title) &&
                                  r.getAttribute(`crossorigin`) ===
                                    (n.crossOrigin == null
                                      ? null
                                      : n.crossOrigin))
                              ) {
                                a.splice(o, 1);
                                break b;
                              }
                          }
                          (r = i.createElement(t)),
                            np(r, t, n),
                            i.head.appendChild(r);
                          break;
                        case `meta`:
                          if (
                            (a = Gm(`meta`, `content`, i).get(
                              t + (n.content || ``)
                            ))
                          ) {
                            for (o = 0; o < a.length; o++)
                              if (
                                ((r = a[o]),
                                r.getAttribute(`content`) ===
                                  (n.content == null ? null : `` + n.content) &&
                                  r.getAttribute(`name`) ===
                                    (n.name == null ? null : n.name) &&
                                  r.getAttribute(`property`) ===
                                    (n.property == null ? null : n.property) &&
                                  r.getAttribute(`http-equiv`) ===
                                    (n.httpEquiv == null
                                      ? null
                                      : n.httpEquiv) &&
                                  r.getAttribute(`charset`) ===
                                    (n.charSet == null ? null : n.charSet))
                              ) {
                                a.splice(o, 1);
                                break b;
                              }
                          }
                          (r = i.createElement(t)),
                            np(r, t, n),
                            i.head.appendChild(r);
                          break;
                        default:
                          throw Error(s(468, t));
                      }
                      (r[Ct] = e), It(r), (t = r);
                    }
                    e.stateNode = t;
                  }
                } else iu || Km(a, e.type, e.stateNode);
              } else e.stateNode = Bm(a, n, e.memoizedProps);
            } else
              i === n
                ? n === null &&
                  e.stateNode !== null &&
                  Nl(e, e.memoizedProps, r.memoizedProps)
                : (i === null
                    ? ((t = r.stateNode),
                      t === null || G || t.parentNode.removeChild(t))
                    : i.count--,
                  n === null
                    ? iu || Km(a, e.type, e.stateNode)
                    : Bm(a, n, e.memoizedProps));
          }
          break;
        case 27:
          Ou(t, e, n),
            ju(e),
            i & 512 && (G || r === null || El(r, r.return)),
            r !== null && i & 4 && Nl(e, e.memoizedProps, r.memoizedProps);
          break;
        case 5:
          if (
            ((a = au),
            (au = !1),
            Ou(t, e, n),
            (au = a),
            ju(e),
            i & 512 && (G || r === null || El(r, r.return)),
            e.flags & 32)
          ) {
            t = e.stateNode;
            try {
              un(t, ``), (z = !0);
            } catch (t) {
              Z(e, e.return, t);
            }
          }
          i & 4 &&
            e.stateNode != null &&
            ((t = e.memoizedProps), Nl(e, t, r === null ? t : r.memoizedProps)),
            i & 1024 && (ou = !0);
          break;
        case 6:
          if ((Ou(t, e, n), ju(e), i & 4)) {
            if (e.stateNode === null) throw Error(s(162));
            (t = e.memoizedProps), (n = e.stateNode);
            try {
              (n.nodeValue = t), (z = !0);
            } catch (t) {
              Z(e, e.return, t);
            }
          }
          break;
        case 3:
          if (
            ((z = !1),
            (Wm = null),
            (a = ku),
            (ku = bm(t.containerInfo)),
            Ou(t, e, n),
            (ku = a),
            ju(e),
            i & 4 && r !== null && r.memoizedState.isDehydrated)
          )
            try {
              Hh(t.containerInfo);
            } catch (t) {
              Z(e, e.return, t);
            }
          ou && ((ou = !1), Mu(e)), (z = !1);
          break;
        case 4:
          (i = au),
            (au = iu),
            (r = Kt()),
            (a = ku),
            (ku = bm(e.stateNode.containerInfo)),
            Ou(t, e, n),
            ju(e),
            (ku = a),
            z && uu && (du = !0),
            (z = r),
            (au = i);
          break;
        case 12:
          Ou(t, e, n), ju(e);
          break;
        case 31:
          Ou(t, e, n),
            ju(e),
            i & 4 &&
              ((t = e.updateQueue),
              t !== null && ((e.updateQueue = null), Du(e, t)));
          break;
        case 13:
          Ou(t, e, n),
            ju(e),
            e.child.flags & 8192 &&
              (e.memoizedState !== null) !=
                (r !== null && r.memoizedState !== null) &&
              (md = Ve()),
            i & 4 &&
              ((t = e.updateQueue),
              t !== null && ((e.updateQueue = null), Du(e, t)));
          break;
        case 22:
          (a = e.memoizedState !== null),
            (o = r !== null && r.memoizedState !== null);
          var c = iu,
            l = G,
            u = au;
          (iu = c || a),
            (au = u || a),
            (G = l || o),
            Ou(t, e, n),
            (G = l),
            (au = u),
            (iu = c),
            ju(e),
            i & 8192 &&
              ((t = e.stateNode),
              (t._visibility = a ? t._visibility & -2 : t._visibility | 1),
              !a ||
                r === null ||
                o ||
                iu ||
                G ||
                ((t = o || G),
                (n = iu),
                (r = G),
                (iu = a || iu),
                (G = t),
                Iu(e, 2),
                (iu = n),
                (G = r)),
              (!a && au) || gu(e, a)),
            i & 4 &&
              ((t = e.updateQueue),
              t !== null &&
                ((n = t.retryQueue),
                n !== null && ((t.retryQueue = null), Du(e, n))));
          break;
        case 19:
          Ou(t, e, n),
            ju(e),
            i & 4 &&
              ((t = e.updateQueue),
              t !== null && ((e.updateQueue = null), Du(e, t)));
          break;
        case 30:
          i & 512 && (G || r === null || El(r, r.return)),
            (i = Kt()),
            (a = uu),
            (o = (n & 335544064) === n),
            (c = e.memoizedProps),
            (uu = o && yi(c.default, c.update) !== `none`),
            Ou(t, e, n),
            ju(e),
            o && r !== null && z && (e.flags |= 4),
            (uu = a),
            (z = i);
          break;
        case 21:
          break;
        case 7:
          i & 512 && (G || r === null || El(r, r.return)),
            r && r.stateNode !== null && (r.stateNode._fragmentFiber = e);
        default:
          Ou(t, e, n), ju(e);
      }
    }
    function ju(e) {
      var t = e.flags;
      if (t & 2) {
        try {
          for (var n, r = e.return; r !== null; ) {
            if (Pl(r)) {
              n = r;
              break;
            }
            r = r.return;
          }
          r = null;
          for (var i = e.return; i !== null; ) {
            if (jl(i)) {
              var a = i.stateNode;
              r === null ? (r = [a]) : r.push(a);
            }
            if (Al(i)) break;
            i = i.return;
          }
          var o = r;
          if (n == null) throw Error(s(160));
          switch (n.tag) {
            case 27:
              var c = n.stateNode;
              Ll(e, Fl(e), c, o);
              break;
            case 5:
              var l = n.stateNode;
              n.flags & 32 && (un(l, ``), (n.flags &= -33)), Ll(e, Fl(e), l, o);
              break;
            case 3:
            case 4:
              var u = n.stateNode.containerInfo;
              Il(e, Fl(e), u, o);
              break;
            default:
              throw Error(s(161));
          }
        } catch (t) {
          Z(e, e.return, t);
        }
        e.flags &= -3;
      }
      t & 4096 && (e.flags &= -4097);
    }
    function Mu(e) {
      if (e.subtreeFlags & 1024)
        for (e = e.child; e !== null; ) {
          var t = e;
          Mu(t),
            t.tag === 5 &&
              t.flags & 1024 &&
              ((t = t.stateNode), (gh = !0), t.reset(), (gh = !1)),
            (e = e.sibling);
        }
    }
    function Nu(e, t) {
      if (t.subtreeFlags & 9270)
        for (t = t.child; t !== null; ) Pu(t, e), (t = t.sibling);
      else ru(t, !1);
    }
    function Pu(e, t) {
      var n = e.alternate;
      if (n === null) Yl(e, !1);
      else
        switch (e.tag) {
          case 3:
            if (((fu = lu = !1), Ul(), Nu(t, e), !lu && !du)) {
              if (((e = Hl), e !== null))
                for (var r = 0; r < e.length; r += 3) {
                  n = e[r];
                  var i = e[r + 1];
                  Ep(n, e[r + 2]),
                    (n = n.ownerDocument.documentElement),
                    n !== null &&
                      n.animate(
                        { opacity: [0, 0], pointerEvents: [`none`, `none`] },
                        {
                          duration: 0,
                          fill: `forwards`,
                          pseudoElement: `::view-transition-group(` + i + `)`,
                        }
                      );
                }
              (e = t.containerInfo),
                (e =
                  e.nodeType === 9
                    ? e.documentElement
                    : e.ownerDocument.documentElement),
                e !== null &&
                  e.style.viewTransitionName === `` &&
                  ((e.style.viewTransitionName = `none`),
                  e.animate(
                    { opacity: [0, 0], pointerEvents: [`none`, `none`] },
                    {
                      duration: 0,
                      fill: `forwards`,
                      pseudoElement: `::view-transition-group(root)`,
                    }
                  ),
                  e.animate(
                    { width: [0, 0], height: [0, 0] },
                    {
                      duration: 0,
                      fill: `forwards`,
                      pseudoElement: `::view-transition`,
                    }
                  )),
                (fu = !0);
            }
            Hl = null;
            break;
          case 5:
            Nu(t, e);
            break;
          case 4:
            (r = lu), (lu = !1), Nu(t, e), lu && (du = !0), (lu = r);
            break;
          case 22:
            e.memoizedState === null &&
              (n.memoizedState === null ? Nu(t, e) : Yl(e, !1));
            break;
          case 30:
            (r = lu), (i = Ul()), (lu = !1), Nu(t, e), lu && (e.flags |= 4);
            var a = e.memoizedProps,
              o = e.stateNode;
            (t = _i(a, o)), (o = _i(n.memoizedProps, o));
            var s = yi(a.default, a.update);
            s === `none`
              ? (t = !1)
              : ((a = n.memoizedState),
                (n.memoizedState = null),
                (n = e.child),
                (Wl = 0),
                (t = nu(e, n, t, o, s, a, !0)),
                Wl !== (a === null ? 0 : a.length) && (e.flags |= 32)),
              e.flags & 4 && t
                ? (Nd(e, e.memoizedProps.onUpdate), (Hl = i))
                : i !== null && (i.push.apply(i, Hl), (Hl = i)),
              (lu = e.flags & 32 ? !0 : r);
            break;
          default:
            Nu(t, e);
        }
    }
    function Fu(e, t) {
      if (t.subtreeFlags & 8772)
        for (t = t.child; t !== null; ) hu(e, t.alternate, t), (t = t.sibling);
    }
    function Iu(e, t) {
      for (e = e.child; e !== null; ) {
        var n = e,
          r = t;
        switch (n.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            Sl(4, n, n.return), Iu(n, r);
            break;
          case 1:
            El(n, n.return);
            var i = n.stateNode;
            typeof i.componentWillUnmount == `function` && wl(n, n.return, i),
              Iu(n, r);
            break;
          case 27:
            r & 2 && gm(n.stateNode, n.type, n.memoizedProps);
          case 5:
            El(n, n.return), (n.tag !== 5 && n.tag !== 27) || kl(n), Iu(n, r);
            break;
          case 6:
            kl(n);
            break;
          case 26:
            El(n, n.return),
              (i = n.stateNode),
              n.memoizedState !== null ||
                i === null ||
                G ||
                i.parentNode.removeChild(i),
              Iu(n, r);
            break;
          case 22:
            n.memoizedState === null && Iu(n, r);
            break;
          case 30:
            El(n, n.return), Iu(n, r);
            break;
          case 7:
            El(n, n.return);
          default:
            Iu(n, r);
        }
        e = e.sibling;
      }
    }
    function Lu(e, t, n) {
      for (n = t.subtreeFlags & 8772 ? n : n & -2, t = t.child; t !== null; ) {
        var r = t.alternate,
          i = e,
          a = t,
          o = a.flags,
          s = !!(n & 1);
        switch (a.tag) {
          case 0:
          case 11:
          case 15:
            Lu(i, a, n), xl(4, a);
            break;
          case 1:
            if (
              (Lu(i, a, n),
              (r = a),
              (i = r.stateNode),
              typeof i.componentDidMount == `function`)
            )
              try {
                i.componentDidMount();
              } catch (e) {
                Z(r, r.return, e);
              }
            if (((r = a), (i = r.updateQueue), i !== null)) {
              var c = r.stateNode;
              try {
                var l = i.shared.hiddenCallbacks;
                if (l !== null)
                  for (
                    i.shared.hiddenCallbacks = null, i = 0;
                    i < l.length;
                    i++
                  )
                    Co(l[i], c);
              } catch (e) {
                Z(r, r.return, e);
              }
            }
            s && o & 64 && Cl(a), Tl(a, a.return);
            break;
          case 27:
            n & 2 && Rl(a);
          case 5:
            (a.tag !== 5 && a.tag !== 27) || Ol(a),
              Lu(i, a, n),
              s && r === null && o & 4 && Ml(a),
              Tl(a, a.return);
            break;
          case 6:
            Ol(a);
            break;
          case 26:
            (c = a.stateNode),
              a.memoizedState !== null ||
                c === null ||
                iu ||
                Km(bm(c.ownerDocument), a.type, c),
              Lu(i, a, n),
              s && r === null && o & 4 && Ml(a),
              Tl(a, a.return);
            break;
          case 12:
            Lu(i, a, n);
            break;
          case 31:
            Lu(i, a, n), s && o & 4 && wu(i, a);
            break;
          case 13:
            Lu(i, a, n), s && o & 4 && Tu(i, a);
            break;
          case 22:
            a.memoizedState === null && Lu(i, a, n), Tl(a, a.return);
            break;
          case 30:
            Lu(i, a, n), Tl(a, a.return);
            break;
          case 7:
            Tl(a, a.return);
          default:
            Lu(i, a, n);
        }
        t = t.sibling;
      }
    }
    function Ru(e, t) {
      var n = null;
      e !== null &&
        e.memoizedState !== null &&
        e.memoizedState.cachePool !== null &&
        (n = e.memoizedState.cachePool.pool),
        (e = null),
        t.memoizedState !== null &&
          t.memoizedState.cachePool !== null &&
          (e = t.memoizedState.cachePool.pool),
        e !== n && (e != null && e.refCount++, n != null && Ma(n));
    }
    function zu(e, t) {
      (e = null),
        t.alternate !== null && (e = t.alternate.memoizedState.cache),
        (t = t.memoizedState.cache),
        t !== e && (t.refCount++, e != null && Ma(e));
    }
    function Bu(e, t, n, r) {
      var i = (n & 335544064) === n;
      if (t.subtreeFlags & (i ? 10262 : 10256))
        for (t = t.child; t !== null; ) Vu(e, t, n, r), (t = t.sibling);
      else i && tu(t);
    }
    function Vu(e, t, n, r) {
      var i = (n & 335544064) === n;
      i &&
        t.alternate === null &&
        t.return !== null &&
        t.return.alternate !== null &&
        eu(t);
      var a = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          Bu(e, t, n, r), a & 2048 && xl(9, t);
          break;
        case 1:
          Bu(e, t, n, r);
          break;
        case 3:
          Bu(e, t, n, r),
            i &&
              fu &&
              ((e = e.containerInfo),
              (e =
                e.nodeType === 9
                  ? e.body
                  : e.nodeName === `HTML`
                  ? e.ownerDocument.body
                  : e),
              e.style.viewTransitionName === `root` &&
                (e.style.viewTransitionName = ``),
              (e = e.ownerDocument.documentElement),
              e !== null &&
                e.style.viewTransitionName === `none` &&
                (e.style.viewTransitionName = ``)),
            a & 2048 &&
              ((a = null),
              t.alternate !== null && (a = t.alternate.memoizedState.cache),
              (t = t.memoizedState.cache),
              t !== a && (t.refCount++, a != null && Ma(a)));
          break;
        case 12:
          if (a & 2048) {
            Bu(e, t, n, r), (a = t.stateNode);
            try {
              var o = t.memoizedProps,
                s = o.id,
                c = o.onPostCommit;
              typeof c == `function` &&
                c(
                  s,
                  t.alternate === null ? `mount` : `update`,
                  a.passiveEffectDuration,
                  -0
                );
            } catch (e) {
              Z(t, t.return, e);
            }
          } else Bu(e, t, n, r);
          break;
        case 31:
          Bu(e, t, n, r);
          break;
        case 13:
          Bu(e, t, n, r);
          break;
        case 23:
          break;
        case 22:
          (o = t.stateNode),
            (s = t.alternate),
            t.memoizedState === null
              ? (i && s !== null && s.memoizedState !== null && eu(t),
                o._visibility & 2
                  ? Bu(e, t, n, r)
                  : ((o._visibility |= 2),
                    Hu(e, t, n, r, !!(t.subtreeFlags & 10256) || !1)))
              : (i && s !== null && s.memoizedState === null && eu(s),
                o._visibility & 2 ? Bu(e, t, n, r) : Uu(e, t)),
            a & 2048 && Ru(s, t);
          break;
        case 24:
          Bu(e, t, n, r), a & 2048 && zu(t.alternate, t);
          break;
        case 30:
          i &&
            ((a = t.alternate),
            a !== null && (ql(a.child, !0), ql(t.child, !0))),
            Bu(e, t, n, r);
          break;
        default:
          Bu(e, t, n, r);
      }
    }
    function Hu(e, t, n, r, i) {
      for (i &&= !!(t.subtreeFlags & 10256) || !1, t = t.child; t !== null; ) {
        var a = e,
          o = t,
          s = n,
          c = r,
          l = o.flags;
        switch (o.tag) {
          case 0:
          case 11:
          case 15:
            Hu(a, o, s, c, i), xl(8, o);
            break;
          case 23:
            break;
          case 22:
            var u = o.stateNode;
            o.memoizedState === null
              ? ((u._visibility |= 2), Hu(a, o, s, c, i))
              : u._visibility & 2
              ? Hu(a, o, s, c, i)
              : Uu(a, o),
              i && l & 2048 && Ru(o.alternate, o);
            break;
          case 24:
            Hu(a, o, s, c, i), i && l & 2048 && zu(o.alternate, o);
            break;
          default:
            Hu(a, o, s, c, i);
        }
        t = t.sibling;
      }
    }
    function Uu(e, t) {
      if (t.subtreeFlags & 10256)
        for (t = t.child; t !== null; ) {
          var n = e,
            r = t,
            i = r.flags;
          switch (r.tag) {
            case 22:
              Uu(n, r), i & 2048 && Ru(r.alternate, r);
              break;
            case 24:
              Uu(n, r), i & 2048 && zu(r.alternate, r);
              break;
            default:
              Uu(n, r);
          }
          t = t.sibling;
        }
    }
    var Wu = 8192;
    function Gu(e, t, n) {
      if (e.subtreeFlags & Wu)
        for (e = e.child; e !== null; ) Ku(e, t, n), (e = e.sibling);
    }
    function Ku(e, t, n) {
      switch (e.tag) {
        case 26:
          Gu(e, t, n),
            e.flags & Wu &&
              (e.memoizedState === null
                ? ((e = e.stateNode), (t & 335544128) === t && Zm(n, e))
                : Qm(n, ku, e.memoizedState, e.memoizedProps));
          break;
        case 5:
          Gu(e, t, n),
            e.flags & Wu &&
              ((e = e.stateNode), (t & 335544128) === t && Zm(n, e));
          break;
        case 3:
        case 4:
          var r = ku;
          (ku = bm(e.stateNode.containerInfo)), Gu(e, t, n), (ku = r);
          break;
        case 22:
          e.memoizedState === null &&
            ((r = e.alternate),
            r !== null && r.memoizedState !== null
              ? ((r = Wu), (Wu = 16777216), Gu(e, t, n), (Wu = r))
              : Gu(e, t, n));
          break;
        case 30:
          if (
            (e.flags & Wu) !== 0 &&
            ((r = e.memoizedProps.name), r != null && r !== `auto`)
          ) {
            var i = e.stateNode;
            (i.paired = null), Bl === null && (Bl = new Map()), Bl.set(r, i);
          }
          Gu(e, t, n);
          break;
        default:
          Gu(e, t, n);
      }
    }
    function qu(e) {
      var t = e.alternate;
      if (t !== null && ((e = t.child), e !== null)) {
        t.child = null;
        do (t = e.sibling), (e.sibling = null), (e = t);
        while (e !== null);
      }
    }
    function Ju(e) {
      var t = e.deletions;
      if (e.flags & 16) {
        if (t !== null)
          for (var n = 0; n < t.length; n++) {
            var r = t[n];
            (cu = r), Zu(r, e);
          }
        qu(e);
      }
      if (e.subtreeFlags & 10256)
        for (e = e.child; e !== null; ) Yu(e), (e = e.sibling);
    }
    function Yu(e) {
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          Ju(e), e.flags & 2048 && Sl(9, e, e.return);
          break;
        case 3:
          Ju(e);
          break;
        case 12:
          Ju(e);
          break;
        case 22:
          var t = e.stateNode;
          e.memoizedState !== null &&
          t._visibility & 2 &&
          (e.return === null || e.return.tag !== 13)
            ? ((t._visibility &= -3), Xu(e))
            : Ju(e);
          break;
        default:
          Ju(e);
      }
    }
    function Xu(e) {
      var t = e.deletions;
      if (e.flags & 16) {
        if (t !== null)
          for (var n = 0; n < t.length; n++) {
            var r = t[n];
            (cu = r), Zu(r, e);
          }
        qu(e);
      }
      for (e = e.child; e !== null; ) {
        switch (((t = e), t.tag)) {
          case 0:
          case 11:
          case 15:
            Sl(8, t, t.return), Xu(t);
            break;
          case 22:
            (n = t.stateNode),
              n._visibility & 2 && ((n._visibility &= -3), Xu(t));
            break;
          default:
            Xu(t);
        }
        e = e.sibling;
      }
    }
    function Zu(e, t) {
      for (; cu !== null; ) {
        var n = cu;
        switch (n.tag) {
          case 0:
          case 11:
          case 15:
            Sl(8, n, t);
            break;
          case 23:
          case 22:
            if (
              n.memoizedState !== null &&
              n.memoizedState.cachePool !== null
            ) {
              var r = n.memoizedState.cachePool.pool;
              r != null && r.refCount++;
            }
            break;
          case 24:
            Ma(n.memoizedState.cache);
        }
        if (((r = n.child), r !== null)) (r.return = n), (cu = r);
        else
          a: for (n = e; cu !== null; ) {
            r = cu;
            var i = r.sibling,
              a = r.return;
            if ((yu(r), r === n)) {
              cu = null;
              break a;
            }
            if (i !== null) {
              (i.return = a), (cu = i);
              break a;
            }
            cu = a;
          }
      }
    }
    var Qu = {
        getCacheForType: function (e) {
          var t = wa(Aa),
            n = t.data.get(e);
          return n === void 0 && ((n = e()), t.data.set(e, n)), n;
        },
        cacheSignal: function () {
          return wa(Aa).controller.signal;
        },
      },
      $u = typeof WeakMap == `function` ? WeakMap : Map,
      K = 0,
      q = null,
      J = null,
      Y = 0,
      X = 0,
      ed = null,
      td = !1,
      nd = !1,
      rd = !1,
      id = 0,
      ad = 0,
      od = 0,
      sd = 0,
      cd = 0,
      ld = 0,
      ud = 0,
      dd = null,
      fd = null,
      pd = !1,
      md = 0,
      hd = 0,
      gd = 1 / 0,
      _d = null,
      vd = null,
      yd = 0,
      bd = null,
      xd = null,
      Sd = 0,
      Cd = 0,
      wd = null,
      Td = null,
      Ed = null,
      Dd = null,
      Od = null,
      kd = 0,
      Ad = null;
    function jd() {
      return K & 2 && Y !== 0 ? Y & -Y : N.T === null ? bt() : Pf();
    }
    function Md() {
      if (ld === 0) {
        if (!(Y & 536870912) || V) {
          var e = it;
          (it <<= 1), !(it & 3932160) && (it = 262144), (ld = e);
        } else ld = 536870912;
      }
      return (e = Ao.current), e !== null && (e.flags |= 32), ld;
    }
    function Nd(e, t) {
      if (t != null) {
        var n = e.stateNode,
          r = n.ref;
        r === null && (r = n.ref = Pp(_i(e.memoizedProps, n))),
          Dd === null && (Dd = []),
          Dd.push(t.bind(null, r));
      }
    }
    function Pd(e, t, n) {
      ((e === q && (X === 2 || X === 9)) || e.cancelPendingCommit !== null) &&
        (Vd(e, 0), Rd(e, Y, ld, !1)),
        pt(e, n),
        (K & 2 && e === q) ||
          (e === q && (!(K & 2) && (sd |= n), ad === 4 && Rd(e, Y, ld, !1)),
          Ef(e));
    }
    function Fd(e, t, n) {
      if (K & 6) throw Error(s(327));
      var r = (!n && !(t & 127) && (t & e.expiredLanes) === 0) || ct(e, t),
        i = r ? Yd(e, t) : qd(e, t, !0),
        a = r;
      do {
        if (i === 0) {
          nd && !r && Rd(e, t, 0, !1);
          break;
        }
        if (((n = e.current.alternate), a && !Ld(n)))
          (i = qd(e, t, !1)), (a = !1);
        else {
          if (i === 2) {
            if (((a = t), e.errorRecoveryDisabledLanes & a)) var o = 0;
            else
              (o = e.pendingLanes & -536870913),
                (o = o === 0 ? (o & 536870912 ? 536870912 : 0) : o);
            if (o !== 0) {
              t = o;
              a: {
                var c = e;
                i = dd;
                var l = c.current.memoizedState.isDehydrated;
                if (
                  (l && (Vd(c, o).flags |= 256),
                  (o = qd(c, o, !1)),
                  o !== 2 && o !== 6)
                ) {
                  if (rd && !l) {
                    (c.errorRecoveryDisabledLanes |= a), (sd |= a), (i = 4);
                    break a;
                  }
                  (a = fd),
                    (fd = i),
                    a !== null &&
                      (fd === null ? (fd = a) : fd.push.apply(fd, a));
                }
                i = o;
              }
              if (((a = !1), i !== 2)) continue;
            }
          }
          if (i === 1) {
            Vd(e, 0), Rd(e, t, 0, !0);
            break;
          }
          a: {
            switch (((r = e), (a = i), a)) {
              case 0:
              case 1:
                throw Error(s(345));
              case 4:
                if ((t & 4194048) !== t && (t & 62914560) !== t) break;
              case 6:
                Rd(r, t, ld, !td);
                break a;
              case 2:
                fd = null;
                break;
              case 3:
              case 5:
                break;
              default:
                throw Error(s(329));
            }
            if ((t & 62914560) === t && ((i = md + 300 - Ve()), 10 < i)) {
              if ((Rd(r, t, ld, !td), st(r, 0, !0) !== 0)) break a;
              (Sd = t),
                (r.timeoutHandle = gp(
                  Id.bind(
                    null,
                    r,
                    n,
                    fd,
                    _d,
                    pd,
                    t,
                    ld,
                    sd,
                    ud,
                    td,
                    a,
                    `Throttled`,
                    -0,
                    0
                  ),
                  i
                ));
              break a;
            }
            Id(r, n, fd, _d, pd, t, ld, sd, ud, td, a, null, -0, 0);
          }
          break;
        }
      } while (1);
      Ef(e);
    }
    function Id(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
      e.timeoutHandle = -1;
      var m = t.subtreeFlags,
        h = (a & 335544064) === a;
      (d = null),
        (h || m & 8192 || (m & 16785408) == 16785408) &&
        ((d = {
          stylesheets: null,
          count: 0,
          imgCount: 0,
          imgBytes: 0,
          suspenseyImages: [],
          waitingForImages: !0,
          waitingForViewTransition: !1,
          unsuspend: vn,
        }),
        (Bl = null),
        Ku(t, a, d),
        h &&
          ((m = d),
          (h = e.containerInfo),
          (h = (h.nodeType === 9 ? h : h.ownerDocument).__reactViewTransition),
          h != null &&
            (m.count++,
            (m.waitingForViewTransition = !0),
            (m = nh.bind(m)),
            h.finished.then(m, m))),
        (m =
          (a & 62914560) === a
            ? md - Ve()
            : (a & 4194048) === a
            ? hd - Ve()
            : 0),
        (m = eh(d, m)),
        m !== null)
          ? ((Sd = a),
            (e.cancelPendingCommit = m(
              nf.bind(null, e, t, a, n, r, i, o, s, c, l, u, d, null, f, p)
            )),
            Rd(e, a, o, !l))
          : nf(e, t, a, n, r, i, o, s, c, l, u, d);
    }
    function Ld(e) {
      for (var t = e; ; ) {
        var n = t.tag;
        if (
          (n === 0 || n === 11 || n === 15) &&
          t.flags & 16384 &&
          ((n = t.updateQueue), n !== null && ((n = n.stores), n !== null))
        )
          for (var r = 0; r < n.length; r++) {
            var i = n[r],
              a = i.getSnapshot;
            i = i.value;
            try {
              if (!Vr(a(), i)) return !1;
            } catch {
              return !1;
            }
          }
        if (((n = t.child), t.subtreeFlags & 16384 && n !== null))
          (n.return = t), (t = n);
        else {
          if (t === e) break;
          for (; t.sibling === null; ) {
            if (t.return === null || t.return === e) return !0;
            t = t.return;
          }
          (t.sibling.return = t.return), (t = t.sibling);
        }
      }
      return !0;
    }
    function Rd(e, t, n, r) {
      (t = lt(e, t)),
        (t &= ~cd),
        (t &= ~sd),
        (e.suspendedLanes |= t),
        (e.pingedLanes &= ~t),
        r && (e.warmLanes |= t),
        (r = e.expirationTimes);
      for (var i = t; 0 < i; ) {
        var a = 31 - $e(i),
          o = 1 << a;
        (r[a] = -1), (i &= ~o);
      }
      n !== 0 && ht(e, n, t);
    }
    function zd() {
      return K & 6 ? !0 : (Df(0, !1), !1);
    }
    function Bd() {
      if (J !== null) {
        if (X === 0) var e = J.return;
        else (e = J), (ga = ha = null), is(e), (io = null), (ao = 0), (e = J);
        for (; e !== null; ) bl(e.alternate, e), (e = e.return);
        J = null;
      }
    }
    function Vd(e, t) {
      var n = e.timeoutHandle;
      return (
        n !== -1 && ((e.timeoutHandle = -1), _p(n)),
        (n = e.cancelPendingCommit),
        n !== null && ((e.cancelPendingCommit = null), n()),
        (Sd = 0),
        Bd(),
        (q = e),
        (J = n = Pi(e.current, null)),
        (Y = t),
        (X = 0),
        (ed = null),
        (td = !1),
        (nd = ct(e, t)),
        (rd = !1),
        (ud = ld = cd = sd = od = ad = 0),
        (fd = dd = null),
        (pd = !1),
        (id = lt(e, t)),
        wi(),
        n
      );
    }
    function Hd(e, t) {
      (H = null),
        (N.H = mc),
        t === Ja || t === Xa
          ? ((t = no()), (X = 3))
          : t === Ya
          ? ((t = no()), (X = 4))
          : (X =
              t === Mc
                ? 8
                : typeof t == `object` && t && typeof t.then == `function`
                ? 6
                : 1),
        (ed = t),
        J === null && ((ad = 1), Ec(e, Hi(t, e.current)));
    }
    function Ud() {
      var e = Ao.current;
      return e === null
        ? !0
        : (Y & 4194048) === Y
        ? jo === null
        : (Y & 62914560) === Y || Y & 536870912
        ? e === jo
        : !1;
    }
    function Wd() {
      var e = N.H;
      return (N.H = mc), e === null ? mc : e;
    }
    function Gd() {
      var e = N.A;
      return (N.A = Qu), e;
    }
    function Kd() {
      (ad = 4),
        td || ((Y & 4194048) !== Y && Ao.current !== null) || (nd = !0),
        (!(od & 134217727) && !(sd & 134217727)) ||
          q === null ||
          Rd(q, Y, ld, !1);
    }
    function qd(e, t, n) {
      var r = K;
      K |= 2;
      var i = Wd(),
        a = Gd();
      (q !== e || Y !== t) && ((_d = null), Vd(e, t)), (t = !1);
      var o = ad;
      a: do
        try {
          if (X !== 0 && J !== null) {
            var s = J,
              c = ed;
            switch (X) {
              case 8:
                Bd(), (o = 6);
                break a;
              case 3:
              case 2:
              case 9:
              case 6:
                Ao.current === null && (t = !0);
                var l = X;
                if (((X = 0), (ed = null), $d(e, s, c, l), n && nd)) {
                  o = 0;
                  break a;
                }
                break;
              default:
                (l = X), (X = 0), (ed = null), $d(e, s, c, l);
            }
          }
          Jd(), (o = ad);
          break;
        } catch (t) {
          Hd(e, t);
        }
      while (1);
      return (
        t && e.shellSuspendCounter++,
        (ga = ha = null),
        (K = r),
        (N.H = i),
        (N.A = a),
        J === null && ((q = null), (Y = 0), wi()),
        o
      );
    }
    function Jd() {
      for (; J !== null; ) Zd(J);
    }
    function Yd(e, t) {
      var n = K;
      K |= 2;
      var r = Wd(),
        i = Gd();
      q !== e || Y !== t
        ? ((_d = null), (gd = Ve() + 500), Vd(e, t))
        : (nd = ct(e, t));
      a: do
        try {
          if (X !== 0 && J !== null) {
            t = J;
            var a = ed;
            b: switch (X) {
              case 1:
                (X = 0), (ed = null), $d(e, t, a, 1);
                break;
              case 2:
              case 9:
                if (Qa(a)) {
                  (X = 0), (ed = null), Qd(t);
                  break;
                }
                (t = function () {
                  (X !== 2 && X !== 9) || q !== e || (X = 7), Ef(e);
                }),
                  a.then(t, t);
                break a;
              case 3:
                X = 7;
                break a;
              case 4:
                X = 5;
                break a;
              case 7:
                Qa(a)
                  ? ((X = 0), (ed = null), Qd(t))
                  : ((X = 0), (ed = null), $d(e, t, a, 7));
                break;
              case 5:
                var o = null;
                switch (J.tag) {
                  case 26:
                    o = J.memoizedState;
                  case 5:
                  case 27:
                    var c = J;
                    if (o ? Ym(o) : c.stateNode.complete) {
                      (X = 0), (ed = null);
                      var l = c.sibling;
                      if (l !== null) J = l;
                      else {
                        var u = c.return;
                        u === null ? (J = null) : ((J = u), ef(u));
                      }
                      break b;
                    }
                }
                (X = 0), (ed = null), $d(e, t, a, 5);
                break;
              case 6:
                (X = 0), (ed = null), $d(e, t, a, 6);
                break;
              case 8:
                Bd(), (ad = 6);
                break a;
              default:
                throw Error(s(462));
            }
          }
          Xd();
          break;
        } catch (t) {
          Hd(e, t);
        }
      while (1);
      return (
        (ga = ha = null),
        (N.H = r),
        (N.A = i),
        (K = n),
        J === null ? ((q = null), (Y = 0), wi(), ad) : 0
      );
    }
    function Xd() {
      for (; J !== null && !Be(); ) Zd(J);
    }
    function Zd(e) {
      var t = fl(e.alternate, e, id);
      (e.memoizedProps = e.pendingProps), t === null ? ef(e) : (J = t);
    }
    function Qd(e) {
      var t = e,
        n = t.alternate;
      switch (t.tag) {
        case 15:
        case 0:
          t = Kc(n, t, t.pendingProps, t.type, void 0, Y);
          break;
        case 11:
          t = Kc(n, t, t.pendingProps, t.type.render, t.ref, Y);
          break;
        case 5:
          is(t);
          var r = t;
          r === ra &&
            (V
              ? (la(r), r.tag === 5 && r.stateNode != null && (B = r.stateNode))
              : (la(r), (V = !0)));
        default:
          bl(n, t), (t = J = Fi(t, id)), (t = fl(n, t, id));
      }
      (e.memoizedProps = e.pendingProps), t === null ? ef(e) : (J = t);
    }
    function $d(e, t, n, r) {
      (ga = ha = null), is(t), (io = null), (ao = 0);
      var i = t.return;
      try {
        if (jc(e, i, t, n, Y)) {
          (ad = 1), Ec(e, Hi(n, e.current)), (J = null);
          return;
        }
      } catch (t) {
        if (i !== null) throw ((J = i), t);
        (ad = 1), Ec(e, Hi(n, e.current)), (J = null);
        return;
      }
      t.flags & 32768
        ? (V || r === 1
            ? (e = !0)
            : nd || Y & 536870912
            ? (e = !1)
            : ((td = e = !0),
              (r === 2 || r === 9 || r === 3 || r === 6) &&
                ((r = Ao.current),
                r !== null && r.tag === 13 && (r.flags |= 16384))),
          tf(t, e))
        : ef(t);
    }
    function ef(e) {
      var t = e;
      do {
        if (t.flags & 32768) {
          tf(t, td);
          return;
        }
        e = t.return;
        var n = vl(t.alternate, t, id);
        if (n !== null) {
          J = n;
          return;
        }
        if (((t = t.sibling), t !== null)) {
          J = t;
          return;
        }
        J = t = e;
      } while (t !== null);
      ad === 0 && (ad = 5);
    }
    function tf(e, t) {
      do {
        var n = yl(e.alternate, e);
        if (n !== null) {
          (n.flags &= 32767), (J = n);
          return;
        }
        if (
          ((n = e.return),
          n !== null &&
            ((n.flags |= 32768), (n.subtreeFlags = 0), (n.deletions = null)),
          !t && ((e = e.sibling), e !== null))
        ) {
          J = e;
          return;
        }
        J = e = n;
      } while (e !== null);
      (ad = 6), (J = null);
    }
    function nf(e, t, n, r, i, a, o, c, l, u, d, f) {
      e.cancelPendingCommit = null;
      do df();
      while (yd !== 0);
      if (K & 6) throw Error(s(327));
      if (t !== null) {
        if (t === e.current) throw Error(s(177));
        e === q && ((J = q = null), (Y = 0)),
          (xd = t),
          (bd = e),
          (Sd = n),
          (wd = i),
          (Td = r),
          rf(e, t, n, o, c, l, f);
      }
    }
    function rf(e, t, n, r, i, a, o) {
      var s = t.lanes | t.childLanes;
      if (
        ((Cd = s),
        (s |= Ci),
        mt(e, n, s, r, i, a),
        (Dd = null),
        (n & 335544064) === n
          ? ((Od = Fa(e)), (r = 10262))
          : ((Od = null), (r = 10256)),
        (t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0
          ? ((e.callbackNode = null),
            (e.callbackPriority = 0),
            yf(Ge, function () {
              return ff(), null;
            }))
          : ((e.callbackNode = null), (e.callbackPriority = 0)),
        (zl = !1),
        (r = !!(t.flags & 13878)),
        t.subtreeFlags & 13878 || r)
      ) {
        (r = N.T), (N.T = null), (i = P.p), (P.p = 2), (a = K), (K |= 4);
        try {
          pu(e, t, n);
        } finally {
          (K = a), (P.p = i), (N.T = r);
        }
      }
      (yd = 1),
        zl
          ? (Ed = Mp(
              o,
              e.containerInfo,
              Od,
              sf,
              cf,
              of,
              lf,
              ff,
              af,
              null,
              null
            ))
          : (sf(), cf(), lf());
    }
    function af(e) {
      if (yd !== 0) {
        var t = bd.onRecoverableError;
        t(e, { componentStack: null });
      }
    }
    function of() {
      yd === 3 && ((yd = 0), Pu(xd, bd), (yd = 4));
    }
    function sf() {
      if (yd === 1) {
        yd = 0;
        var e = bd,
          t = xd,
          n = Sd,
          r = !!(t.flags & 13878);
        if (t.subtreeFlags & 13878 || r) {
          (r = N.T), (N.T = null);
          var i = P.p;
          P.p = 2;
          var a = K;
          K |= 4;
          try {
            (uu = du = !1), Au(t, e, n), (n = cp);
            var o = qr(e.containerInfo),
              s = n.focusedElem,
              c = n.selectionRange;
            if (
              o !== s &&
              s &&
              s.ownerDocument &&
              Kr(s.ownerDocument.documentElement, s)
            ) {
              if (c !== null && Jr(s)) {
                var l = c.start,
                  u = c.end;
                if ((u === void 0 && (u = l), `selectionStart` in s))
                  (s.selectionStart = l),
                    (s.selectionEnd = Math.min(u, s.value.length));
                else {
                  var d = s.ownerDocument || document,
                    f = (d && d.defaultView) || window;
                  if (f.getSelection) {
                    var p = f.getSelection(),
                      m = s.textContent.length,
                      h = Math.min(c.start, m),
                      g = c.end === void 0 ? h : Math.min(c.end, m);
                    !p.extend && h > g && ((o = g), (g = h), (h = o));
                    var _ = Gr(s, h),
                      v = Gr(s, g);
                    if (
                      _ &&
                      v &&
                      (p.rangeCount !== 1 ||
                        p.anchorNode !== _.node ||
                        p.anchorOffset !== _.offset ||
                        p.focusNode !== v.node ||
                        p.focusOffset !== v.offset)
                    ) {
                      var y = d.createRange();
                      y.setStart(_.node, _.offset),
                        p.removeAllRanges(),
                        h > g
                          ? (p.addRange(y), p.extend(v.node, v.offset))
                          : (y.setEnd(v.node, v.offset), p.addRange(y));
                    }
                  }
                }
              }
              for (d = [], p = s; (p = p.parentNode); )
                p.nodeType === 1 &&
                  d.push({ element: p, left: p.scrollLeft, top: p.scrollTop });
              for (
                typeof s.focus == `function` && s.focus(), s = 0;
                s < d.length;
                s++
              ) {
                var b = d[s];
                (b.element.scrollLeft = b.left), (b.element.scrollTop = b.top);
              }
            }
            (gh = !!sp), (cp = sp = null);
          } finally {
            (K = a), (P.p = i), (N.T = r);
          }
        }
        (e.current = t), (yd = 2);
      }
    }
    function cf() {
      if (yd === 2) {
        yd = 0;
        var e = bd,
          t = xd,
          n = !!(t.flags & 8772);
        if (t.subtreeFlags & 8772 || n) {
          (n = N.T), (N.T = null);
          var r = P.p;
          P.p = 2;
          var i = K;
          K |= 4;
          try {
            hu(e, t.alternate, t);
          } finally {
            (K = i), (P.p = r), (N.T = n);
          }
        }
        yd = 3;
      }
    }
    function lf() {
      if (yd === 4 || yd === 3) {
        yd = 0;
        var e = Ed;
        (Ed = null), L();
        var t = bd,
          n = xd,
          r = Sd,
          i = Td,
          a = (r & 335544064) === r ? 10262 : 10256;
        if (
          ((n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0
            ? (yd = 5)
            : ((yd = 0), (xd = bd = null), uf(t, t.pendingLanes)),
          (a = t.pendingLanes),
          a === 0 && (vd = null),
          yt(r),
          (n = n.stateNode),
          Ze && typeof Ze.onCommitFiberRoot == `function`)
        )
          try {
            Ze.onCommitFiberRoot(Xe, n, void 0, (n.current.flags & 128) == 128);
          } catch {}
        if (i !== null) {
          (n = N.T), (a = P.p), (P.p = 2), (N.T = null);
          try {
            for (var o = t.onRecoverableError, s = 0; s < i.length; s++) {
              var c = i[s];
              o(c.value, { componentStack: c.stack });
            }
          } finally {
            (N.T = n), (P.p = a);
          }
        }
        if (
          ((i = Dd),
          (o = Od),
          (Od = null),
          i !== null && ((Dd = null), o === null && (o = []), e !== null))
        )
          for (c = 0; c < i.length; c++)
            (n = (0, i[c])(o)), n !== void 0 && e.finished.finally(n);
        Sd & 3 && df(),
          Ef(t),
          (a = t.pendingLanes),
          r & 261930 && a & 42
            ? t === Ad
              ? kd++
              : ((kd = 0), (Ad = t))
            : ((kd = 0), (Ad = null)),
          Df(0, !1);
      }
    }
    function uf(e, t) {
      (e.pooledCacheLanes &= t) === 0 &&
        ((t = e.pooledCache), t != null && ((e.pooledCache = null), Ma(t)));
    }
    function df() {
      return (
        Ed !== null && (Ed.skipTransition(), (Ed = null)),
        sf(),
        cf(),
        lf(),
        ff()
      );
    }
    function ff() {
      if (yd !== 5) return !1;
      var e = bd,
        t = Cd;
      Cd = 0;
      var n = yt(Sd),
        r = N.T,
        i = P.p;
      try {
        (P.p = 32 > n ? 32 : n), (N.T = null), (n = wd), (wd = null);
        var a = bd,
          o = Sd;
        if (((yd = 0), (xd = bd = null), (Sd = 0), K & 6)) throw Error(s(331));
        var c = K;
        if (
          ((K |= 4),
          Yu(a.current),
          Vu(a, a.current, o, n),
          (K = c),
          Df(0, !1),
          Ze && typeof Ze.onPostCommitFiberRoot == `function`)
        )
          try {
            Ze.onPostCommitFiberRoot(Xe, a);
          } catch {}
        return !0;
      } finally {
        (P.p = i), (N.T = r), uf(e, t);
      }
    }
    function pf(e, t, n) {
      (t = Hi(n, t)),
        (t = Oc(e.stateNode, t, 2)),
        (e = _o(e, t, 2)),
        e !== null && (pt(e, 2), Ef(e));
    }
    function Z(e, t, n) {
      if (e.tag === 3) pf(e, e, n);
      else
        for (; t !== null; ) {
          if (t.tag === 3) {
            pf(t, e, n);
            break;
          }
          if (t.tag === 1) {
            var r = t.stateNode;
            if (
              typeof t.type.getDerivedStateFromError == `function` ||
              (typeof r.componentDidCatch == `function` &&
                (vd === null || !vd.has(r)))
            ) {
              (e = Hi(n, e)),
                (n = kc(2)),
                (r = _o(t, n, 2)),
                r !== null && (Ac(n, r, t, e), pt(r, 2), Ef(r));
              break;
            }
          }
          t = t.return;
        }
    }
    function mf(e, t, n) {
      var r = e.pingCache;
      if (r === null) {
        r = e.pingCache = new $u();
        var i = new Set();
        r.set(t, i);
      } else (i = r.get(t)), i === void 0 && ((i = new Set()), r.set(t, i));
      i.has(n) ||
        ((rd = !0), i.add(n), (e = hf.bind(null, e, t, n)), t.then(e, e));
    }
    function hf(e, t, n) {
      var r = e.pingCache;
      r !== null && r.delete(t),
        (e.pingedLanes |= e.suspendedLanes & n),
        (e.warmLanes &= ~n),
        q === e &&
          (Y & n) === n &&
          (ad === 4 || (ad === 3 && (Y & 62914560) === Y && 300 > Ve() - md)
            ? K & 2
              ? (cd |= n)
              : Vd(e, 0)
            : (cd |= n),
          ud === Y && (ud = 0)),
        Ef(e);
    }
    function gf(e, t) {
      t === 0 && (t = dt()), (e = Di(e, t)), e !== null && (pt(e, t), Ef(e));
    }
    function _f(e) {
      var t = e.memoizedState,
        n = 0;
      t !== null && (n = t.retryLane), gf(e, n);
    }
    function vf(e, t) {
      var n = 0;
      switch (e.tag) {
        case 31:
        case 13:
          var r = e.stateNode,
            i = e.memoizedState;
          i !== null && (n = i.retryLane);
          break;
        case 19:
          r = e.stateNode;
          break;
        case 22:
          r = e.stateNode._retryCache;
          break;
        default:
          throw Error(s(314));
      }
      r !== null && r.delete(t), gf(e, n);
    }
    function yf(e, t) {
      return Re(e, t);
    }
    var bf = null,
      xf = null,
      Sf = !1,
      Cf = !1,
      wf = !1,
      Tf = 0;
    function Ef(e) {
      e !== xf &&
        e.next === null &&
        (xf === null ? (bf = xf = e) : (xf = xf.next = e)),
        (Cf = !0),
        Sf || ((Sf = !0), Nf());
    }
    function Df(e, t) {
      if (!wf && Cf) {
        wf = !0;
        do
          for (var n = !1, r = bf; r !== null; ) {
            if (!t) {
              if (e !== 0) {
                var i = r.pendingLanes;
                if (i === 0) var a = 0;
                else {
                  var o = r.suspendedLanes,
                    s = r.pingedLanes;
                  (a = (1 << (31 - $e(42 | e) + 1)) - 1),
                    (a &= i & ~(o & ~s)),
                    (a = a & 201326741 ? (a & 201326741) | 1 : a ? a | 2 : 0);
                }
                a !== 0 && ((n = !0), Mf(r, a));
              } else
                (a = Y),
                  (a = st(
                    r,
                    r === q ? a : 0,
                    r.cancelPendingCommit !== null || r.timeoutHandle !== -1
                  )),
                  !(a & 3) || ct(r, a) || ((n = !0), Mf(r, a));
            }
            r = r.next;
          }
        while (n);
        wf = !1;
      }
    }
    function Of() {
      kf();
    }
    function kf() {
      Cf = Sf = !1;
      var e = 0;
      Tf !== 0 && hp() && (e = Tf);
      for (var t = Ve(), n = null, r = bf; r !== null; ) {
        var i = r.next,
          a = Af(r, t);
        a === 0
          ? ((r.next = null),
            n === null ? (bf = i) : (n.next = i),
            i === null && (xf = n))
          : ((n = r), (e !== 0 || a & 3) && (Cf = !0)),
          (r = i);
      }
      (yd !== 0 && yd !== 5) || Df(e, !1), Tf !== 0 && (Tf = 0);
    }
    function Af(e, t) {
      for (
        var n = e.suspendedLanes,
          r = e.pingedLanes,
          i = e.expirationTimes,
          a = e.pendingLanes & -62914561;
        0 < a;

      ) {
        var o = 31 - $e(a),
          s = 1 << o,
          c = i[o];
        c === -1
          ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = ut(s, t))
          : c <= t && (e.expiredLanes |= s),
          (a &= ~s);
      }
      if (
        ((t = q),
        (n = Y),
        (n = st(
          e,
          e === t ? n : 0,
          e.cancelPendingCommit !== null || e.timeoutHandle !== -1
        )),
        (r = e.callbackNode),
        n === 0 ||
          (e === t && (X === 2 || X === 9)) ||
          e.cancelPendingCommit !== null)
      )
        return (
          r !== null && r !== null && ze(r),
          (e.callbackNode = null),
          (e.callbackPriority = 0)
        );
      if (!(n & 3) || ct(e, n)) {
        if (((t = n & -n), t === e.callbackPriority)) return t;
        switch ((r !== null && ze(r), yt(n))) {
          case 2:
          case 8:
            n = We;
            break;
          case 32:
            n = Ge;
            break;
          case 268435456:
            n = qe;
            break;
          default:
            n = Ge;
        }
        return (
          (r = jf.bind(null, e)),
          (n = Re(n, r)),
          (e.callbackPriority = t),
          (e.callbackNode = n),
          t
        );
      }
      return (
        r !== null && r !== null && ze(r),
        (e.callbackPriority = 2),
        (e.callbackNode = null),
        2
      );
    }
    function jf(e, t) {
      if (yd !== 0 && yd !== 5)
        return (e.callbackNode = null), (e.callbackPriority = 0), null;
      var n = e.callbackNode;
      if (df() && e.callbackNode !== n) return null;
      var r = Y;
      return (
        (r = st(
          e,
          e === q ? r : 0,
          e.cancelPendingCommit !== null || e.timeoutHandle !== -1
        )),
        r === 0
          ? null
          : (Fd(e, r, t),
            Af(e, Ve()),
            e.callbackNode != null && e.callbackNode === n
              ? jf.bind(null, e)
              : null)
      );
    }
    function Mf(e, t) {
      if (df()) return null;
      Fd(e, t, !0);
    }
    function Nf() {
      bp(function () {
        K & 6 ? Re(Ue, Of) : kf();
      });
    }
    function Pf() {
      if (Tf === 0) {
        var e = Ra;
        e === 0 && ((e = rt), (rt <<= 1), !(rt & 261888) && (rt = 256)),
          (Tf = e);
      }
      return Tf;
    }
    function Ff(e) {
      return e == null || typeof e == `symbol` || typeof e == `boolean`
        ? null
        : typeof e == `function`
        ? e
        : _n(e);
    }
    function If(e, t, n, r, i) {
      if (t === `submit` && n && n.stateNode === i) {
        var a = Ff((i[R] || null).action),
          o = r.submitter;
        o &&
          ((t = (t = o[R] || null)
            ? Ff(t.formAction)
            : o.getAttribute(`formAction`)),
          t !== null && ((a = t), (o = null)));
        var s = new zn(`action`, `action`, null, r, i);
        e.push({
          event: s,
          listeners: [
            {
              instance: null,
              listener: function () {
                if (r.defaultPrevented) {
                  if (Tf !== 0) {
                    var e = new FormData(i, o);
                    ec(
                      n,
                      { pending: !0, data: e, method: i.method, action: a },
                      null,
                      e
                    );
                  }
                } else
                  typeof a == `function` &&
                    (s.preventDefault(),
                    (e = new FormData(i, o)),
                    ec(
                      n,
                      { pending: !0, data: e, method: i.method, action: a },
                      a,
                      e
                    ));
              },
              currentTarget: i,
            },
          ],
        });
      }
    }
    for (var Lf = 0; Lf < mi.length; Lf++) {
      var Rf = mi[Lf];
      hi(Rf.toLowerCase(), `on` + (Rf[0].toUpperCase() + Rf.slice(1)));
    }
    hi(oi, `onAnimationEnd`),
      hi(si, `onAnimationIteration`),
      hi(ci, `onAnimationStart`),
      hi(`dblclick`, `onDoubleClick`),
      hi(`focusin`, `onFocus`),
      hi(`focusout`, `onBlur`),
      hi(li, `onTransitionRun`),
      hi(ui, `onTransitionStart`),
      hi(di, `onTransitionCancel`),
      hi(fi, `onTransitionEnd`),
      Vt(`onMouseEnter`, [`mouseout`, `mouseover`]),
      Vt(`onMouseLeave`, [`mouseout`, `mouseover`]),
      Vt(`onPointerEnter`, [`pointerout`, `pointerover`]),
      Vt(`onPointerLeave`, [`pointerout`, `pointerover`]),
      Bt(
        `onChange`,
        `change click focusin focusout input keydown keyup selectionchange`.split(
          ` `
        )
      ),
      Bt(
        `onSelect`,
        `focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(
          ` `
        )
      ),
      Bt(`onBeforeInput`, [`compositionend`, `keypress`, `textInput`, `paste`]),
      Bt(
        `onCompositionEnd`,
        `compositionend focusout keydown keypress keyup mousedown`.split(` `)
      ),
      Bt(
        `onCompositionStart`,
        `compositionstart focusout keydown keypress keyup mousedown`.split(` `)
      ),
      Bt(
        `onCompositionUpdate`,
        `compositionupdate focusout keydown keypress keyup mousedown`.split(` `)
      );
    var zf =
        `abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(
          ` `
        ),
      Bf = new Set(
        `beforetoggle cancel close invalid load scroll scrollend toggle`
          .split(` `)
          .concat(zf)
      );
    function Vf(e, t) {
      t = !!(t & 4);
      for (var n = 0; n < e.length; n++) {
        var r = e[n],
          i = r.event;
        r = r.listeners;
        a: {
          var a = void 0;
          if (t)
            for (var o = r.length - 1; 0 <= o; o--) {
              var s = r[o],
                c = s.instance,
                l = s.currentTarget;
              if (((s = s.listener), c !== a && i.isPropagationStopped()))
                break a;
              (a = s), (i.currentTarget = l);
              try {
                a(i);
              } catch (e) {
                bi(e);
              }
              (i.currentTarget = null), (a = c);
            }
          else
            for (o = 0; o < r.length; o++) {
              if (
                ((s = r[o]),
                (c = s.instance),
                (l = s.currentTarget),
                (s = s.listener),
                c !== a && i.isPropagationStopped())
              )
                break a;
              (a = s), (i.currentTarget = l);
              try {
                a(i);
              } catch (e) {
                bi(e);
              }
              (i.currentTarget = null), (a = c);
            }
        }
      }
    }
    function Q(e, t) {
      var n = t[Tt];
      n === void 0 && (n = t[Tt] = new Set());
      var r = e + `__bubble`;
      n.has(r) || (Gf(t, e, 2, !1), n.add(r));
    }
    function Hf(e, t, n) {
      var r = 0;
      t && (r |= 4), Gf(n, e, r, t);
    }
    var Uf = `_reactListening` + Math.random().toString(36).slice(2);
    function Wf(e) {
      if (!e[Uf]) {
        (e[Uf] = !0),
          Rt.forEach(function (t) {
            t !== `selectionchange` &&
              (Bf.has(t) || Hf(t, !1, e), Hf(t, !0, e));
          });
        var t = e.nodeType === 9 ? e : e.ownerDocument;
        t === null || t[Uf] || ((t[Uf] = !0), Hf(`selectionchange`, !1, t));
      }
    }
    function Gf(e, t, n, r) {
      switch (Ch(t)) {
        case 2:
          var i = _h;
          break;
        case 8:
          i = vh;
          break;
        default:
          i = yh;
      }
      (n = i.bind(null, t, n, e)),
        (i = void 0),
        !On ||
          (t !== `touchstart` && t !== `touchmove` && t !== `wheel`) ||
          (i = !0),
        r
          ? i === void 0
            ? e.addEventListener(t, n, !0)
            : e.addEventListener(t, n, { capture: !0, passive: i })
          : i === void 0
          ? e.addEventListener(t, n, !1)
          : e.addEventListener(t, n, { passive: i });
    }
    function Kf(e, t, n, r, i) {
      var a = r;
      if (!(t & 1) && !(t & 2) && r !== null)
        a: for (;;) {
          if (r === null) return;
          var o = r.tag;
          if (o === 3 || o === 4) {
            var s = r.stateNode.containerInfo;
            if (s === i) break;
            if (o === 4)
              for (o = r.return; o !== null; ) {
                var c = o.tag;
                if ((c === 3 || c === 4) && o.stateNode.containerInfo === i)
                  return;
                o = o.return;
              }
            for (; s !== null; ) {
              if (((o = Mt(s)), o === null)) return;
              if (((c = o.tag), c === 5 || c === 6 || c === 26 || c === 27)) {
                r = a = o;
                continue a;
              }
              s = s.parentNode;
            }
          }
          r = r.return;
        }
      Tn(function () {
        var r = a,
          i = bn(n),
          o = [];
        a: {
          var s = pi.get(e);
          if (s !== void 0) {
            var c = zn,
              u = e;
            switch (e) {
              case `keypress`:
                if (Pn(n) === 0) break a;
              case `keydown`:
              case `keyup`:
                c = rr;
                break;
              case `focusin`:
                (u = `focus`), (c = Jn);
                break;
              case `focusout`:
                (u = `blur`), (c = Jn);
                break;
              case `beforeblur`:
              case `afterblur`:
                c = Jn;
                break;
              case `click`:
                if (n.button === 2) break a;
              case `auxclick`:
              case `dblclick`:
              case `mousedown`:
              case `mousemove`:
              case `mouseup`:
              case `mouseout`:
              case `mouseover`:
              case `contextmenu`:
                c = Kn;
                break;
              case `drag`:
              case `dragend`:
              case `dragenter`:
              case `dragexit`:
              case `dragleave`:
              case `dragover`:
              case `dragstart`:
              case `drop`:
                c = qn;
                break;
              case `touchcancel`:
              case `touchend`:
              case `touchmove`:
              case `touchstart`:
                c = or;
                break;
              case oi:
              case si:
              case ci:
                c = Yn;
                break;
              case fi:
                c = sr;
                break;
              case `scroll`:
              case `scrollend`:
                c = Vn;
                break;
              case `wheel`:
                c = cr;
                break;
              case `copy`:
              case `cut`:
              case `paste`:
                c = Xn;
                break;
              case `gotpointercapture`:
              case `lostpointercapture`:
              case `pointercancel`:
              case `pointerdown`:
              case `pointermove`:
              case `pointerout`:
              case `pointerover`:
              case `pointerup`:
                c = ir;
                break;
              case `submit`:
                c = ar;
                break;
              case `toggle`:
              case `beforetoggle`:
                c = lr;
            }
            var d = !!(t & 4),
              f = !d && (e === `scroll` || e === `scrollend`),
              p = d ? (s === null ? null : s + `Capture`) : s;
            d = [];
            for (var m = r, h; m !== null; ) {
              var g = m;
              if (
                ((h = g.stateNode),
                (g = g.tag),
                (g !== 5 && g !== 26 && g !== 27) ||
                  h === null ||
                  p === null ||
                  ((g = En(m, p)), g != null && d.push(qf(m, g, h))),
                f)
              )
                break;
              m = m.return;
            }
            0 < d.length &&
              ((s = new c(s, u, null, n, i)),
              o.push({ event: s, listeners: d }));
          }
        }
        if (!(t & 7)) {
          a: {
            if (
              ((c = e === `mouseover` || e === `pointerover`),
              (s = e === `mouseout` || e === `pointerout`),
              c &&
                n !== yn &&
                (u = n.relatedTarget || n.fromElement) &&
                (Mt(u) || u[wt]))
            )
              break a;
            (s || c) &&
              ((u =
                i.window === i
                  ? i
                  : (c = i.ownerDocument)
                  ? c.defaultView || c.parentWindow
                  : window),
              s
                ? ((c = n.relatedTarget || n.toElement),
                  (s = r),
                  (c = c ? Mt(c) : null),
                  c !== null &&
                    ((f = l(c)),
                    (d = c.tag),
                    c !== f || (d !== 5 && d !== 27 && d !== 6)) &&
                    (c = null))
                : ((s = null), (c = r)),
              s !== c &&
                ((d = Kn),
                (g = `onMouseLeave`),
                (p = `onMouseEnter`),
                (m = `mouse`),
                (e === `pointerout` || e === `pointerover`) &&
                  ((d = ir),
                  (g = `onPointerLeave`),
                  (p = `onPointerEnter`),
                  (m = `pointer`)),
                (f = s == null ? u : Pt(s)),
                (h = c == null ? u : Pt(c)),
                (u = new d(g, m + `leave`, s, n, i)),
                (u.target = f),
                (u.relatedTarget = h),
                (g = null),
                Mt(i) === r &&
                  ((d = new d(p, m + `enter`, c, n, i)),
                  (d.target = h),
                  (d.relatedTarget = f),
                  (g = d)),
                (f = g),
                (d = s && c ? T(s, c, Yf) : null),
                s !== null && Xf(o, u, s, d, !1),
                c !== null && f !== null && Xf(o, f, c, d, !0)));
          }
          a: {
            if (
              ((s = r ? Pt(r) : window),
              (c = s.nodeName && s.nodeName.toLowerCase()),
              c === `select` || (c === `input` && s.type === `file`))
            )
              var _ = kr;
            else if (Cr(s)) {
              if (Ar) _ = zr;
              else {
                _ = Lr;
                var v = Ir;
              }
            } else
              (c = s.nodeName),
                !c ||
                c.toLowerCase() !== `input` ||
                (s.type !== `checkbox` && s.type !== `radio`)
                  ? r && mn(r.elementType) && (_ = kr)
                  : (_ = Rr);
            if ((_ &&= _(e, r))) {
              wr(o, _, n, i);
              break a;
            }
            v && v(e, s, r);
          }
          switch (((v = r ? Pt(r) : window), e)) {
            case `focusin`:
              (Cr(v) || v.contentEditable === `true`) &&
                ((Xr = v), (Zr = r), (Qr = null));
              break;
            case `focusout`:
              Qr = Zr = Xr = null;
              break;
            case `mousedown`:
              $r = !0;
              break;
            case `contextmenu`:
            case `mouseup`:
            case `dragend`:
              ($r = !1), ei(o, n, i);
              break;
            case `selectionchange`:
              if (Yr) break;
            case `keydown`:
            case `keyup`:
              ei(o, n, i);
          }
          var y;
          if (dr)
            b: {
              switch (e) {
                case `compositionstart`:
                  var b = `onCompositionStart`;
                  break b;
                case `compositionend`:
                  b = `onCompositionEnd`;
                  break b;
                case `compositionupdate`:
                  b = `onCompositionUpdate`;
                  break b;
              }
              b = void 0;
            }
          else
            yr
              ? _r(e, n) && (b = `onCompositionEnd`)
              : e === `keydown` &&
                n.keyCode === 229 &&
                (b = `onCompositionStart`);
          b &&
            (mr &&
              n.locale !== `ko` &&
              (yr || b !== `onCompositionStart`
                ? b === `onCompositionEnd` && yr && (y = Nn())
                : ((An = i),
                  (jn = `value` in An ? An.value : An.textContent),
                  (yr = !0))),
            (v = Jf(r, b)),
            0 < v.length &&
              ((b = new Zn(b, e, null, n, i)),
              o.push({ event: b, listeners: v }),
              y ? (b.data = y) : ((y = vr(n)), y !== null && (b.data = y)))),
            (y = pr ? br(e, n) : xr(e, n)) &&
              ((b = Jf(r, `onBeforeInput`)),
              0 < b.length &&
                ((v = new Zn(`onBeforeInput`, `beforeinput`, null, n, i)),
                o.push({ event: v, listeners: b }),
                (v.data = y))),
            If(o, e, r, n, i);
        }
        Vf(o, t);
      });
    }
    function qf(e, t, n) {
      return { instance: e, listener: t, currentTarget: n };
    }
    function Jf(e, t) {
      for (var n = t + `Capture`, r = []; e !== null; ) {
        var i = e,
          a = i.stateNode;
        if (
          ((i = i.tag),
          (i !== 5 && i !== 26 && i !== 27) ||
            a === null ||
            ((i = En(e, n)),
            i != null && r.unshift(qf(e, i, a)),
            (i = En(e, t)),
            i != null && r.push(qf(e, i, a))),
          e.tag === 3)
        )
          return r;
        e = e.return;
      }
      return [];
    }
    function Yf(e) {
      if (e === null) return null;
      do e = e.return;
      while (e && e.tag !== 5 && e.tag !== 27);
      return e || null;
    }
    function Xf(e, t, n, r, i) {
      for (var a = t._reactName, o = []; n !== null && n !== r; ) {
        var s = n,
          c = s.alternate,
          l = s.stateNode;
        if (((s = s.tag), c !== null && c === r)) break;
        (s !== 5 && s !== 26 && s !== 27) ||
          l === null ||
          ((c = l),
          i
            ? ((l = En(n, a)), l != null && o.unshift(qf(n, l, c)))
            : i || ((l = En(n, a)), l != null && o.push(qf(n, l, c)))),
          (n = n.return);
      }
      o.length !== 0 && e.push({ event: t, listeners: o });
    }
    var Zf = /\r\n?/g,
      Qf = /\u0000|\uFFFD/g;
    function $f(e) {
      return (typeof e == `string` ? e : `` + e)
        .replace(
          Zf,
          `
`
        )
        .replace(Qf, ``);
    }
    function ep(e, t) {
      return (t = $f(t)), $f(e) === t;
    }
    function $(e, t, n, r, i, a) {
      switch (n) {
        case `children`:
          if (typeof r == `string`)
            t === `body` || (t === `textarea` && r === ``) || un(e, r);
          else if (typeof r == `number` || typeof r == `bigint`)
            t !== `body` && un(e, `` + r);
          else return;
          break;
        case `className`:
          Jt(e, `class`, r);
          break;
        case `tabIndex`:
          Jt(e, `tabindex`, r);
          break;
        case `dir`:
        case `role`:
        case `viewBox`:
        case `width`:
        case `height`:
          Jt(e, n, r);
          break;
        case `style`:
          pn(e, r, a);
          return;
        case `data`:
          if (t !== `object`) {
            Jt(e, `data`, r);
            break;
          }
        case `src`:
        case `href`:
          if (
            (r === `` && (t !== `a` || n !== `href`)) ||
            r == null ||
            typeof r == `function` ||
            typeof r == `symbol` ||
            typeof r == `boolean`
          ) {
            e.removeAttribute(n);
            break;
          }
          (r = _n(r)), e.setAttribute(n, r);
          break;
        case `action`:
        case `formAction`:
          if (typeof r == `function`) {
            e.setAttribute(
              n,
              `javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`
            );
            break;
          }
          if (
            (typeof a == `function` &&
              (n === `formAction`
                ? (t !== `input` && $(e, t, `name`, i.name, i, null),
                  $(e, t, `formEncType`, i.formEncType, i, null),
                  $(e, t, `formMethod`, i.formMethod, i, null),
                  $(e, t, `formTarget`, i.formTarget, i, null))
                : ($(e, t, `encType`, i.encType, i, null),
                  $(e, t, `method`, i.method, i, null),
                  $(e, t, `target`, i.target, i, null))),
            r == null || typeof r == `symbol` || typeof r == `boolean`)
          ) {
            e.removeAttribute(n);
            break;
          }
          (r = _n(r)), e.setAttribute(n, r);
          break;
        case `onClick`:
          r != null && (e.onclick = vn);
          return;
        case `onScroll`:
          r != null && Q(`scroll`, e);
          return;
        case `onScrollEnd`:
          r != null && Q(`scrollend`, e);
          return;
        case `dangerouslySetInnerHTML`:
          if (r != null) {
            if (typeof r != `object` || !(`__html` in r)) throw Error(s(61));
            if (((n = r.__html), n != null)) {
              if (i.children != null) throw Error(s(60));
              a?.__html !== n && (e.innerHTML = n);
            }
          }
          break;
        case `multiple`:
          e.multiple = r && typeof r != `function` && typeof r != `symbol`;
          break;
        case `muted`:
          e.muted = r && typeof r != `function` && typeof r != `symbol`;
          break;
        case `suppressContentEditableWarning`:
        case `suppressHydrationWarning`:
        case `defaultValue`:
        case `defaultChecked`:
        case `innerHTML`:
        case `ref`:
          break;
        case `autoFocus`:
          break;
        case `xlinkHref`:
          if (
            r == null ||
            typeof r == `function` ||
            typeof r == `boolean` ||
            typeof r == `symbol`
          ) {
            e.removeAttribute(`xlink:href`);
            break;
          }
          (n = _n(r)),
            e.setAttributeNS(`http://www.w3.org/1999/xlink`, `xlink:href`, n);
          break;
        case `contentEditable`:
        case `spellCheck`:
        case `draggable`:
        case `value`:
        case `autoReverse`:
        case `externalResourcesRequired`:
        case `focusable`:
        case `preserveAlpha`:
          r != null && typeof r != `function` && typeof r != `symbol`
            ? e.setAttribute(n, r)
            : e.removeAttribute(n);
          break;
        case `inert`:
        case `allowFullScreen`:
        case `async`:
        case `autoPlay`:
        case `controls`:
        case `credentialless`:
        case `default`:
        case `defer`:
        case `disabled`:
        case `disablePictureInPicture`:
        case `disableRemotePlayback`:
        case `formNoValidate`:
        case `hidden`:
        case `loop`:
        case `noModule`:
        case `noValidate`:
        case `open`:
        case `playsInline`:
        case `readOnly`:
        case `required`:
        case `reversed`:
        case `scoped`:
        case `seamless`:
        case `itemScope`:
          r && typeof r != `function` && typeof r != `symbol`
            ? e.setAttribute(n, ``)
            : e.removeAttribute(n);
          break;
        case `capture`:
        case `download`:
          !0 === r
            ? e.setAttribute(n, ``)
            : !1 !== r &&
              r != null &&
              typeof r != `function` &&
              typeof r != `symbol`
            ? e.setAttribute(n, r)
            : e.removeAttribute(n);
          break;
        case `cols`:
        case `rows`:
        case `size`:
        case `span`:
          r != null &&
          typeof r != `function` &&
          typeof r != `symbol` &&
          !isNaN(r) &&
          1 <= r
            ? e.setAttribute(n, r)
            : e.removeAttribute(n);
          break;
        case `rowSpan`:
        case `start`:
          r == null ||
          typeof r == `function` ||
          typeof r == `symbol` ||
          isNaN(r)
            ? e.removeAttribute(n)
            : e.setAttribute(n, r);
          break;
        case `popover`:
          Q(`beforetoggle`, e), Q(`toggle`, e), qt(e, `popover`, r);
          break;
        case `xlinkActuate`:
          Yt(e, `http://www.w3.org/1999/xlink`, `xlink:actuate`, r);
          break;
        case `xlinkArcrole`:
          Yt(e, `http://www.w3.org/1999/xlink`, `xlink:arcrole`, r);
          break;
        case `xlinkRole`:
          Yt(e, `http://www.w3.org/1999/xlink`, `xlink:role`, r);
          break;
        case `xlinkShow`:
          Yt(e, `http://www.w3.org/1999/xlink`, `xlink:show`, r);
          break;
        case `xlinkTitle`:
          Yt(e, `http://www.w3.org/1999/xlink`, `xlink:title`, r);
          break;
        case `xlinkType`:
          Yt(e, `http://www.w3.org/1999/xlink`, `xlink:type`, r);
          break;
        case `xmlBase`:
          Yt(e, `http://www.w3.org/XML/1998/namespace`, `xml:base`, r);
          break;
        case `xmlLang`:
          Yt(e, `http://www.w3.org/XML/1998/namespace`, `xml:lang`, r);
          break;
        case `xmlSpace`:
          Yt(e, `http://www.w3.org/XML/1998/namespace`, `xml:space`, r);
          break;
        case `is`:
          qt(e, `is`, r);
          break;
        case `innerText`:
        case `textContent`:
          return;
        default:
          if (
            !(2 < n.length) ||
            (n[0] !== `o` && n[0] !== `O`) ||
            (n[1] !== `n` && n[1] !== `N`)
          )
            (n = hn.get(n) || n), qt(e, n, r);
          else return;
      }
      z = !0;
    }
    function tp(e, t, n, r, i, a) {
      switch (n) {
        case `style`:
          pn(e, r, a);
          return;
        case `dangerouslySetInnerHTML`:
          if (r != null) {
            if (typeof r != `object` || !(`__html` in r)) throw Error(s(61));
            if (((n = r.__html), n != null)) {
              if (i.children != null) throw Error(s(60));
              a?.__html !== n && (e.innerHTML = n);
            }
          }
          break;
        case `children`:
          if (typeof r == `string`) un(e, r);
          else if (typeof r == `number` || typeof r == `bigint`) un(e, `` + r);
          else return;
          break;
        case `onScroll`:
          r != null && Q(`scroll`, e);
          return;
        case `onScrollEnd`:
          r != null && Q(`scrollend`, e);
          return;
        case `onClick`:
          r != null && (e.onclick = vn);
          return;
        case `suppressContentEditableWarning`:
        case `suppressHydrationWarning`:
        case `innerHTML`:
        case `ref`:
          return;
        case `innerText`:
        case `textContent`:
          return;
        default:
          if (!zt.hasOwnProperty(n))
            a: {
              if (
                n[0] === `o` &&
                n[1] === `n` &&
                ((i = n.endsWith(`Capture`)),
                (a = n.slice(2, i ? n.length - 7 : void 0)),
                (t = e[R] || null),
                (t = t == null ? null : t[n]),
                typeof t == `function` && e.removeEventListener(a, t, i),
                typeof r == `function`)
              ) {
                typeof t != `function` &&
                  t !== null &&
                  (n in e
                    ? (e[n] = null)
                    : e.hasAttribute(n) && e.removeAttribute(n)),
                  e.addEventListener(a, r, i);
                break a;
              }
              (z = !0),
                n in e
                  ? (e[n] = r)
                  : !0 === r
                  ? e.setAttribute(n, ``)
                  : qt(e, n, r);
            }
          return;
      }
      z = !0;
    }
    function np(e, t, n) {
      switch (t) {
        case `div`:
        case `span`:
        case `svg`:
        case `path`:
        case `a`:
        case `g`:
        case `p`:
        case `li`:
          break;
        case `img`:
          Q(`error`, e), Q(`load`, e);
          var r = !1,
            i = !1,
            a;
          for (a in n)
            if (n.hasOwnProperty(a)) {
              var o = n[a];
              if (o != null)
                switch (a) {
                  case `src`:
                    r = !0;
                    break;
                  case `srcSet`:
                    i = !0;
                    break;
                  case `children`:
                  case `dangerouslySetInnerHTML`:
                    throw Error(s(137, t));
                  default:
                    $(e, t, a, o, n, null);
                }
            }
          i && $(e, t, `srcSet`, n.srcSet, n, null),
            r && $(e, t, `src`, n.src, n, null);
          return;
        case `input`:
          Q(`invalid`, e);
          var c = (a = o = i = null),
            l = null,
            u = null;
          for (r in n)
            if (n.hasOwnProperty(r)) {
              var d = n[r];
              if (d != null)
                switch (r) {
                  case `name`:
                    i = d;
                    break;
                  case `type`:
                    o = d;
                    break;
                  case `checked`:
                    l = d;
                    break;
                  case `defaultChecked`:
                    u = d;
                    break;
                  case `value`:
                    a = d;
                    break;
                  case `defaultValue`:
                    c = d;
                    break;
                  case `children`:
                  case `dangerouslySetInnerHTML`:
                    if (d != null) throw Error(s(137, t));
                    break;
                  default:
                    $(e, t, r, d, n, null);
                }
            }
          an(e, a, c, l, u, o, i, !1);
          return;
        case `select`:
          for (i in (Q(`invalid`, e), (r = o = a = null), n))
            if (n.hasOwnProperty(i) && ((c = n[i]), c != null))
              switch (i) {
                case `value`:
                  a = c;
                  break;
                case `defaultValue`:
                  o = c;
                  break;
                case `multiple`:
                  r = c;
                default:
                  $(e, t, i, c, n, null);
              }
          (t = a),
            (n = o),
            (e.multiple = !!r),
            t == null ? n != null && sn(e, !!r, n, !0) : sn(e, !!r, t, !1);
          return;
        case `textarea`:
          for (o in (Q(`invalid`, e), (a = i = r = null), n))
            if (n.hasOwnProperty(o) && ((c = n[o]), c != null))
              switch (o) {
                case `value`:
                  r = c;
                  break;
                case `defaultValue`:
                  i = c;
                  break;
                case `children`:
                  a = c;
                  break;
                case `dangerouslySetInnerHTML`:
                  if (c != null) throw Error(s(91));
                  break;
                default:
                  $(e, t, o, c, n, null);
              }
          ln(e, r, i, a);
          return;
        case `option`:
          for (l in n)
            if (n.hasOwnProperty(l) && ((r = n[l]), r != null))
              switch (l) {
                case `selected`:
                  e.selected =
                    r && typeof r != `function` && typeof r != `symbol`;
                  break;
                default:
                  $(e, t, l, r, n, null);
              }
          return;
        case `dialog`:
          Q(`beforetoggle`, e), Q(`toggle`, e), Q(`cancel`, e), Q(`close`, e);
          break;
        case `iframe`:
        case `object`:
          Q(`load`, e);
          break;
        case `video`:
        case `audio`:
          for (r = 0; r < zf.length; r++) Q(zf[r], e);
          break;
        case `image`:
          Q(`error`, e), Q(`load`, e);
          break;
        case `details`:
          Q(`toggle`, e);
          break;
        case `embed`:
        case `source`:
        case `link`:
          Q(`error`, e), Q(`load`, e);
        case `area`:
        case `base`:
        case `br`:
        case `col`:
        case `hr`:
        case `keygen`:
        case `meta`:
        case `param`:
        case `track`:
        case `wbr`:
        case `menuitem`:
          for (u in n)
            if (n.hasOwnProperty(u) && ((r = n[u]), r != null))
              switch (u) {
                case `children`:
                case `dangerouslySetInnerHTML`:
                  throw Error(s(137, t));
                default:
                  $(e, t, u, r, n, null);
              }
          return;
        default:
          if (mn(t)) {
            for (d in n)
              n.hasOwnProperty(d) &&
                ((r = n[d]), r !== void 0 && tp(e, t, d, r, n, void 0));
            return;
          }
      }
      for (c in n)
        n.hasOwnProperty(c) &&
          ((r = n[c]), r != null && $(e, t, c, r, n, null));
    }
    var rp = {};
    function ip(e, t, n, r) {
      switch (t) {
        case `div`:
        case `span`:
        case `svg`:
        case `path`:
        case `a`:
        case `g`:
        case `p`:
        case `li`:
          break;
        case `input`:
          var i = null,
            a = null,
            o = null,
            c = null,
            l = null,
            u = null,
            d = null;
          for (m in n) {
            var f = n[m];
            if (n.hasOwnProperty(m) && f != null)
              switch (m) {
                case `checked`:
                  break;
                case `value`:
                  break;
                case `defaultValue`:
                  l = f;
                default:
                  r.hasOwnProperty(m) || $(e, t, m, null, r, f);
              }
          }
          for (var p in r) {
            var m = r[p];
            if (((f = n[p]), r.hasOwnProperty(p) && (m != null || f != null)))
              switch (p) {
                case `type`:
                  m !== f && (z = !0), (a = m);
                  break;
                case `name`:
                  m !== f && (z = !0), (i = m);
                  break;
                case `checked`:
                  m !== f && (z = !0), (u = m);
                  break;
                case `defaultChecked`:
                  m !== f && (z = !0), (d = m);
                  break;
                case `value`:
                  m !== f && (z = !0), (o = m);
                  break;
                case `defaultValue`:
                  m !== f && (z = !0), (c = m);
                  break;
                case `children`:
                case `dangerouslySetInnerHTML`:
                  if (m != null) throw Error(s(137, t));
                  break;
                default:
                  m !== f && $(e, t, p, m, r, f);
              }
          }
          rn(e, o, c, l, u, d, a, i);
          return;
        case `select`:
          for (a in ((m = o = c = p = null), n))
            if (((l = n[a]), n.hasOwnProperty(a) && l != null))
              switch (a) {
                case `value`:
                  break;
                case `multiple`:
                  m = l;
                default:
                  r.hasOwnProperty(a) || $(e, t, a, null, r, l);
              }
          for (i in r)
            if (
              ((a = r[i]),
              (l = n[i]),
              r.hasOwnProperty(i) && (a != null || l != null))
            )
              switch (i) {
                case `value`:
                  a !== l && (z = !0), (p = a);
                  break;
                case `defaultValue`:
                  a !== l && (z = !0), (c = a);
                  break;
                case `multiple`:
                  a !== l && (z = !0), (o = a);
                default:
                  a !== l && $(e, t, i, a, r, l);
              }
          (t = c),
            (n = o),
            (r = m),
            p == null
              ? !!r != !!n &&
                (t == null ? sn(e, !!n, n ? [] : ``, !1) : sn(e, !!n, t, !0))
              : sn(e, !!n, p, !1);
          return;
        case `textarea`:
          for (c in ((m = p = null), n))
            if (
              ((i = n[c]),
              n.hasOwnProperty(c) && i != null && !r.hasOwnProperty(c))
            )
              switch (c) {
                case `value`:
                  break;
                case `children`:
                  break;
                default:
                  $(e, t, c, null, r, i);
              }
          for (o in r)
            if (
              ((i = r[o]),
              (a = n[o]),
              r.hasOwnProperty(o) && (i != null || a != null))
            )
              switch (o) {
                case `value`:
                  i !== a && (z = !0), (p = i);
                  break;
                case `defaultValue`:
                  i !== a && (z = !0), (m = i);
                  break;
                case `children`:
                  break;
                case `dangerouslySetInnerHTML`:
                  if (i != null) throw Error(s(91));
                  break;
                default:
                  i !== a && $(e, t, o, i, r, a);
              }
          cn(e, p, m);
          return;
        case `option`:
          for (var h in n)
            if (
              ((p = n[h]),
              n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h))
            )
              switch (h) {
                case `selected`:
                  e.selected = !1;
                  break;
                default:
                  $(e, t, h, null, r, p);
              }
          for (l in r)
            if (
              ((p = r[l]),
              (m = n[l]),
              r.hasOwnProperty(l) && p !== m && (p != null || m != null))
            )
              switch (l) {
                case `selected`:
                  p !== m && (z = !0),
                    (e.selected =
                      p && typeof p != `function` && typeof p != `symbol`);
                  break;
                default:
                  $(e, t, l, p, r, m);
              }
          return;
        case `img`:
        case `link`:
        case `area`:
        case `base`:
        case `br`:
        case `col`:
        case `embed`:
        case `hr`:
        case `keygen`:
        case `meta`:
        case `param`:
        case `source`:
        case `track`:
        case `wbr`:
        case `menuitem`:
          for (var g in n)
            (p = n[g]),
              n.hasOwnProperty(g) &&
                p != null &&
                !r.hasOwnProperty(g) &&
                $(e, t, g, null, r, p);
          for (u in r)
            if (
              ((p = r[u]),
              (m = n[u]),
              r.hasOwnProperty(u) && p !== m && (p != null || m != null))
            )
              switch (u) {
                case `children`:
                case `dangerouslySetInnerHTML`:
                  if (p != null) throw Error(s(137, t));
                  break;
                default:
                  $(e, t, u, p, r, m);
              }
          return;
        default:
          if (mn(t)) {
            for (var _ in n)
              (p = n[_]),
                n.hasOwnProperty(_) &&
                  p !== void 0 &&
                  !r.hasOwnProperty(_) &&
                  tp(e, t, _, void 0, r, p);
            for (d in r)
              (p = r[d]),
                (m = n[d]),
                !r.hasOwnProperty(d) ||
                  p === m ||
                  (p === void 0 && m === void 0) ||
                  tp(e, t, d, p, r, m);
            return;
          }
      }
      for (var v in n)
        (p = n[v]),
          n.hasOwnProperty(v) &&
            p != null &&
            !r.hasOwnProperty(v) &&
            $(e, t, v, null, r, p);
      for (f in r)
        (p = r[f]),
          (m = n[f]),
          !r.hasOwnProperty(f) ||
            p === m ||
            (p == null && m == null) ||
            $(e, t, f, p, r, m);
    }
    function ap(e) {
      switch (e) {
        case `css`:
        case `script`:
        case `font`:
        case `img`:
        case `image`:
        case `input`:
        case `link`:
          return !0;
        default:
          return !1;
      }
    }
    function op() {
      if (typeof performance.getEntriesByType == `function`) {
        for (
          var e = 0, t = 0, n = performance.getEntriesByType(`resource`), r = 0;
          r < n.length;
          r++
        ) {
          var i = n[r],
            a = i.transferSize,
            o = i.initiatorType,
            s = i.duration;
          if (a && s && ap(o)) {
            for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
              var c = n[r],
                l = c.startTime;
              if (l > s) break;
              var u = c.transferSize,
                d = c.initiatorType;
              u &&
                ap(d) &&
                ((c = c.responseEnd),
                (o += u * (c < s ? 1 : (s - l) / (c - l))));
            }
            if ((--r, (t += (8 * (a + o)) / (i.duration / 1e3)), e++, 10 < e))
              break;
          }
        }
        if (0 < e) return t / e / 1e6;
      }
      return navigator.connection &&
        ((e = navigator.connection.downlink), typeof e == `number`)
        ? e
        : 5;
    }
    var sp = null,
      cp = null;
    function lp(e) {
      return e.nodeType === 9 ? e : e.ownerDocument;
    }
    function up(e) {
      switch (e) {
        case `http://www.w3.org/2000/svg`:
          return 1;
        case `http://www.w3.org/1998/Math/MathML`:
          return 2;
        default:
          return 0;
      }
    }
    function dp(e, t) {
      if (e === 0)
        switch (t) {
          case `svg`:
            return 1;
          case `math`:
            return 2;
          default:
            return 0;
        }
      return e === 1 && t === `foreignObject` ? 0 : e;
    }
    function fp(e, t, n, r) {
      return (
        (n = lp(n).createElement(e)),
        (n[Ct] = r),
        (n[R] = t),
        np(n, e, t),
        It(n),
        n
      );
    }
    function pp(e, t) {
      return (
        e === `textarea` ||
        e === `noscript` ||
        typeof t.children == `string` ||
        typeof t.children == `number` ||
        typeof t.children == `bigint` ||
        (typeof t.dangerouslySetInnerHTML == `object` &&
          t.dangerouslySetInnerHTML !== null &&
          t.dangerouslySetInnerHTML.__html != null)
      );
    }
    var mp = null;
    function hp() {
      var e = window.event;
      return e && e.type === `popstate`
        ? e !== mp && ((mp = e), !0)
        : ((mp = null), !1);
    }
    var gp = typeof setTimeout == `function` ? setTimeout : void 0,
      _p = typeof clearTimeout == `function` ? clearTimeout : void 0,
      vp = typeof Promise == `function` ? Promise : void 0,
      yp =
        typeof requestAnimationFrame == `function` ? requestAnimationFrame : gp,
      bp =
        typeof queueMicrotask == `function`
          ? queueMicrotask
          : vp === void 0
          ? gp
          : function (e) {
              return vp.resolve(null).then(e).catch(xp);
            };
    function xp(e) {
      setTimeout(function () {
        throw e;
      });
    }
    function Sp(e) {
      return e === `head`;
    }
    function Cp(e, t) {
      var n = t,
        r = 0;
      do {
        var i = n.nextSibling;
        if ((e.removeChild(n), i && i.nodeType === 8)) {
          if (((n = i.data), n === `/$` || n === `/&`)) {
            if (r === 0) {
              e.removeChild(i), Hh(t);
              return;
            }
            r--;
          } else if (
            n === `$` ||
            n === `$?` ||
            n === `$~` ||
            n === `$!` ||
            n === `&`
          )
            r++;
          else if (n === `html`) _m(e.ownerDocument.documentElement);
          else if (n === `head`) {
            (n = e.ownerDocument.head), _m(n);
            for (var a = n.firstChild; a; ) {
              var o = a.nextSibling,
                s = a.nodeName;
              a[kt] ||
                s === `SCRIPT` ||
                s === `STYLE` ||
                (s === `LINK` && a.rel.toLowerCase() === `stylesheet`) ||
                n.removeChild(a),
                (a = o);
            }
          } else n === `body` && _m(e.ownerDocument.body);
        }
        n = i;
      } while (n);
      Hh(t);
    }
    function wp(e, t) {
      var n = e;
      e = 0;
      do {
        var r = n.nextSibling;
        if (
          (n.nodeType === 1
            ? t
              ? ((n._stashedDisplay = n.style.display),
                (n.style.display = `none`))
              : ((n.style.display = n._stashedDisplay || ``),
                n.getAttribute(`style`) === `` && n.removeAttribute(`style`))
            : n.nodeType === 3 &&
              (t
                ? ((n._stashedText = n.nodeValue), (n.nodeValue = ``))
                : (n.nodeValue = n._stashedText || ``)),
          r && r.nodeType === 8)
        ) {
          if (((n = r.data), n === `/$`)) {
            if (e === 0) break;
            e--;
          } else (n !== `$` && n !== `$?` && n !== `$~` && n !== `$!`) || e++;
        }
        n = r;
      } while (n);
    }
    function Tp(e, t, n) {
      if (
        ((t = CSS.escape(t) === t ? t : `r-` + btoa(t).replace(/=/g, ``)),
        (e.style.viewTransitionName = t),
        n != null && (e.style.viewTransitionClass = n),
        (n = getComputedStyle(e)),
        n.display === `inline`)
      ) {
        if (((t = e.getClientRects()), t.length === 1)) var r = 1;
        else
          for (var i = (r = 0); i < t.length; i++) {
            var a = t[i];
            0 < a.width && 0 < a.height && r++;
          }
        r === 1 &&
          ((e = e.style),
          (e.display = t.length === 1 ? `inline-block` : `block`),
          (e.marginTop = `-` + n.paddingTop),
          (e.marginBottom = `-` + n.paddingBottom));
      }
    }
    function Ep(e, t) {
      (e = e.style), (t = t.style);
      var n =
        t == null
          ? null
          : t.hasOwnProperty(`viewTransitionName`)
          ? t.viewTransitionName
          : t.hasOwnProperty(`view-transition-name`)
          ? t[`view-transition-name`]
          : null;
      (e.viewTransitionName =
        n == null || typeof n == `boolean` ? `` : (`` + n).trim()),
        (n =
          t == null
            ? null
            : t.hasOwnProperty(`viewTransitionClass`)
            ? t.viewTransitionClass
            : t.hasOwnProperty(`view-transition-class`)
            ? t[`view-transition-class`]
            : null),
        (e.viewTransitionClass =
          n == null || typeof n == `boolean` ? `` : (`` + n).trim()),
        e.display === `inline-block` &&
          (t == null
            ? (e.display = e.margin = ``)
            : ((n = t.display),
              (e.display = n == null || typeof n == `boolean` ? `` : n),
              (n = t.margin),
              n == null
                ? ((n = t.hasOwnProperty(`marginTop`)
                    ? t.marginTop
                    : t[`margin-top`]),
                  (e.marginTop = n == null || typeof n == `boolean` ? `` : n),
                  (t = t.hasOwnProperty(`marginBottom`)
                    ? t.marginBottom
                    : t[`margin-bottom`]),
                  (e.marginBottom =
                    t == null || typeof t == `boolean` ? `` : t))
                : (e.margin = n)));
    }
    function Dp(e, t, n) {
      return (
        (n = n.ownerDocument.defaultView),
        {
          rect: e,
          abs: t.position === `absolute` || t.position === `fixed`,
          clip:
            t.clipPath !== `none` ||
            t.overflow !== `visible` ||
            t.filter !== `none` ||
            t.mask !== `none` ||
            t.mask !== `none` ||
            t.borderRadius !== `0px`,
          view:
            0 <= e.bottom &&
            0 <= e.right &&
            e.top <= n.innerHeight &&
            e.left <= n.innerWidth,
        }
      );
    }
    function Op(e) {
      return Dp(e.getBoundingClientRect(), getComputedStyle(e), e);
    }
    function kp(e) {
      var t = e.getBoundingClientRect();
      t = new DOMRect(t.x + 2e4, t.y + 2e4, t.width, t.height);
      var n = getComputedStyle(e);
      return Dp(t, n, e);
    }
    function Ap(e) {
      return e.documentElement.clientHeight;
    }
    function jp(e) {
      this.addEventListener(`load`, e), this.addEventListener(`error`, e);
    }
    function Mp(e, t, n, r, i, a, o, s, c) {
      var l = t.nodeType === 9 ? t : t.ownerDocument;
      try {
        var u = l.startViewTransition({
          update: function () {
            var t = l.defaultView,
              n = t.navigation && t.navigation.transition,
              o = l.fonts.status;
            r();
            var s = [];
            if (
              (o === `loaded` &&
                (Ap(l), l.fonts.status === `loading` && s.push(l.fonts.ready)),
              (o = s.length),
              e !== null)
            )
              for (var c = e.suspenseyImages, u = 0, d = 0; d < c.length; d++) {
                var f = c[d];
                if (!f.complete) {
                  var p = f.getBoundingClientRect();
                  if (
                    0 < p.bottom &&
                    0 < p.right &&
                    p.top < t.innerHeight &&
                    p.left < t.innerWidth
                  ) {
                    if (((u += Xm(f)), u > $m)) {
                      s.length = o;
                      break;
                    }
                    (f = new Promise(jp.bind(f))), s.push(f);
                  }
                }
              }
            if (0 < s.length)
              return (
                (t = Promise.race([
                  Promise.all(s),
                  new Promise(function (e) {
                    return setTimeout(e, 500);
                  }),
                ]).then(i, i)),
                (n ? Promise.allSettled([n.finished, t]) : t).then(a, a)
              );
            if ((i(), n)) return n.finished.then(a, a);
            a();
          },
          types: n,
        });
        l.__reactViewTransition = u;
        var d = [];
        return (
          u.ready.then(
            function () {
              for (
                var e = l.documentElement.getAnimations({ subtree: !0 }), t = 0;
                t < e.length;
                t++
              ) {
                var n = e[t],
                  r = n.effect,
                  i = r.pseudoElement;
                if (i != null && i.startsWith(`::view-transition`)) {
                  d.push(n), (n = r.getKeyframes());
                  for (var a = (i = void 0), s = !0, c = 0; c < n.length; c++) {
                    var u = n[c],
                      f = u.width;
                    if (i === void 0) i = f;
                    else if (i !== f) {
                      s = !1;
                      break;
                    }
                    if (((f = u.height), a === void 0)) a = f;
                    else if (a !== f) {
                      s = !1;
                      break;
                    }
                    delete u.width,
                      delete u.height,
                      u.transform === `none` && delete u.transform;
                  }
                  s &&
                    i !== void 0 &&
                    a !== void 0 &&
                    (r.setKeyframes(n),
                    (s = getComputedStyle(r.target, r.pseudoElement)),
                    s.width !== i || s.height !== a) &&
                    ((s = n[0]),
                    (s.width = i),
                    (s.height = a),
                    (s = n[n.length - 1]),
                    (s.width = i),
                    (s.height = a),
                    r.setKeyframes(n));
                }
              }
              o();
            },
            function (e) {
              l.__reactViewTransition === u && (l.__reactViewTransition = null);
              try {
                if (typeof e == `object` && e)
                  switch (e.name) {
                    case `InvalidStateError`:
                      (e.message ===
                        `View transition was skipped because document visibility state is hidden.` ||
                        e.message ===
                          `Skipping view transition because document visibility state has become hidden.` ||
                        e.message ===
                          `Skipping view transition because viewport size changed.` ||
                        e.message ===
                          `Transition was aborted because of invalid state`) &&
                        (e = null);
                  }
                e !== null && c(e);
              } finally {
                r(), i(), o();
              }
            }
          ),
          u.finished.finally(function () {
            for (var e = 0; e < d.length; e++) d[e].cancel();
            l.__reactViewTransition === u && (l.__reactViewTransition = null),
              s();
          }),
          u
        );
      } catch {
        return r(), i(), o(), null;
      }
    }
    function Np(e, t) {
      (this._scope = document.documentElement),
        (this._selector = `::view-transition-` + e + `(` + t + `)`);
    }
    (Np.prototype.animate = function (e, t) {
      return (
        (t = typeof t == `number` ? { duration: t } : E({}, t)),
        (t.pseudoElement = this._selector),
        this._scope.animate(e, t)
      );
    }),
      (Np.prototype.getAnimations = function () {
        for (
          var e = this._scope,
            t = this._selector,
            n = e.getAnimations({ subtree: !0 }),
            r = [],
            i = 0;
          i < n.length;
          i++
        ) {
          var a = n[i].effect;
          a !== null && a.target === e && a.pseudoElement === t && r.push(n[i]);
        }
        return r;
      }),
      (Np.prototype.getComputedStyle = function () {
        return getComputedStyle(this._scope, this._selector);
      });
    function Pp(e) {
      return {
        name: e,
        group: new Np(`group`, e),
        imagePair: new Np(`image-pair`, e),
        old: new Np(`old`, e),
        new: new Np(`new`, e),
      };
    }
    function Fp(e) {
      (this._fragmentFiber = e),
        (this._observers = this._eventListeners = null);
    }
    Fp.prototype.addEventListener = function (e, t, n) {
      var r = null,
        i = null;
      if (
        !(
          n != null &&
          typeof n != `boolean` &&
          ((r = n.signal || null), r !== null && r.aborted)
        )
      ) {
        this._eventListeners === null && (this._eventListeners = []);
        var a = this._eventListeners;
        if (Bp(a, e, t, n) === -1) {
          var o = this,
            s = t;
          n != null &&
            typeof n != `boolean` &&
            !0 === n.once &&
            (s = function (r) {
              o.removeEventListener(e, t, n),
                typeof t == `function` ? t.call(this, r) : t.handleEvent(r);
            }),
            r !== null &&
              ((i = o.removeEventListener.bind(o, e, t, n)),
              r.addEventListener(`abort`, i, { once: !0 }),
              (i = r.removeEventListener.bind(r, `abort`, i))),
            (r = Rp(n)),
            a.push({
              type: e,
              listener: t,
              optionsOrUseCapture: n,
              attachedListener: s,
              cleanup: i,
            }),
            h(this._fragmentFiber.child, !1, Ip, e, s, r);
        }
        this._eventListeners = a;
      }
    };
    function Ip(e, t, n, r) {
      return b(e).addEventListener(t, n, r), !1;
    }
    Fp.prototype.removeEventListener = function (e, t, n) {
      var r = this._eventListeners;
      if (r !== null && ((t = Bp(r, e, t, n)), t !== -1)) {
        var i = r[t];
        n = i.attachedListener;
        var a = i.cleanup;
        (i = Rp(i.optionsOrUseCapture)),
          h(this._fragmentFiber.child, !1, Lp, e, n, i),
          r.splice(t, 1),
          a !== null && a();
      }
    };
    function Lp(e, t, n, r) {
      return b(e).removeEventListener(t, n, r), !1;
    }
    function Rp(e) {
      return e != null &&
        typeof e != `boolean` &&
        (!0 === e.once || e.signal instanceof AbortSignal)
        ? { capture: e.capture, passive: e.passive }
        : e;
    }
    function zp(e) {
      return e == null
        ? `c=0`
        : typeof e == `boolean`
        ? `c=` + (e ? `1` : `0`)
        : `c=` + (e.capture ? `1` : `0`);
    }
    function Bp(e, t, n, r) {
      if (e.length === 0) return -1;
      r = zp(r);
      for (var i = 0; i < e.length; i++) {
        var a = e[i];
        if (a.type === t && a.listener === n && zp(a.optionsOrUseCapture) === r)
          return i;
      }
      return -1;
    }
    (Fp.prototype.dispatchEvent = function (e) {
      var t = g(this._fragmentFiber);
      if (t === null) return !0;
      t = b(t);
      var n = this._eventListeners;
      if ((n !== null && 0 < n.length) || !e.bubbles) {
        var r =
          t.nodeType === 9 ? t.createComment(``) : document.createTextNode(``);
        if (n)
          for (var i = 0; i < n.length; i++) {
            var a = n[i];
            r.addEventListener(
              a.type,
              a.attachedListener,
              Rp(a.optionsOrUseCapture)
            );
          }
        if ((t.appendChild(r), (e = r.dispatchEvent(e)), n))
          for (i = 0; i < n.length; i++)
            (a = n[i]),
              r.removeEventListener(
                a.type,
                a.attachedListener,
                Rp(a.optionsOrUseCapture)
              );
        return t.removeChild(r), e;
      }
      return t.dispatchEvent(e);
    }),
      (Fp.prototype.focus = function (e) {
        h(this._fragmentFiber.child, !0, Vp, e, void 0, void 0);
      });
    function Vp(e, t) {
      return e.tag !== 6 && ((e = b(e)), pm(e, t));
    }
    Fp.prototype.focusLast = function (e) {
      var t = [];
      h(this._fragmentFiber.child, !0, Hp, t, void 0, void 0);
      for (var n = t.length - 1; 0 <= n && !Vp(t[n], e); n--);
    };
    function Hp(e, t) {
      return t.push(e), !1;
    }
    Fp.prototype.blur = function () {
      var e = g(this._fragmentFiber);
      e !== null &&
        ((e = b(e)),
        (e = lp(e).activeElement),
        e !== null && h(this._fragmentFiber.child, !1, Up, e, void 0, void 0));
    };
    function Up(e, t) {
      return (
        e.tag !== 6 &&
        ((e = b(e)), e === t || e.contains(t) ? (t.blur(), !0) : !1)
      );
    }
    Fp.prototype.observeUsing = function (e) {
      this._observers === null && (this._observers = new Set()),
        this._observers.add(e),
        h(this._fragmentFiber.child, !1, Wp, e, void 0, void 0);
    };
    function Wp(e, t) {
      return e.tag === 6 || ((e = b(e)), t.observe(e)), !1;
    }
    Fp.prototype.unobserveUsing = function (e) {
      var t = this._observers;
      if (t !== null && t.has(e)) {
        t.delete(e), h(this._fragmentFiber.child, !1, Gp, e, void 0, void 0);
        for (var n = (t = 0); n < Kp.length; n++) {
          var r = Kp[n];
          r.fragmentInstance === this && r.observer === e
            ? e.unobserve(r.instance)
            : (Kp[t++] = r);
        }
        Kp.length = t;
      }
    };
    function Gp(e, t) {
      return e.tag === 6 || ((e = b(e)), t.unobserve(e)), !1;
    }
    var Kp = [],
      qp = !1;
    function Jp(e, t, n) {
      Kp.push({ fragmentInstance: e, observer: t, instance: n }),
        qp ||
          ((qp = !0),
          mm(function () {
            qp = !1;
            var e = Kp;
            Kp = [];
            for (var t = 0; t < e.length; t++) {
              var n = e[t];
              n.observer.unobserve(n.instance);
            }
          }));
    }
    Fp.prototype.getClientRects = function () {
      var e = [];
      return h(this._fragmentFiber.child, !1, Yp, e, void 0, void 0), e;
    };
    function Yp(e, t) {
      if (e.tag === 6) {
        e = e.stateNode;
        var n = e.ownerDocument.createRange();
        n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
      } else (e = b(e)), t.push.apply(t, e.getClientRects());
      return !1;
    }
    (Fp.prototype.getRootNode = function (e) {
      var t = g(this._fragmentFiber);
      return t === null ? this : b(t).getRootNode(e);
    }),
      (Fp.prototype.compareDocumentPosition = function (e) {
        var t = g(this._fragmentFiber);
        if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
        var n = [];
        h(this._fragmentFiber.child, !1, Hp, n, void 0, void 0);
        var r = b(t);
        if (n.length === 0) {
          if (((n = r), _(this._fragmentFiber))) {
            a: {
              for (t = this._fragmentFiber.return; t !== null; ) {
                if (t.tag === 4) {
                  t = t.stateNode.containerInfo;
                  break a;
                }
                if (t.tag === 3 || t.tag === 5 || t.tag === 27) break;
                t = t.return;
              }
              t = null;
            }
            t != null && (n = t);
          }
          t = this._fragmentFiber;
          var i = (r = n.compareDocumentPosition(e));
          return (
            n === e
              ? (i = Node.DOCUMENT_POSITION_CONTAINS)
              : r & Node.DOCUMENT_POSITION_CONTAINED_BY &&
                ((n = v(t)[1]),
                n === null
                  ? (i = Node.DOCUMENT_POSITION_PRECEDING)
                  : ((e = b(n).compareDocumentPosition(e)),
                    (i =
                      e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING
                        ? Node.DOCUMENT_POSITION_FOLLOWING
                        : Node.DOCUMENT_POSITION_PRECEDING))),
            (i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC)
          );
        }
        (t = b(n[0])), (i = b(n[n.length - 1]));
        var a = _(this._fragmentFiber) ? t.parentElement : r;
        if (a == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
        (r =
          a.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY),
          (a =
            a.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY);
        var o = t.compareDocumentPosition(e),
          s = i.compareDocumentPosition(e),
          c =
            o & Node.DOCUMENT_POSITION_CONTAINED_BY ||
            s & Node.DOCUMENT_POSITION_CONTAINED_BY;
        return (
          (s =
            r &&
            a &&
            o & Node.DOCUMENT_POSITION_FOLLOWING &&
            s & Node.DOCUMENT_POSITION_PRECEDING),
          (t =
            (r && t === e) || (a && i === e) || c || s
              ? Node.DOCUMENT_POSITION_CONTAINED_BY
              : (!r && t === e) || (!a && i === e)
              ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
              : o),
          t & Node.DOCUMENT_POSITION_DISCONNECTED ||
          t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC ||
          Xp(t, this._fragmentFiber, n[0], n[n.length - 1], e)
            ? t
            : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
        );
      });
    function Xp(e, t, n, r, i) {
      var a = Mt(i);
      if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
        if ((n = !!a))
          a: {
            for (; a !== null; ) {
              if (a.tag === 7 && (a === t || a.alternate === t)) {
                n = !0;
                break a;
              }
              a = a.return;
            }
            n = !1;
          }
        return n;
      }
      if (e & Node.DOCUMENT_POSITION_CONTAINS) {
        if (a === null)
          return (
            (a = i.ownerDocument),
            i === a || i === a.documentElement || i === a.body
          );
        a: {
          for (a = t, t = g(t); a !== null; ) {
            if (
              !(
                (a.tag !== 5 && a.tag !== 3 && a.tag !== 27) ||
                (a !== t && a.alternate !== t)
              )
            ) {
              a = !0;
              break a;
            }
            a = a.return;
          }
          a = !1;
        }
        return a;
      }
      return e & Node.DOCUMENT_POSITION_PRECEDING
        ? ((t = !!a) &&
            !(t = a === n) &&
            ((t = T(n, a, w)),
            t === null
              ? (t = !1)
              : (h(t, !0, C, a, n), (a = x), (x = null), (t = a !== null))),
          t)
        : e & Node.DOCUMENT_POSITION_FOLLOWING
        ? ((t = !!a) &&
            !(t = a === r) &&
            ((t = T(r, a, w)),
            t === null
              ? (t = !1)
              : (h(t, !0, ee, a, r),
                (a = x),
                (S = x = null),
                (t = a !== null))),
          t)
        : !1;
    }
    function Zp(e, t) {
      var n = e.ownerDocument.createRange();
      n.selectNodeContents(e),
        (e = n.getBoundingClientRect()),
        window.scrollTo(
          window.scrollX + e.left,
          t
            ? window.scrollY + e.top
            : window.scrollY + e.bottom - window.innerHeight
        );
    }
    Fp.prototype.scrollIntoView = function (e) {
      if (typeof e == `object`) throw Error(s(566));
      var t = [];
      h(this._fragmentFiber.child, !1, Hp, t, void 0, void 0);
      var n = !1 !== e;
      if (t.length === 0) {
        var r = v(this._fragmentFiber);
        if (
          ((r = n ? r[1] || r[0] || g(this._fragmentFiber) : r[0] || r[1]),
          r === null)
        )
          return;
        if (r.tag === 6) {
          (e = b(r)), Zp(e, n);
          return;
        }
        if (((r = b(r)), r.nodeType !== 9)) {
          if (r.nodeType === 11) {
            (n = `host` in r ? r.host : null),
              n !== null && n.scrollIntoView(e);
            return;
          }
          r.scrollIntoView(e);
        }
      }
      for (r = n ? t.length - 1 : 0; r !== (n ? -1 : t.length); ) {
        var i = t[r];
        i.tag === 6 ? ((i = b(i)), Zp(i, n)) : b(i).scrollIntoView(e),
          (r += n ? -1 : 1);
      }
    };
    function Qp(e, t) {
      return (e = b(e)), $p(e, t), !1;
    }
    function $p(e, t) {
      (e.reactFragments ??= new Set()), e.reactFragments.add(t);
    }
    function em(e, t) {
      var n = t._eventListeners;
      if (n !== null)
        for (var r = 0; r < n.length; r++) {
          var i = n[r];
          e.addEventListener(
            i.type,
            i.attachedListener,
            Rp(i.optionsOrUseCapture)
          );
        }
      e.nodeType !== 3 &&
        ((n = t._observers),
        n !== null &&
          n.forEach(function (n) {
            for (var r = 0, i = 0; i < Kp.length; i++) {
              var a = Kp[i];
              (a.fragmentInstance !== t ||
                a.observer !== n ||
                a.instance !== e) &&
                (Kp[r++] = a);
            }
            (Kp.length = r), n.observe(e);
          }),
        $p(e, t));
    }
    function tm(e, t) {
      var n = t._eventListeners;
      if (n !== null)
        for (var r = 0; r < n.length; r++) {
          var i = n[r];
          e.removeEventListener(
            i.type,
            i.attachedListener,
            Rp(i.optionsOrUseCapture)
          );
        }
      e.nodeType !== 3 &&
        ((n = t._observers),
        n !== null &&
          n.forEach(function (n) {
            typeof n.rootMargin == `string` ? Jp(t, n, e) : n.unobserve(e);
          }),
        e.reactFragments != null && e.reactFragments.delete(t));
    }
    function nm(e) {
      var t = e.firstChild;
      for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
        var n = t;
        switch (((t = t.nextSibling), n.nodeName)) {
          case `HTML`:
          case `HEAD`:
          case `BODY`:
            nm(n), jt(n);
            continue;
          case `SCRIPT`:
          case `STYLE`:
            continue;
          case `LINK`:
            if (n.rel.toLowerCase() === `stylesheet`) continue;
        }
        e.removeChild(n);
      }
    }
    function rm(e, t, n, r) {
      for (; e.nodeType === 1; ) {
        var i = n;
        if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
          if (!r && (e.nodeName !== `INPUT` || e.type !== `hidden`)) break;
        } else if (!r) {
          if (t === `input` && e.type === `hidden`) {
            var a = i.name == null ? null : `` + i.name;
            if (i.type === `hidden` && e.getAttribute(`name`) === a) return e;
          } else return e;
        } else if (!e[kt])
          switch (t) {
            case `meta`:
              if (!e.hasAttribute(`itemprop`)) break;
              return e;
            case `link`:
              if (
                ((a = e.getAttribute(`rel`)),
                (a === `stylesheet` && e.hasAttribute(`data-precedence`)) ||
                  a !== i.rel ||
                  e.getAttribute(`href`) !==
                    (i.href == null || i.href === `` ? null : i.href) ||
                  e.getAttribute(`crossorigin`) !==
                    (i.crossOrigin == null ? null : i.crossOrigin) ||
                  e.getAttribute(`title`) !==
                    (i.title == null ? null : i.title))
              )
                break;
              return e;
            case `style`:
              if (e.hasAttribute(`data-precedence`)) break;
              return e;
            case `script`:
              if (
                ((a = e.getAttribute(`src`)),
                (a !== (i.src == null ? null : i.src) ||
                  e.getAttribute(`type`) !== (i.type == null ? null : i.type) ||
                  e.getAttribute(`crossorigin`) !==
                    (i.crossOrigin == null ? null : i.crossOrigin)) &&
                  a &&
                  e.hasAttribute(`async`) &&
                  !e.hasAttribute(`itemprop`))
              )
                break;
              return e;
            default:
              return e;
          }
        if (((e = lm(e.nextSibling)), e === null)) break;
      }
      return null;
    }
    function im(e, t, n) {
      if (t === ``) return null;
      for (; e.nodeType !== 3; )
        if (
          ((e.nodeType !== 1 ||
            e.nodeName !== `INPUT` ||
            e.type !== `hidden`) &&
            !n) ||
          ((e = lm(e.nextSibling)), e === null)
        )
          return null;
      return e;
    }
    function am(e, t) {
      for (; e.nodeType !== 8; )
        if (
          ((e.nodeType !== 1 ||
            e.nodeName !== `INPUT` ||
            e.type !== `hidden`) &&
            !t) ||
          ((e = lm(e.nextSibling)), e === null)
        )
          return null;
      return e;
    }
    function om(e) {
      return e.data === `$?` || e.data === `$~`;
    }
    function sm(e) {
      return (
        e.data === `$!` ||
        (e.data === `$?` && e.ownerDocument.readyState !== `loading`)
      );
    }
    function cm(e, t) {
      var n = e.ownerDocument;
      if (e.data === `$~`) e._reactRetry = t;
      else if (e.data !== `$?` || n.readyState !== `loading`) t();
      else {
        var r = function () {
          t(), n.removeEventListener(`DOMContentLoaded`, r);
        };
        n.addEventListener(`DOMContentLoaded`, r), (e._reactRetry = r);
      }
    }
    function lm(e) {
      for (; e != null; e = e.nextSibling) {
        var t = e.nodeType;
        if (t === 1 || t === 3) break;
        if (t === 8) {
          if (
            ((t = e.data),
            t === `$` ||
              t === `$!` ||
              t === `$?` ||
              t === `$~` ||
              t === `&` ||
              t === `F!` ||
              t === `F`)
          )
            break;
          if (t === `/$` || t === `/&`) return null;
        }
      }
      return e;
    }
    var um = null;
    function dm(e) {
      e = e.nextSibling;
      for (var t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === `/$` || n === `/&`) {
            if (t === 0) return lm(e.nextSibling);
            t--;
          } else
            (n !== `$` &&
              n !== `$!` &&
              n !== `$?` &&
              n !== `$~` &&
              n !== `&`) ||
              t++;
        }
        e = e.nextSibling;
      }
      return null;
    }
    function fm(e) {
      e = e.previousSibling;
      for (var t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (
            n === `$` ||
            n === `$!` ||
            n === `$?` ||
            n === `$~` ||
            n === `&`
          ) {
            if (t === 0) return e;
            t--;
          } else (n !== `/$` && n !== `/&`) || t++;
        }
        e = e.previousSibling;
      }
      return null;
    }
    function pm(e, t) {
      function n() {
        r = !0;
      }
      if (e.ownerDocument.activeElement === e) return !0;
      var r = !1;
      try {
        e.ownerDocument.addEventListener(`focus`, n, !0),
          (e.focus || HTMLElement.prototype.focus).call(e, t);
      } finally {
        e.ownerDocument.removeEventListener(`focus`, n, !0);
      }
      return r;
    }
    function mm(e) {
      yp(function () {
        yp(function (t) {
          return e(t);
        });
      });
    }
    function hm(e, t, n) {
      switch (((t = lp(n)), e)) {
        case `html`:
          if (((e = t.documentElement), !e)) throw Error(s(452));
          return e;
        case `head`:
          if (((e = t.head), !e)) throw Error(s(453));
          return e;
        case `body`:
          if (((e = t.body), !e)) throw Error(s(454));
          return e;
        default:
          throw Error(s(451));
      }
    }
    function gm(e, t, n) {
      for (var r in n) {
        var i = n[r];
        n.hasOwnProperty(r) && i != null && $(e, t, r, null, rp, i);
      }
      n.dangerouslySetInnerHTML != null && (e.textContent = ``),
        e.onclick === vn && (e.onclick = null),
        jt(e);
    }
    function _m(e) {
      for (var t = e.attributes; t.length; ) e.removeAttributeNode(t[0]);
      jt(e);
    }
    var vm = new Map(),
      ym = new Set();
    function bm(e) {
      if (typeof e.getRootNode == `function`) {
        var t = e.getRootNode();
        if (t.nodeType === 9 || t.nodeType === 11) return t;
      }
      return e.nodeType === 9 ? e : e.ownerDocument;
    }
    var xm = P.d;
    P.d = { f: Sm, r: Cm, D: Em, C: Dm, L: Om, m: km, X: jm, S: Am, M: Mm };
    function Sm() {
      var e = xm.f(),
        t = zd();
      return e || t;
    }
    function Cm(e) {
      var t = Nt(e);
      t !== null && t.tag === 5 && t.type === `form` ? nc(t) : xm.r(e);
    }
    var wm = typeof document > `u` ? null : document;
    function Tm(e, t, n) {
      var r = wm;
      if (r && typeof t == `string` && t) {
        var i = nn(t);
        (i = `link[rel="` + e + `"][href="` + i + `"]`),
          typeof n == `string` && (i += `[crossorigin="` + n + `"]`),
          ym.has(i) ||
            (ym.add(i),
            (e = { rel: e, crossOrigin: n, href: t }),
            r.querySelector(i) === null &&
              ((t = r.createElement(`link`)),
              np(t, `link`, e),
              It(t),
              r.head.appendChild(t)));
      }
    }
    function Em(e) {
      xm.D(e), Tm(`dns-prefetch`, e, null);
    }
    function Dm(e, t) {
      xm.C(e, t), Tm(`preconnect`, e, t);
    }
    function Om(e, t, n) {
      xm.L(e, t, n);
      var r = wm;
      if (r && e && t) {
        var i = `link[rel="preload"][as="` + nn(t) + `"]`;
        t === `image` && n && n.imageSrcSet
          ? ((i += `[imagesrcset="` + nn(n.imageSrcSet) + `"]`),
            typeof n.imageSizes == `string` &&
              (i += `[imagesizes="` + nn(n.imageSizes) + `"]`))
          : (i += `[href="` + nn(e) + `"]`);
        var a = i;
        switch (t) {
          case `style`:
            a = Pm(e);
            break;
          case `script`:
            a = Rm(e);
        }
        if (
          !(
            vm.has(a) ||
            ((e = E(
              {
                rel: `preload`,
                href: t === `image` && n && n.imageSrcSet ? void 0 : e,
                as: t,
              },
              n
            )),
            vm.set(a, e),
            r.querySelector(i) !== null ||
              (t === `style` && r.querySelector(Fm(a))) ||
              (t === `script` && r.querySelector(zm(a))))
          )
        ) {
          var o = r.createElement(`link`);
          np(o, `link`, e),
            t === `style` &&
              ((o[At] = !0),
              (o.onload = o.onerror =
                function () {
                  Lt(o);
                })),
            It(o),
            r.head.appendChild(o);
        }
      }
    }
    function km(e, t) {
      xm.m(e, t);
      var n = wm;
      if (n && e) {
        var r = t && typeof t.as == `string` ? t.as : `script`,
          i =
            `link[rel="modulepreload"][as="` +
            nn(r) +
            `"][href="` +
            nn(e) +
            `"]`,
          a = i;
        switch (r) {
          case `audioworklet`:
          case `paintworklet`:
          case `serviceworker`:
          case `sharedworker`:
          case `worker`:
          case `script`:
            a = Rm(e);
        }
        if (
          !vm.has(a) &&
          ((e = E({ rel: `modulepreload`, href: e }, t)),
          vm.set(a, e),
          n.querySelector(i) === null)
        ) {
          switch (r) {
            case `audioworklet`:
            case `paintworklet`:
            case `serviceworker`:
            case `sharedworker`:
            case `worker`:
            case `script`:
              if (n.querySelector(zm(a))) return;
          }
          (r = n.createElement(`link`)),
            np(r, `link`, e),
            It(r),
            n.head.appendChild(r);
        }
      }
    }
    function Am(e, t, n) {
      xm.S(e, t, n);
      var r = wm;
      if (r && e) {
        var i = Ft(r).hoistableStyles,
          a = Pm(e);
        t ||= `default`;
        var o = i.get(a);
        if (!o) {
          var s = { loading: 0, preload: null };
          if ((o = r.querySelector(Fm(a)))) s.loading = 5;
          else {
            (e = E({ rel: `stylesheet`, href: e, "data-precedence": t }, n)),
              (n = vm.get(a)) && Hm(e, n);
            var c = (o = r.createElement(`link`));
            It(c),
              np(c, `link`, e),
              (c._p = new Promise(function (e, t) {
                (c.onload = e), (c.onerror = t);
              })),
              c.addEventListener(`load`, function () {
                s.loading |= 1;
              }),
              c.addEventListener(`error`, function () {
                s.loading |= 2;
              }),
              (s.loading |= 4),
              Vm(o, t, r);
          }
          (o = { type: `stylesheet`, instance: o, count: 1, state: s }),
            i.set(a, o);
        }
      }
    }
    function jm(e, t) {
      xm.X(e, t);
      var n = wm;
      if (n && e) {
        var r = Ft(n).hoistableScripts,
          i = Rm(e),
          a = r.get(i);
        a ||
          ((a = n.querySelector(zm(i))),
          a ||
            ((e = E({ src: e, async: !0 }, t)),
            (t = vm.get(i)) && Um(e, t),
            (a = n.createElement(`script`)),
            It(a),
            np(a, `link`, e),
            n.head.appendChild(a)),
          (a = { type: `script`, instance: a, count: 1, state: null }),
          r.set(i, a));
      }
    }
    function Mm(e, t) {
      xm.M(e, t);
      var n = wm;
      if (n && e) {
        var r = Ft(n).hoistableScripts,
          i = Rm(e),
          a = r.get(i);
        a ||
          ((a = n.querySelector(zm(i))),
          a ||
            ((e = E({ src: e, async: !0, type: `module` }, t)),
            (t = vm.get(i)) && Um(e, t),
            (a = n.createElement(`script`)),
            It(a),
            np(a, `link`, e),
            n.head.appendChild(a)),
          (a = { type: `script`, instance: a, count: 1, state: null }),
          r.set(i, a));
      }
    }
    function Nm(e, t, n, r) {
      var i = (i = Te.current) ? bm(i) : null;
      if (!i) throw Error(s(446));
      switch (e) {
        case `meta`:
        case `title`:
          return null;
        case `style`:
          return typeof n.precedence == `string` && typeof n.href == `string`
            ? ((n = Pm(n.href)),
              (t = Ft(i).hoistableStyles),
              (r = t.get(n)),
              r ||
                ((r = { type: `style`, instance: null, count: 0, state: null }),
                t.set(n, r)),
              r)
            : { type: `void`, instance: null, count: 0, state: null };
        case `link`:
          if (
            n.rel === `stylesheet` &&
            typeof n.href == `string` &&
            typeof n.precedence == `string`
          ) {
            e = Pm(n.href);
            var a = Ft(i).hoistableStyles,
              o = a.get(e);
            if (
              (o ||
                ((i = i.ownerDocument || i),
                (o = {
                  type: `stylesheet`,
                  instance: null,
                  count: 0,
                  state: { loading: 0, preload: null },
                }),
                a.set(e, o),
                (a = i.querySelector(Fm(e)))
                  ? a._p || ((o.instance = a), (o.state.loading = 5))
                  : ((a = vm.get(e)),
                    a ||
                      ((a = {
                        rel: `preload`,
                        as: `style`,
                        href: n.href,
                        crossOrigin: n.crossOrigin,
                        integrity: n.integrity,
                        media: n.media,
                        hrefLang: n.hrefLang,
                        referrerPolicy: n.referrerPolicy,
                      }),
                      vm.set(e, a)),
                    Lm(i, e, a, o.state))),
              t && r === null)
            )
              throw Error(s(528, ``));
            return o;
          }
          if (t && r !== null) throw Error(s(529, ``));
          return null;
        case `script`:
          return (
            (t = n.async),
            (n = n.src),
            typeof n == `string` &&
            t &&
            typeof t != `function` &&
            typeof t != `symbol`
              ? ((n = Rm(n)),
                (t = Ft(i).hoistableScripts),
                (r = t.get(n)),
                r ||
                  ((r = {
                    type: `script`,
                    instance: null,
                    count: 0,
                    state: null,
                  }),
                  t.set(n, r)),
                r)
              : { type: `void`, instance: null, count: 0, state: null }
          );
        default:
          throw Error(s(444, e));
      }
    }
    function Pm(e) {
      return `href="` + nn(e) + `"`;
    }
    function Fm(e) {
      return `link[rel="stylesheet"][` + e + `]`;
    }
    function Im(e) {
      return E({}, e, { "data-precedence": e.precedence, precedence: null });
    }
    function Lm(e, t, n, r) {
      if ((t = e.querySelector(`link[rel="preload"][as="style"][` + t + `]`))) {
        if (!0 !== t[At]) {
          r.loading = 1;
          return;
        }
      } else
        (t = e.createElement(`link`)),
          (t[At] = !0),
          (t.onload = t.onerror = Lt.bind(null, t)),
          np(t, `link`, n),
          It(t),
          e.head.appendChild(t);
      (r.preload = t),
        t.addEventListener(`load`, function () {
          return (r.loading |= 1);
        }),
        t.addEventListener(`error`, function () {
          return (r.loading |= 2);
        });
    }
    function Rm(e) {
      return `[src="` + nn(e) + `"]`;
    }
    function zm(e) {
      return `script[async]` + e;
    }
    function Bm(e, t, n) {
      if ((t.count++, t.instance === null))
        switch (t.type) {
          case `style`:
            var r = e.querySelector(`style[data-href~="` + nn(n.href) + `"]`);
            if (r) return (t.instance = r), It(r), r;
            var i = E({}, n, {
              "data-href": n.href,
              "data-precedence": n.precedence,
              href: null,
              precedence: null,
            });
            return (
              (r = (e.ownerDocument || e).createElement(`style`)),
              It(r),
              np(r, `style`, i),
              Vm(r, n.precedence, e),
              (t.instance = r)
            );
          case `stylesheet`:
            i = Pm(n.href);
            var a = e.querySelector(Fm(i));
            if (a) return (t.state.loading |= 4), (t.instance = a), It(a), a;
            (r = Im(n)),
              (i = vm.get(i)) && Hm(r, i),
              (a = (e.ownerDocument || e).createElement(`link`)),
              It(a);
            var o = a;
            return (
              (o._p = new Promise(function (e, t) {
                (o.onload = e), (o.onerror = t);
              })),
              np(a, `link`, r),
              (t.state.loading |= 4),
              Vm(a, n.precedence, e),
              (t.instance = a)
            );
          case `script`:
            return (
              (a = Rm(n.src)),
              (i = e.querySelector(zm(a)))
                ? ((t.instance = i), It(i), i)
                : ((r = n),
                  (i = vm.get(a)) && ((r = E({}, n)), Um(r, i)),
                  (e = e.ownerDocument || e),
                  (i = e.createElement(`script`)),
                  It(i),
                  np(i, `link`, r),
                  e.head.appendChild(i),
                  (t.instance = i))
            );
          case `void`:
            return null;
          default:
            throw Error(s(443, t.type));
        }
      else
        t.type === `stylesheet` &&
          !(t.state.loading & 4) &&
          ((r = t.instance), (t.state.loading |= 4), Vm(r, n.precedence, e));
      return t.instance;
    }
    function Vm(e, t, n) {
      for (
        var r = n.querySelectorAll(
            `link[rel="stylesheet"][data-precedence],style[data-precedence]`
          ),
          i = r.length ? r[r.length - 1] : null,
          a = i,
          o = 0;
        o < r.length;
        o++
      ) {
        var s = r[o];
        if (s.dataset.precedence === t) a = s;
        else if (a !== i) break;
      }
      a
        ? a.parentNode.insertBefore(e, a.nextSibling)
        : ((t = n.nodeType === 9 ? n.head : n),
          t.insertBefore(e, t.firstChild));
    }
    function Hm(e, t) {
      (e.crossOrigin ??= t.crossOrigin),
        (e.referrerPolicy ??= t.referrerPolicy),
        (e.title ??= t.title);
    }
    function Um(e, t) {
      (e.crossOrigin ??= t.crossOrigin),
        (e.referrerPolicy ??= t.referrerPolicy),
        (e.integrity ??= t.integrity);
    }
    var Wm = null;
    function Gm(e, t, n) {
      if (Wm === null) {
        var r = new Map(),
          i = (Wm = new Map());
        i.set(n, r);
      } else (i = Wm), (r = i.get(n)), r || ((r = new Map()), i.set(n, r));
      if (r.has(e)) return r;
      for (
        r.set(e, null), n = n.getElementsByTagName(e), i = 0;
        i < n.length;
        i++
      ) {
        var a = n[i];
        if (
          !(
            a[kt] ||
            a[Ct] ||
            (e === `link` && a.getAttribute(`rel`) === `stylesheet`)
          ) &&
          a.namespaceURI !== `http://www.w3.org/2000/svg`
        ) {
          var o = a.getAttribute(t) || ``;
          o = e + o;
          var s = r.get(o);
          s ? s.push(a) : r.set(o, [a]);
        }
      }
      return r;
    }
    function Km(e, t, n) {
      (e = e.ownerDocument || e),
        e.head.insertBefore(
          n,
          t === `title` ? e.querySelector(`head > title`) : null
        );
    }
    function qm(e, t, n) {
      if (n === 1 || t.itemProp != null) return !1;
      switch (e) {
        case `meta`:
        case `title`:
          return !0;
        case `style`:
          if (
            typeof t.precedence != `string` ||
            typeof t.href != `string` ||
            t.href === ``
          )
            break;
          return !0;
        case `link`:
          if (
            typeof t.rel != `string` ||
            typeof t.href != `string` ||
            t.href === `` ||
            t.onLoad ||
            t.onError
          )
            break;
          switch (t.rel) {
            case `stylesheet`:
              return (
                (e = t.disabled), typeof t.precedence == `string` && e == null
              );
            default:
              return !0;
          }
        case `script`:
          if (
            t.async &&
            typeof t.async != `function` &&
            typeof t.async != `symbol` &&
            !t.onLoad &&
            !t.onError &&
            t.src &&
            typeof t.src == `string`
          )
            return !0;
      }
      return !1;
    }
    function Jm(e, t) {
      return (
        e === `img` &&
        t.src != null &&
        t.src !== `` &&
        t.onLoad == null &&
        t.loading !== `lazy`
      );
    }
    function Ym(e) {
      return !(e.type === `stylesheet` && !(e.state.loading & 3));
    }
    function Xm(e) {
      return (
        (e.width || 100) *
        (e.height || 100) *
        (typeof devicePixelRatio == `number` ? devicePixelRatio : 1) *
        0.25
      );
    }
    function Zm(e, t) {
      typeof t.decode == `function` &&
        (e.imgCount++,
        t.complete || ((e.imgBytes += Xm(t)), e.suspenseyImages.push(t)),
        (e = rh.bind(e)),
        t.decode().then(e, e));
    }
    function Qm(e, t, n, r) {
      if (
        n.type === `stylesheet` &&
        (typeof r.media != `string` || !1 !== matchMedia(r.media).matches) &&
        !(n.state.loading & 4)
      ) {
        if (n.instance === null) {
          var i = Pm(r.href),
            a = t.querySelector(Fm(i));
          if (a) {
            (t = a._p),
              typeof t == `object` &&
                t &&
                typeof t.then == `function` &&
                (e.count++, (e = nh.bind(e)), t.then(e, e)),
              (n.state.loading |= 4),
              (n.instance = a),
              It(a);
            return;
          }
          (a = t.ownerDocument || t),
            (r = Im(r)),
            (i = vm.get(i)) && Hm(r, i),
            (a = a.createElement(`link`)),
            It(a);
          var o = a;
          (o._p = new Promise(function (e, t) {
            (o.onload = e), (o.onerror = t);
          })),
            np(a, `link`, r),
            (n.instance = a);
        }
        e.stylesheets === null && (e.stylesheets = new Map()),
          e.stylesheets.set(n, t),
          (t = n.state.preload) &&
            !(n.state.loading & 3) &&
            (e.count++,
            (n = nh.bind(e)),
            t.addEventListener(`load`, n),
            t.addEventListener(`error`, n));
      }
    }
    var $m = 0;
    function eh(e, t) {
      return (
        e.stylesheets && e.count === 0 && ah(e, e.stylesheets),
        0 < e.count || 0 < e.imgCount
          ? function (n) {
              var r = setTimeout(function () {
                if ((e.stylesheets && ah(e, e.stylesheets), e.unsuspend)) {
                  var t = e.unsuspend;
                  (e.unsuspend = null), t();
                }
              }, 6e4 + t);
              0 < e.imgBytes && $m === 0 && ($m = 62500 * op());
              var i = setTimeout(function () {
                if (
                  ((e.waitingForImages = !1),
                  e.count === 0 &&
                    (e.stylesheets && ah(e, e.stylesheets), e.unsuspend))
                ) {
                  var t = e.unsuspend;
                  (e.unsuspend = null), t();
                }
              }, (e.imgBytes > $m ? 50 : 800) + t);
              return (
                (e.unsuspend = n),
                function () {
                  (e.unsuspend = null), clearTimeout(r), clearTimeout(i);
                }
              );
            }
          : null
      );
    }
    function th(e) {
      if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
        if (e.stylesheets) ah(e, e.stylesheets);
        else if (e.unsuspend) {
          var t = e.unsuspend;
          (e.unsuspend = null), t();
        }
      }
    }
    function nh() {
      this.count--, th(this);
    }
    function rh() {
      this.imgCount--, th(this);
    }
    var ih = null;
    function ah(e, t) {
      (e.stylesheets = null),
        e.unsuspend !== null &&
          (e.count++,
          (ih = new Map()),
          t.forEach(oh, e),
          (ih = null),
          nh.call(e));
    }
    function oh(e, t) {
      if (!(t.state.loading & 4)) {
        var n = ih.get(e);
        if (n) var r = n.get(null);
        else {
          (n = new Map()), ih.set(e, n);
          for (
            var i = e.querySelectorAll(
                `link[data-precedence],style[data-precedence]`
              ),
              a = 0;
            a < i.length;
            a++
          ) {
            var o = i[a];
            (o.nodeName === `LINK` || o.getAttribute(`media`) !== `not all`) &&
              (n.set(o.dataset.precedence, o), (r = o));
          }
          r && n.set(null, r);
        }
        (i = t.instance),
          (o = i.getAttribute(`data-precedence`)),
          (a = n.get(o) || r),
          a === r && n.set(null, i),
          n.set(o, i),
          this.count++,
          (r = nh.bind(this)),
          i.addEventListener(`load`, r),
          i.addEventListener(`error`, r),
          a
            ? a.parentNode.insertBefore(i, a.nextSibling)
            : ((e = e.nodeType === 9 ? e.head : e),
              e.insertBefore(i, e.firstChild)),
          (t.state.loading |= 4);
      }
    }
    var sh = {
      $$typeof: A,
      Provider: null,
      Consumer: null,
      _currentValue: ve,
      _currentValue2: ve,
      _threadCount: 0,
    };
    function ch(e, t, n, r, i, a, o, s, c) {
      (this.tag = 1),
        (this.containerInfo = e),
        (this.pingCache = this.current = this.pendingChildren = null),
        (this.timeoutHandle = -1),
        (this.callbackNode =
          this.next =
          this.pendingContext =
          this.context =
          this.cancelPendingCommit =
            null),
        (this.callbackPriority = 0),
        (this.expirationTimes = ft(-1)),
        (this.entangledLanes =
          this.shellSuspendCounter =
          this.errorRecoveryDisabledLanes =
          this.expiredLanes =
          this.warmLanes =
          this.pingedLanes =
          this.suspendedLanes =
          this.pendingLanes =
            0),
        (this.entanglements = ft(0)),
        (this.hiddenUpdates = ft(null)),
        (this.identifierPrefix = r),
        (this.onUncaughtError = i),
        (this.onCaughtError = a),
        (this.onRecoverableError = o),
        (this.pooledCache = null),
        (this.pooledCacheLanes = 0),
        (this.formState = c),
        (this.transitionTypes = null),
        (this.incompleteTransitions = new Map());
    }
    function lh(e, t, n, r, i, a, o, s, c, l, u, d) {
      return (
        (e = new ch(e, t, n, o, c, l, u, d, s)),
        (t = 1),
        !0 === a && (t |= 24),
        (a = Mi(3, null, null, t)),
        (e.current = a),
        (a.stateNode = e),
        (t = ja()),
        t.refCount++,
        (e.pooledCache = t),
        t.refCount++,
        (a.memoizedState = { element: r, isDehydrated: n, cache: t }),
        mo(a),
        e
      );
    }
    function uh(e) {
      return e ? ((e = Ai), e) : Ai;
    }
    function dh(e, t, n, r, i, a) {
      (i = uh(i)),
        r.context === null ? (r.context = i) : (r.pendingContext = i),
        (r = go(t)),
        (r.payload = { element: n }),
        (a = a === void 0 ? null : a),
        a !== null && (r.callback = a),
        (n = _o(e, r, t)),
        n !== null && (Pd(n, e, t), vo(n, e, t));
    }
    function fh(e, t) {
      if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
        var n = e.retryLane;
        e.retryLane = n !== 0 && n < t ? n : t;
      }
    }
    function ph(e, t) {
      fh(e, t), (e = e.alternate) && fh(e, t);
    }
    function mh(e) {
      if (e.tag === 13 || e.tag === 31) {
        var t = Di(e, 67108864);
        t !== null && Pd(t, e, 67108864), ph(e, 67108864);
      }
    }
    function hh(e) {
      if (e.tag === 13 || e.tag === 31) {
        var t = jd();
        t = vt(t);
        var n = Di(e, t);
        n !== null && Pd(n, e, t), ph(e, t);
      }
    }
    var gh = !0;
    function _h(e, t, n, r) {
      var i = N.T;
      N.T = null;
      var a = P.p;
      try {
        (P.p = 2), yh(e, t, n, r);
      } finally {
        (P.p = a), (N.T = i);
      }
    }
    function vh(e, t, n, r) {
      var i = N.T;
      N.T = null;
      var a = P.p;
      try {
        (P.p = 8), yh(e, t, n, r);
      } finally {
        (P.p = a), (N.T = i);
      }
    }
    function yh(e, t, n, r) {
      if (gh) {
        var i = bh(r);
        if (i === null) Kf(e, t, r, xh, n), Mh(e, r);
        else if (Ph(i, e, t, n, r)) r.stopPropagation();
        else if ((Mh(e, r), t & 4 && -1 < jh.indexOf(e))) {
          for (; i !== null; ) {
            var a = Nt(i);
            if (a !== null)
              switch (a.tag) {
                case 3:
                  if (
                    ((a = a.stateNode), a.current.memoizedState.isDehydrated)
                  ) {
                    var o = ot(a.pendingLanes);
                    if (o !== 0) {
                      var s = a;
                      for (s.pendingLanes |= 2, s.entangledLanes |= 2; o; ) {
                        var c = 1 << (31 - $e(o));
                        (s.entanglements[1] |= c), (o &= ~c);
                      }
                      Ef(a), !(K & 6) && ((gd = Ve() + 500), Df(0, !1));
                    }
                  }
                  break;
                case 31:
                case 13:
                  (s = Di(a, 2)), s !== null && Pd(s, a, 2), zd(), ph(a, 2);
              }
            if (((a = bh(r)), a === null && Kf(e, t, r, xh, n), a === i)) break;
            i = a;
          }
          i !== null && r.stopPropagation();
        } else Kf(e, t, r, null, n);
      }
    }
    function bh(e) {
      return (e = bn(e)), Sh(e);
    }
    var xh = null;
    function Sh(e) {
      if (((xh = null), (e = Mt(e)), e !== null)) {
        var t = l(e);
        if (t === null) e = null;
        else {
          var n = t.tag;
          if (n === 13) {
            if (((e = u(t)), e !== null)) return e;
            e = null;
          } else if (n === 31) {
            if (((e = d(t)), e !== null)) return e;
            e = null;
          } else if (n === 3) {
            if (t.stateNode.current.memoizedState.isDehydrated)
              return t.tag === 3 ? t.stateNode.containerInfo : null;
            e = null;
          } else t !== e && (e = null);
        }
      }
      return (xh = e), null;
    }
    function Ch(e) {
      switch (e) {
        case `beforetoggle`:
        case `cancel`:
        case `click`:
        case `close`:
        case `contextmenu`:
        case `copy`:
        case `cut`:
        case `auxclick`:
        case `dblclick`:
        case `dragend`:
        case `dragstart`:
        case `drop`:
        case `focusin`:
        case `focusout`:
        case `input`:
        case `invalid`:
        case `keydown`:
        case `keypress`:
        case `keyup`:
        case `mousedown`:
        case `mouseup`:
        case `paste`:
        case `pause`:
        case `play`:
        case `pointercancel`:
        case `pointerdown`:
        case `pointerup`:
        case `ratechange`:
        case `reset`:
        case `seeked`:
        case `submit`:
        case `toggle`:
        case `touchcancel`:
        case `touchend`:
        case `touchstart`:
        case `volumechange`:
        case `change`:
        case `selectionchange`:
        case `textInput`:
        case `compositionstart`:
        case `compositionend`:
        case `compositionupdate`:
        case `beforeblur`:
        case `afterblur`:
        case `beforeinput`:
        case `blur`:
        case `fullscreenchange`:
        case `fullscreenerror`:
        case `focus`:
        case `hashchange`:
        case `popstate`:
        case `select`:
        case `selectstart`:
          return 2;
        case `drag`:
        case `dragenter`:
        case `dragexit`:
        case `dragleave`:
        case `dragover`:
        case `mousemove`:
        case `mouseout`:
        case `mouseover`:
        case `pointermove`:
        case `pointerout`:
        case `pointerover`:
        case `resize`:
        case `scroll`:
        case `touchmove`:
        case `wheel`:
        case `mouseenter`:
        case `mouseleave`:
        case `pointerenter`:
        case `pointerleave`:
          return 8;
        case `message`:
          switch (He()) {
            case Ue:
              return 2;
            case We:
              return 8;
            case Ge:
            case Ke:
              return 32;
            case qe:
              return 268435456;
            default:
              return 32;
          }
        default:
          return 32;
      }
    }
    var wh = !1,
      Th = null,
      Eh = null,
      Dh = null,
      Oh = new Map(),
      kh = new Map(),
      Ah = [],
      jh =
        `mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(
          ` `
        );
    function Mh(e, t) {
      switch (e) {
        case `focusin`:
        case `focusout`:
          Th = null;
          break;
        case `dragenter`:
        case `dragleave`:
          Eh = null;
          break;
        case `mouseover`:
        case `mouseout`:
          Dh = null;
          break;
        case `pointerover`:
        case `pointerout`:
          Oh.delete(t.pointerId);
          break;
        case `gotpointercapture`:
        case `lostpointercapture`:
          kh.delete(t.pointerId);
      }
    }
    function Nh(e, t, n, r, i, a) {
      return e === null || e.nativeEvent !== a
        ? ((e = {
            blockedOn: t,
            domEventName: n,
            eventSystemFlags: r,
            nativeEvent: a,
            targetContainers: [i],
          }),
          t !== null && ((t = Nt(t)), t !== null && mh(t)),
          e)
        : ((e.eventSystemFlags |= r),
          (t = e.targetContainers),
          i !== null && t.indexOf(i) === -1 && t.push(i),
          e);
    }
    function Ph(e, t, n, r, i) {
      switch (t) {
        case `focusin`:
          return (Th = Nh(Th, e, t, n, r, i)), !0;
        case `dragenter`:
          return (Eh = Nh(Eh, e, t, n, r, i)), !0;
        case `mouseover`:
          return (Dh = Nh(Dh, e, t, n, r, i)), !0;
        case `pointerover`:
          var a = i.pointerId;
          return Oh.set(a, Nh(Oh.get(a) || null, e, t, n, r, i)), !0;
        case `gotpointercapture`:
          return (
            (a = i.pointerId),
            kh.set(a, Nh(kh.get(a) || null, e, t, n, r, i)),
            !0
          );
      }
      return !1;
    }
    function Fh(e) {
      var t = Mt(e.target);
      if (t !== null) {
        var n = l(t);
        if (n !== null) {
          if (((t = n.tag), t === 13)) {
            if (((t = u(n)), t !== null)) {
              (e.blockedOn = t),
                xt(e.priority, function () {
                  hh(n);
                });
              return;
            }
          } else if (t === 31) {
            if (((t = d(n)), t !== null)) {
              (e.blockedOn = t),
                xt(e.priority, function () {
                  hh(n);
                });
              return;
            }
          } else if (
            t === 3 &&
            n.stateNode.current.memoizedState.isDehydrated
          ) {
            e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
            return;
          }
        }
      }
      e.blockedOn = null;
    }
    function Ih(e) {
      if (e.blockedOn !== null) return !1;
      for (var t = e.targetContainers; 0 < t.length; ) {
        var n = bh(e.nativeEvent);
        if (n === null) {
          n = e.nativeEvent;
          var r = new n.constructor(n.type, n);
          (yn = r), n.target.dispatchEvent(r), (yn = null);
        } else return (t = Nt(n)), t !== null && mh(t), (e.blockedOn = n), !1;
        t.shift();
      }
      return !0;
    }
    function Lh(e, t, n) {
      Ih(e) && n.delete(t);
    }
    function Rh() {
      (wh = !1),
        Th !== null && Ih(Th) && (Th = null),
        Eh !== null && Ih(Eh) && (Eh = null),
        Dh !== null && Ih(Dh) && (Dh = null),
        Oh.forEach(Lh),
        kh.forEach(Lh);
    }
    function zh(e, n) {
      e.blockedOn === n &&
        ((e.blockedOn = null),
        wh ||
          ((wh = !0),
          t.unstable_scheduleCallback(t.unstable_NormalPriority, Rh)));
    }
    var Bh = null;
    function Vh(e) {
      Bh !== e &&
        ((Bh = e),
        t.unstable_scheduleCallback(t.unstable_NormalPriority, function () {
          Bh === e && (Bh = null);
          for (var t = 0; t < e.length; t += 3) {
            var n = e[t],
              r = e[t + 1],
              i = e[t + 2];
            if (typeof r != `function`) {
              if (Sh(r || n) === null) continue;
              break;
            }
            var a = Nt(n);
            a !== null &&
              (e.splice(t, 3),
              (t -= 3),
              ec(
                a,
                { pending: !0, data: i, method: n.method, action: r },
                r,
                i
              ));
          }
        }));
    }
    function Hh(e) {
      function t(t) {
        return zh(t, e);
      }
      Th !== null && zh(Th, e),
        Eh !== null && zh(Eh, e),
        Dh !== null && zh(Dh, e),
        Oh.forEach(t),
        kh.forEach(t);
      for (var n = 0; n < Ah.length; n++) {
        var r = Ah[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
      for (; 0 < Ah.length && ((n = Ah[0]), n.blockedOn === null); )
        Fh(n), n.blockedOn === null && Ah.shift();
      if (((n = (e.ownerDocument || e).$$reactFormReplay), n != null))
        for (r = 0; r < n.length; r += 3) {
          var i = n[r],
            a = n[r + 1],
            o = i[R] || null;
          if (typeof a == `function`) o || Vh(n);
          else if (o) {
            var s = null;
            if (a && a.hasAttribute(`formAction`)) {
              if (((i = a), (o = a[R] || null))) s = o.formAction;
              else if (Sh(i) !== null) continue;
            } else s = o.action;
            typeof s == `function`
              ? (n[r + 1] = s)
              : (n.splice(r, 3), (r -= 3)),
              Vh(n);
          }
        }
    }
    function Uh() {
      function e(e) {
        e.canIntercept &&
          e.info === `react-transition` &&
          e.intercept({
            handler: function () {
              return new Promise(function (e) {
                return (i = e);
              });
            },
            focusReset: `manual`,
            scroll: `manual`,
          });
      }
      function t() {
        i !== null && (i(), (i = null)), r || setTimeout(n, 20);
      }
      function n() {
        if (!r && !navigation.transition) {
          var e = navigation.currentEntry;
          e &&
            e.url != null &&
            navigation.navigate(e.url, {
              state: e.getState(),
              info: `react-transition`,
              history: `replace`,
            });
        }
      }
      if (typeof navigation == `object`) {
        var r = !1,
          i = null;
        return (
          navigation.addEventListener(`navigate`, e),
          navigation.addEventListener(`navigatesuccess`, t),
          navigation.addEventListener(`navigateerror`, t),
          setTimeout(n, 100),
          function () {
            (r = !0),
              navigation.removeEventListener(`navigate`, e),
              navigation.removeEventListener(`navigatesuccess`, t),
              navigation.removeEventListener(`navigateerror`, t),
              i !== null && (i(), (i = null));
          }
        );
      }
    }
    function Wh(e) {
      this._internalRoot = e;
    }
    (Gh.prototype.render = Wh.prototype.render =
      function (e) {
        var t = this._internalRoot;
        if (t === null) throw Error(s(409));
        var n = t.current;
        dh(n, jd(), e, t, null, null);
      }),
      (Gh.prototype.unmount = Wh.prototype.unmount =
        function () {
          var e = this._internalRoot;
          if (e !== null) {
            this._internalRoot = null;
            var t = e.containerInfo;
            dh(e.current, 2, null, e, null, null), zd(), (t[wt] = null);
          }
        });
    function Gh(e) {
      this._internalRoot = e;
    }
    Gh.prototype.unstable_scheduleHydration = function (e) {
      if (e) {
        var t = bt();
        e = { blockedOn: null, target: e, priority: t };
        for (var n = 0; n < Ah.length && t !== 0 && t < Ah[n].priority; n++);
        Ah.splice(n, 0, e), n === 0 && Fh(e);
      }
    };
    var Kh = r.version;
    if (Kh !== `19.3.1`) throw Error(s(527, Kh, `19.3.1`));
    P.findDOMNode = function (e) {
      var t = e._reactInternals;
      if (t === void 0)
        throw typeof e.render == `function`
          ? Error(s(188))
          : ((e = Object.keys(e).join(`,`)), Error(s(268, e)));
      return (
        (e = p(t)),
        (e = e === null ? null : m(e)),
        (e = e === null ? null : e.stateNode),
        e
      );
    };
    var qh = {
      bundleType: 0,
      version: `19.3.1`,
      rendererPackageName: `react-dom`,
      currentDispatcherRef: N,
      reconcilerVersion: `19.3.1`,
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u`) {
      var Jh = __REACT_DEVTOOLS_GLOBAL_HOOK__;
      if (!Jh.isDisabled && Jh.supportsFiber)
        try {
          (Xe = Jh.inject(qh)), (Ze = Jh);
        } catch {}
    }
    e.createRoot = function (e, t) {
      if (!c(e)) throw Error(s(299));
      var n = !1,
        r = ``,
        i = Cc,
        a = wc,
        o = Tc;
      return (
        t != null &&
          (!0 === t.unstable_strictMode && (n = !0),
          t.identifierPrefix !== void 0 && (r = t.identifierPrefix),
          t.onUncaughtError !== void 0 && (i = t.onUncaughtError),
          t.onCaughtError !== void 0 && (a = t.onCaughtError),
          t.onRecoverableError !== void 0 && (o = t.onRecoverableError)),
        (t = lh(e, 1, !1, null, null, n, r, null, i, a, o, Uh)),
        (e[wt] = t.current),
        Wf(e),
        new Wh(t)
      );
    };
  }),
  c = e((e, t) => {
    function n() {
      if (
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u` &&
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == `function`
      )
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
        } catch (e) {
          console.error(e);
        }
    }
    n(), (t.exports = s());
  }),
  l = n(),
  u = c(),
  d = e((e) => {
    var t = Symbol.for(`react.transitional.element`),
      n = Symbol.for(`react.fragment`);
    function r(e, n, r) {
      var i = null;
      if (
        (r !== void 0 && (i = `` + r),
        n.key !== void 0 && (i = `` + n.key),
        `key` in n)
      )
        for (var a in ((r = {}), n)) a !== `key` && (r[a] = n[a]);
      else r = n;
      return (
        (n = r.ref),
        { $$typeof: t, type: e, key: i, ref: n === void 0 ? null : n, props: r }
      );
    }
    (e.Fragment = n), (e.jsx = r), (e.jsxs = r);
  }),
  f = e((e, t) => {
    t.exports = d();
  })(),
  p = `./background.webp`;
function m() {
  return (0, f.jsxs)(`div`, {
    className: `room`,
    "aria-hidden": `true`,
    children: [
      (0, f.jsx)(`div`, {
        className: `room-box`,
        children: (0, f.jsx)(`img`, {
          className: `room-img`,
          src: p,
          alt: ``,
          decoding: `async`,
          fetchPriority: `high`,
        }),
      }),
      (0, f.jsx)(`div`, { className: `room-veil` }),
    ],
  });
}
var h = {
  video: `M3.8 8.5A2.5 2.5 0 0 1 6.3 6h7.4a2.5 2.5 0 0 1 2.5 2.5v7a2.5 2.5 0 0 1-2.5 2.5H6.3a2.5 2.5 0 0 1-2.5-2.5v-7Zm12.4 2.2 3.1-2.1c.5-.4 1.2 0 1.2.6v5.6c0 .6-.7 1-1.2.6l-3.1-2.1`,
  user: `M12 11.4a3.7 3.7 0 1 0 0-7.4 3.7 3.7 0 0 0 0 7.4Zm-6.4 8.6c0-3.3 2.9-5.6 6.4-5.6s6.4 2.3 6.4 5.6`,
  users: `M9.2 11.2a3.4 3.4 0 1 0 0-6.8 3.4 3.4 0 0 0 0 6.8Zm-5.7 8.3c0-3 2.6-5.2 5.7-5.2s5.7 2.2 5.7 5.2M16 4.7a3.2 3.2 0 0 1 0 6.1m2 3.6c1.6.6 2.6 2.4 2.6 4.6`,
  chat: `M12 19.6a7.6 7.6 0 1 0-6.7-4l-1 4.2 4.3-1c1 .5 2.2.8 3.4.8Z`,
  gear: `M18.72 10.45 21.12 10.8v2.4l-2.4.35-.87 2.11 1.45 1.94-1.7 1.7-1.94-1.45-2.11.87-.35 2.4h-2.4l-.35-2.4-2.11-.87-1.94 1.45-1.7-1.7 1.45-1.94-.87-2.11-2.4-.35v-2.4l2.4-.35.87-2.11L4.7 6.4l1.7-1.7 1.94 1.45 2.11-.87.35-2.4h2.4l.35 2.4 2.11.87 1.94-1.45 1.7 1.7-1.45 1.94.87 2.11ZM12 14.8a2.8 2.8 0 1 0 0-5.6 2.8 2.8 0 0 0 0 5.6Z`,
  logout: `M10 4.5H6.5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2H10m4-11.5 4 4-4 4m4-4H9`,
  plus: `M12 5v14M5 12h14`,
  plusCircle: `M12 20.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17ZM12 8.6v6.8M8.6 12h6.8`,
  arrowRight: `M5 12h14m-5.5-5.5L19 12l-5.5 5.5`,
  arrowUpRight: `M6.5 17.5l11-11m0 0v8m0-8h-8`,
  arrowDownRight: `M6.5 6.5l11 11m0 0v-8m0 8h-8`,
  chevLeft: `M14.5 6.5 9 12l5.5 5.5`,
  chevRight: `M9.5 6.5 15 12l-5.5 5.5`,
  chevDown: `M6.5 9.5 12 15l5.5-5.5`,
  close: `m6.5 6.5 11 11m0-11-11 11`,
  check: `m5.5 12.5 4.3 4.3 8.7-9.6`,
  calendar: `M4.8 8a2.5 2.5 0 0 1 2.5-2.5h9.4A2.5 2.5 0 0 1 19.2 8v9a2.5 2.5 0 0 1-2.5 2.5H7.3A2.5 2.5 0 0 1 4.8 17V8Zm3.2-4v3m8-3v3M4.8 10.5h14.4`,
  eye: `M2.8 12s3.4-6.2 9.2-6.2 9.2 6.2 9.2 6.2-3.4 6.2-9.2 6.2S2.8 12 2.8 12Zm9.2 2.6a2.6 2.6 0 1 0 0-5.2 2.6 2.6 0 0 0 0 5.2Z`,
  comment: `M12 19.6a7.6 7.6 0 1 0-6.7-4l-1 4.2 4.3-1c1 .5 2.2.8 3.4.8Z`,
  bell: `M12 3.5a5.6 5.6 0 0 0-5.6 5.6v2.7c0 .9-.4 2-.9 2.7l-1 1.5c-.6.9 0 2.2 1.1 2.2h12.8c1.1 0 1.7-1.3 1.1-2.2l-1-1.5a5 5 0 0 1-.9-2.7V9.1A5.6 5.6 0 0 0 12 3.5Zm-2.5 15a2.5 2.5 0 0 0 5 0`,
  bellOff: `M9.5 18.5a2.5 2.5 0 0 0 5 0m3.1-5.2V9.1a5.6 5.6 0 0 0-9.3-4.2M6.4 8.4v3.4c0 .9-.4 2-.9 2.7l-1 1.5c-.6.9 0 2.2 1.1 2.2h11.9M3.8 3.8l16.4 16.4`,
  link: `M10.2 13.8a3.6 3.6 0 0 0 5.1 0l3-3a3.6 3.6 0 0 0-5.1-5.1l-1 1m1.6 3.5a3.6 3.6 0 0 0-5.1 0l-3 3a3.6 3.6 0 0 0 5.1 5.1l1-1`,
  clover: `M9 11.8a2.9 2.9 0 1 1 0-5.8 2.9 2.9 0 0 1 0 5.8Zm6 0a2.9 2.9 0 1 1 0-5.8 2.9 2.9 0 0 1 0 5.8Zm-6 6.2a2.9 2.9 0 1 1 0-5.8 2.9 2.9 0 0 1 0 5.8Zm6 0a2.9 2.9 0 1 1 0-5.8 2.9 2.9 0 0 1 0 5.8Z`,
  sparkle: `M12 3.5c.6 4.3 2.2 5.9 6.5 6.5-4.3.6-5.9 2.2-6.5 6.5-.6-4.3-2.2-5.9-6.5-6.5 4.3-.6 5.9-2.2 6.5-6.5Zm6 11.5c.3 1.9 1 2.6 2.9 2.9-1.9.3-2.6 1-2.9 2.9-.3-1.9-1-2.6-2.9-2.9 1.9-.3 2.6-1 2.9-2.9Z`,
  upload: `M12 15.5V4.5m-4 4 4-4 4 4M5 15v2.5A2.5 2.5 0 0 0 7.5 20h9a2.5 2.5 0 0 0 2.5-2.5V15`,
  download: `M12 4.5v11m-4-4 4 4 4-4M5 15v2.5A2.5 2.5 0 0 0 7.5 20h9a2.5 2.5 0 0 0 2.5-2.5V15`,
  search: `M11 18.5a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15Zm9.5 2-4.2-4.2`,
  send: `M20.5 3.5 10.6 13.4M20.5 3.5l-6.3 17-3.6-7.1-7.1-3.6 17-6.3Z`,
  play: `M8.5 5.5v13l10-6.5-10-6.5Z`,
  clock: `M12 20.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17ZM12 7.5V12l3 2`,
  mapPin: `M12 20.5s-6.5-5.4-6.5-10.4a6.5 6.5 0 0 1 13 0c0 5-6.5 10.4-6.5 10.4Zm0-8a2.4 2.4 0 1 0 0-4.8 2.4 2.4 0 0 0 0 4.8Z`,
  mail: `M4 7.5A2.5 2.5 0 0 1 6.5 5h11A2.5 2.5 0 0 1 20 7.5v9a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 16.5v-9Zm.6-.8 6.2 4.6a2 2 0 0 0 2.4 0l6.2-4.6`,
  lock: `M6.5 11h11a1.5 1.5 0 0 1 1.5 1.5v6a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 18.5v-6A1.5 1.5 0 0 1 6.5 11Zm2-.1V8a3.5 3.5 0 0 1 7 0v3M12 14.5v2`,
  star: `m12 4 2.4 5 5.4.6-4 3.7 1.1 5.4L12 16l-4.9 2.7 1.1-5.4-4-3.7 5.4-.6L12 4Z`,
  shield: `M12 3.8 5.5 6.3v5.2c0 4.1 2.8 7.4 6.5 8.7 3.7-1.3 6.5-4.6 6.5-8.7V6.3L12 3.8Zm-2.8 8.4 2 2 3.8-4`,
  bolt: `M13 3.5 5.5 13h6l-1 7.5 7.5-9.5h-6l1-7.5Z`,
  moon: `M20 14.2A8.3 8.3 0 0 1 9.8 4a8.3 8.3 0 1 0 10.2 10.2Z`,
  sun: `M12 16.2a4.2 4.2 0 1 0 0-8.4 4.2 4.2 0 0 0 0 8.4ZM12 3v1.8m0 14.4V21M3 12h1.8m14.4 0H21M5.6 5.6l1.3 1.3m10.2 10.2 1.3 1.3M5.6 18.4l1.3-1.3M17.1 6.9l1.3-1.3`,
  briefcase: `M4 9a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8.5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9Zm5-2V5.8C9 5.1 9.5 4.5 10.3 4.5h3.4c.8 0 1.3.6 1.3 1.3V7M4 12.5h16`,
  dollar: `M12 20.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17Zm2.6-11.3c-.4-.9-1.4-1.5-2.6-1.5-1.5 0-2.6.8-2.6 2s1.1 1.7 2.6 2 2.7.8 2.7 2.1-1.2 2.1-2.7 2.1c-1.3 0-2.3-.6-2.7-1.6M12 6.2v1.5m0 8.6v1.5`,
  server: `M5 5.5A1.5 1.5 0 0 1 6.5 4h11A1.5 1.5 0 0 1 19 5.5v3A1.5 1.5 0 0 1 17.5 10h-11A1.5 1.5 0 0 1 5 8.5v-3Zm0 10A1.5 1.5 0 0 1 6.5 14h11a1.5 1.5 0 0 1 1.5 1.5v3a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 18.5v-3ZM8 7h.01M8 17h.01`,
  clipboard: `M9 4.5h6v2.2H9V4.5Zm6 1H17a1.5 1.5 0 0 1 1.5 1.5v12a1.5 1.5 0 0 1-1.5 1.5H7A1.5 1.5 0 0 1 5.5 19V7A1.5 1.5 0 0 1 7 5.5h2m0 7 2 2 4-4`,
  megaphone: `M4.5 10v4a1 1 0 0 0 1 1h2l6.5 4V5L7.5 9h-2a1 1 0 0 0-1 1Zm13-1.5a4.5 4.5 0 0 1 0 7M8 15l1 4.5`,
  headset: `M4.5 14v-2a7.5 7.5 0 0 1 15 0v2m-15 0v2a2 2 0 0 0 2 2h1v-6h-1a2 2 0 0 0-2 2Zm15 0v2a2 2 0 0 1-2 2h-1v-6h1a2 2 0 0 1 2 2Zm-3 4c0 1.5-1.5 2.5-4 2.5`,
  archive: `M4 5.5h16v3.5H4V5.5Zm1.5 3.5V18a1.5 1.5 0 0 0 1.5 1.5h10a1.5 1.5 0 0 0 1.5-1.5V9M10 12.5h4`,
  alert: `M12 4.5 3.5 19h17L12 4.5Zm0 5.5v4m0 2.6h.01`,
  pie: `M11 4.5a7.5 7.5 0 1 0 8.5 8.5H11V4.5Zm3-1v6.5h6.5A6.5 6.5 0 0 0 14 3.5Z`,
  home: `M4.5 10.5 12 4.5l7.5 6V19a1.5 1.5 0 0 1-1.5 1.5h-3.5V15h-5v5.5H6A1.5 1.5 0 0 1 4.5 19v-8.5Z`,
  palette: `M12 20.5a8.5 8.5 0 1 1 8.5-8.5c0 2.3-1.9 3.6-4 3.6h-1.8c-1 0-1.7.8-1.7 1.7 0 .5.2.9.5 1.2.3.3.5.7.5 1.2 0 .5-.6.8-2 .8ZM7.6 11.5h.01M9.8 7.7h.01M14.2 7.7h.01M16.5 11.4h.01`,
  refresh: `M19.5 12a7.5 7.5 0 1 1-2.2-5.3M19.5 4.5v4h-4`,
  grid: `M5 5h5.5v5.5H5V5Zm8.5 0H19v5.5h-5.5V5ZM5 13.5h5.5V19H5v-5.5Zm8.5 0H19V19h-5.5v-5.5Z`,
  sliders: `M5 7h9m4 0h1M5 17h3m4 0h7M14 5v4m-6 6v4`,
  help: `M12 20.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17Zm-2.4-10.8a2.5 2.5 0 0 1 4.9.7c0 1.7-2.5 2.2-2.5 3.6m0 2.7h.01`,
  command: `M9 9V6.8A2.3 2.3 0 1 0 6.8 9H9Zm0 0h6m-6 0v6m6-6V6.8A2.3 2.3 0 1 1 17.2 9H15Zm0 0v6m0 0h-6m6 0v2.2a2.3 2.3 0 1 0 2.2-2.2H15Zm-6 0v2.2A2.3 2.3 0 1 1 6.8 15H9Z`,
  more: `M6 12h.01M12 12h.01M18 12h.01`,
  heart: `M12 19.5s-7.5-4.4-7.5-9.6A4.1 4.1 0 0 1 12 7.6a4.1 4.1 0 0 1 7.5 2.3c0 5.2-7.5 9.6-7.5 9.6Z`,
  filter: `M4.5 6h15m-12 6h9m-6 6h3`,
  trend: `M4 16.5 9.5 11l3.5 3.5L20 7.5m0 0h-5m5 0v5`,
  layers: `M12 4.5 3.5 9 12 13.5 20.5 9 12 4.5Zm-8.5 8.3L12 17.3l8.5-4.5M3.5 16.4 12 20.9l8.5-4.5`,
};
function g({
  name: e,
  size: t = 20,
  stroke: n = 1.7,
  className: r,
  style: i,
  title: a,
}) {
  let o = h[e];
  return (0, f.jsx)(`svg`, {
    className: r,
    style: i,
    width: t,
    height: t,
    viewBox: `0 0 24 24`,
    fill: `none`,
    stroke: `currentColor`,
    strokeWidth: n,
    strokeLinecap: `round`,
    strokeLinejoin: `round`,
    role: a ? `img` : void 0,
    "aria-hidden": !a || void 0,
    "aria-label": a,
    children: o ? (0, f.jsx)(`path`, { d: o }) : null,
  });
}
var _ = 1500,
  v = 3600,
  y = () =>
    document.documentElement.dataset.motion === `reduced` ||
    window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,
  b =
    typeof CSS < `u` &&
    CSS.supports?.(`animation-timing-function`, `linear(0, 1)`)
      ? `linear(0, 0.052, 0.173, 0.326, 0.482, 0.626, 0.749, 0.847, 0.92, 0.972, 1.007, 1.027, 1.036, 1.038, 1.036, 1.031, 1.025, 1.019, 1.014, 1.009, 1.006, 1.003, 1.001, 1, 0.999, 0.999, 1)`
      : `cubic-bezier(0.34, 1.56, 0.64, 1)`,
  x = `cubic-bezier(0.22, 1, 0.36, 1)`;
function S(e, t = []) {
  (0, l.useLayoutEffect)(() => {
    let t = e.current;
    if (!t) return;
    let n = [...t.querySelectorAll(`[data-reveal]`)],
      r = new WeakSet(),
      i = new MutationObserver((e) => {
        for (let t of e) {
          let e = t.target;
          r.has(e) &&
            !e.classList.contains(`in`) &&
            e.classList.add(`in`, `shown`);
        }
      });
    if (
      (i.observe(t, {
        attributes: !0,
        attributeFilter: [`class`],
        subtree: !0,
      }),
      y() || !(`IntersectionObserver` in window))
    ) {
      let e = (e) => {
        r.add(e), e.classList.add(`in`, `shown`);
      };
      n.forEach(e);
      let a = new MutationObserver((t) =>
        t.forEach((t) =>
          t.addedNodes.forEach((t) => {
            t.nodeType === 1 &&
              (t.matches(`[data-reveal]`) && e(t),
              t.querySelectorAll(`[data-reveal]`).forEach(e));
          })
        )
      );
      return (
        a.observe(t, { childList: !0, subtree: !0 }),
        () => {
          i.disconnect(), a.disconnect();
        }
      );
    }
    let a = 0,
      o = 0,
      s = new IntersectionObserver(
        (e) => {
          let t = performance.now();
          t - o > 180 && ((a = 0), (o = t)),
            e
              .filter((e) => e.isIntersecting)
              .sort(
                (e, t) =>
                  e.boundingClientRect.top - t.boundingClientRect.top ||
                  e.boundingClientRect.left - t.boundingClientRect.left
              )
              .forEach((e) => {
                let t = e.target;
                t.style.setProperty(`--i`, a++),
                  r.add(t),
                  t.classList.add(`in`),
                  s.unobserve(t);
                let n = () => t.classList.add(`shown`);
                t.addEventListener(`animationend`, function e(r) {
                  r.target !== t ||
                    r.pseudoElement ||
                    (t.removeEventListener(`animationend`, e), n());
                });
              });
        },
        { rootMargin: `0px 0px -6% 0px`, threshold: 0.04 }
      );
    n.forEach((e) => s.observe(e));
    let c = new MutationObserver((e) => {
      for (let t of e)
        t.addedNodes.forEach((e) => {
          if (e.nodeType !== 1) return;
          let t = e.matches(`[data-reveal]`) ? [e] : [];
          t.push(...e.querySelectorAll(`[data-reveal]`)),
            t
              .filter((e) => !e.classList.contains(`in`))
              .forEach((e) => s.observe(e));
        });
    });
    return (
      c.observe(t, { childList: !0, subtree: !0 }),
      () => {
        s.disconnect(), c.disconnect(), i.disconnect();
      }
    );
  }, t);
}
function C(e = 0) {
  let t = (0, l.useRef)(null),
    [n, r] = (0, l.useState)(y);
  return (
    (0, l.useEffect)(() => {
      let i = t.current;
      if (!i || n) return;
      let a = 0,
        o = new IntersectionObserver(
          ([t]) => {
            if (!t.isIntersecting) return;
            o.disconnect();
            let n = i.closest(`[data-reveal]`),
              s = document.documentElement.dataset.booting === `1` ? 1700 : 380,
              c = Number(n?.style.getPropertyValue(`--i`) || 0);
            a = window.setTimeout(() => r(!0), e + s + c * 70);
          },
          { threshold: 0.15 }
        );
      return (
        o.observe(i),
        () => {
          o.disconnect(), window.clearTimeout(a);
        }
      );
    }, [e, n]),
    [t, n]
  );
}
function ee(e, t) {
  let n = (0, l.useRef)(new Map());
  (0, l.useLayoutEffect)(() => {
    let t = e.current;
    if (!t) return;
    let r = new Map();
    t.querySelectorAll(`[data-flip]`).forEach((e) => {
      let t = e.dataset.flip,
        i = e.offsetTop,
        a = n.current.get(t);
      r.set(t, { node: e, top: i }),
        a &&
          a.node === e &&
          a.top !== i &&
          !y() &&
          e.animate(
            [
              { transform: `translateY(${a.top - i}px)` },
              { transform: `none` },
            ],
            { duration: 700, easing: b }
          );
    }),
      (n.current = r);
  }, [e, t]);
}
function w(e, t) {
  (0, l.useLayoutEffect)(() => {
    let t = e.current;
    if (!t) return;
    let n = t.querySelector(`.pill`),
      r = () => {
        let e = t.querySelector(
          `[aria-pressed="true"], [aria-selected="true"]`
        );
        if (!e || !n) return;
        let r = n.dataset.x;
        (n.style.width = `${e.offsetWidth}px`),
          (n.style.height = `${e.offsetHeight}px`),
          (n.style.transform = `translate(${e.offsetLeft}px, ${e.offsetTop}px)`),
          r !== void 0 &&
            r !== String(e.offsetLeft) &&
            !y() &&
            n.animate(
              [{ scale: `1 1` }, { scale: `1.12 0.86` }, { scale: `1 1` }],
              { duration: 520, easing: x }
            ),
          (n.dataset.x = e.offsetLeft);
      };
    r();
    let i = new ResizeObserver(r);
    return i.observe(t), () => i.disconnect();
  }, [e, t]);
}
var T = (e = new Date()) => {
  let t = e.getHours();
  return t < 5
    ? `Good night`
    : t < 12
    ? `Good morning`
    : t < 17
    ? `Good afternoon`
    : `Good evening`;
};
function E(e) {
  let [t, n] = (0, l.useState)(e);
  return e && e !== t && n(e), e ?? t;
}
function te({ size: e = 40, className: t = `` }) {
  let n = (0, l.useId)();
  return (0, f.jsxs)(`svg`, {
    width: e,
    height: e,
    viewBox: `0 0 44 44`,
    "aria-hidden": `true`,
    className: `logo ${t}`,
    children: [
      (0, f.jsx)(`defs`, {
        children: (0, f.jsxs)(`linearGradient`, {
          id: `${n}g`,
          x1: `0`,
          y1: `0`,
          x2: `1`,
          y2: `1`,
          children: [
            (0, f.jsx)(`stop`, { offset: `0`, stopColor: `var(--accent-2)` }),
            (0, f.jsx)(`stop`, { offset: `1`, stopColor: `var(--accent)` }),
          ],
        }),
      }),
      (0, f.jsxs)(`g`, {
        fill: `none`,
        stroke: `url(#${n}g)`,
        strokeWidth: `5.6`,
        strokeLinecap: `round`,
        children: [
          (0, f.jsx)(`path`, {
            className: `logo-stroke`,
            pathLength: `1`,
            d: `M9 31 15.5 16`,
          }),
          (0, f.jsx)(`path`, {
            className: `logo-stroke two`,
            pathLength: `1`,
            d: `M18 33 27.5 12`,
          }),
        ],
      }),
      (0, f.jsx)(`circle`, {
        className: `logo-dot`,
        cx: `34.5`,
        cy: `13.5`,
        r: `3.6`,
        fill: `var(--peach)`,
      }),
    ],
  });
}
function D({
  src: e,
  name: t = ``,
  size: n = 40,
  online: r,
  ring: i,
  className: a = ``,
}) {
  let [o, s] = (0, l.useState)(!1),
    c = t
      .split(` `)
      .map((e) => e[0])
      .slice(0, 2)
      .join(``);
  return (0, f.jsxs)(`span`, {
    className: `avatar ${i ? `ring` : ``} ${a}`,
    style: { "--s": `${n}px` },
    children: [
      e && !o
        ? (0, f.jsx)(`img`, {
            src: e,
            alt: ``,
            loading: `lazy`,
            onError: () => s(!0),
          })
        : (0, f.jsx)(`b`, { children: c }),
      r
        ? (0, f.jsx)(`i`, { className: `online`, "aria-label": `online` })
        : null,
    ],
  });
}
var O = Array.from({ length: 30 }, (e, t) => t % 10),
  k = (e, t) =>
    Number(e).toLocaleString(`en-US`, {
      minimumFractionDigits: t,
      maximumFractionDigits: t,
    });
function ne({
  value: e,
  decimals: t = 0,
  prefix: n = ``,
  suffix: r = ``,
  className: i = ``,
  delay: a = 0,
}) {
  let [o, s] = C(a),
    [c, u] = (0, l.useState)(!1);
  (0, l.useEffect)(() => {
    if (!s) return;
    let e = window.setTimeout(() => u(!0), 2600);
    return () => window.clearTimeout(e);
  }, [s]);
  let d = k(e, t),
    p = [...d];
  return (0, f.jsxs)(`span`, {
    ref: o,
    className: `odo ${c ? `settled` : ``} ${i}`,
    "aria-label": n + d + r,
    role: `text`,
    children: [
      n ? (0, f.jsx)(`span`, { className: `odo-fix`, children: n }) : null,
      p.map((e, t) => {
        let n = p.length - t;
        if (!/\d/.test(e))
          return (0, f.jsx)(
            `span`,
            { className: `odo-sep`, "aria-hidden": `true`, children: e },
            `s${n}`
          );
        let r = s ? Number(e) + 20 : 0;
        return (0, f.jsx)(
          `span`,
          {
            className: `odo-col`,
            "aria-hidden": `true`,
            children: (0, f.jsx)(`span`, {
              className: `odo-reel`,
              style: { "--n": r, "--k": t },
              children: O.map((e, t) => (0, f.jsx)(`span`, { children: e }, t)),
            }),
          },
          `d${n}`
        );
      }),
      r ? (0, f.jsx)(`span`, { className: `odo-fix suf`, children: r }) : null,
    ],
  });
}
function re({
  items: e,
  value: t,
  onChange: n,
  label: r,
  className: i = ``,
  dark: a,
}) {
  let o = (0, l.useRef)(null);
  return (
    w(o, t),
    (0, f.jsxs)(`div`, {
      className: `seg ${a ? `dark` : ``} ${i}`,
      ref: o,
      role: `group`,
      "aria-label": r,
      children: [
        (0, f.jsx)(`span`, { className: `pill`, "aria-hidden": `true` }),
        e.map((e) =>
          (0, f.jsx)(
            `button`,
            {
              type: `button`,
              "aria-pressed": t === e.v,
              onClick: () => n(e.v),
              children: e.label,
            },
            e.v
          )
        ),
      ],
    })
  );
}
function ie({ value: e, suffix: t = `%` }) {
  let n = e >= 0;
  return (0, f.jsxs)(`span`, {
    className: `trend ${n ? `up` : `down`}`,
    children: [
      (0, f.jsx)(g, {
        name: n ? `arrowUpRight` : `arrowDownRight`,
        size: 12,
        stroke: 2.4,
      }),
      Math.abs(e),
      t,
    ],
  });
}
function A({ data: e, w: t = 120, h: n = 40, tone: r = `accent` }) {
  let i = (0, l.useId)(),
    [a, o] = C(200),
    s = Math.min(...e),
    c = Math.max(...e),
    u = e.map((r, i) => [
      (i / (e.length - 1)) * t,
      n - 4 - ((r - s) / (c - s || 1)) * (n - 10),
    ]),
    d = `M${u[0][0]},${u[0][1]}`;
  for (let e = 0; e < u.length - 1; e++) {
    let [t, n] = u[Math.max(0, e - 1)],
      [r, i] = u[e],
      [a, o] = u[e + 1],
      [s, c] = u[Math.min(u.length - 1, e + 2)];
    d += ` C${r + (a - t) / 6},${i + (o - n) / 6} ${a - (s - r) / 6},${
      o - (c - i) / 6
    } ${a},${o}`;
  }
  let p = u[u.length - 1];
  return (0, f.jsxs)(`svg`, {
    ref: a,
    className: `spark ${r} ${o ? `on` : ``}`,
    width: t,
    height: n,
    viewBox: `0 0 ${t} ${n}`,
    "aria-hidden": `true`,
    children: [
      (0, f.jsx)(`defs`, {
        children: (0, f.jsxs)(`linearGradient`, {
          id: `${i}a`,
          x1: `0`,
          y1: `0`,
          x2: `0`,
          y2: `1`,
          children: [
            (0, f.jsx)(`stop`, {
              offset: `0`,
              stopColor: `currentColor`,
              stopOpacity: `0.32`,
            }),
            (0, f.jsx)(`stop`, {
              offset: `1`,
              stopColor: `currentColor`,
              stopOpacity: `0`,
            }),
          ],
        }),
      }),
      (0, f.jsx)(`path`, {
        className: `spark-area`,
        d: `${d} L${t},${n} L0,${n} Z`,
        fill: `url(#${i}a)`,
      }),
      (0, f.jsx)(`path`, { className: `spark-line`, d, pathLength: `1` }),
      (0, f.jsx)(`circle`, {
        className: `spark-dot`,
        cx: p[0],
        cy: p[1],
        r: `3.4`,
      }),
    ],
  });
}
function j({ title: e, sub: t, children: n, count: r }) {
  return (0, f.jsxs)(`div`, {
    className: `head`,
    children: [
      (0, f.jsxs)(`div`, {
        children: [
          (0, f.jsxs)(`h3`, {
            children: [
              e,
              r == null
                ? null
                : (0, f.jsx)(`span`, { className: `count-dot`, children: r }),
            ],
          }),
          t ? (0, f.jsx)(`p`, { children: t }) : null,
        ],
      }),
      n ? (0, f.jsx)(`div`, { className: `head-side`, children: n }) : null,
    ],
  });
}
function ae({ items: e, onDismiss: t }) {
  return (0, f.jsx)(`div`, {
    className: `toasts`,
    role: `status`,
    "aria-live": `polite`,
    children: e.map((e) =>
      (0, f.jsxs)(
        `div`,
        {
          className: `toast ${e.leaving ? `leaving` : ``} ${
            e.action ? `has-action` : ``
          }`,
          onClick: () => t(e.id),
          children: [
            (0, f.jsx)(`span`, {
              className: `toast-ic`,
              children: (0, f.jsx)(g, {
                name: e.icon || `check`,
                size: 17,
                stroke: 2,
              }),
            }),
            (0, f.jsxs)(`span`, {
              className: `toast-txt`,
              children: [
                (0, f.jsx)(`strong`, { children: e.title }),
                e.body ? (0, f.jsx)(`small`, { children: e.body }) : null,
              ],
            }),
            e.action
              ? (0, f.jsx)(`button`, {
                  type: `button`,
                  className: `toast-action`,
                  onClick: (n) => {
                    n.stopPropagation(), e.action.run(), t(e.id);
                  },
                  children: e.action.label,
                })
              : null,
            (0, f.jsx)(`i`, {
              className: `toast-timer`,
              style: { animationDuration: `${e.ms ?? 3400}ms` },
            }),
          ],
        },
        e.id
      )
    ),
  });
}
function oe({ open: e, onClose: t, className: n = ``, children: r }) {
  let i = (0, l.useRef)(null);
  return (
    (0, l.useEffect)(() => {
      if (!e) return;
      let n = (e) => {
          i.current?.contains(e.target) ||
            e.target.closest?.(`[data-pop-anchor]`) ||
            t();
        },
        r = (e) => e.key === `Escape` && t();
      return (
        document.addEventListener(`pointerdown`, n),
        document.addEventListener(`keydown`, r),
        () => {
          document.removeEventListener(`pointerdown`, n),
            document.removeEventListener(`keydown`, r);
        }
      );
    }, [e, t]),
    (0, f.jsx)(`div`, {
      ref: i,
      className: `pop ${e ? `open` : ``} ${n}`,
      "aria-hidden": !e,
      inert: !e,
      children: r,
    })
  );
}
function se({ text: e, className: t = ``, delay: n = 0 }) {
  return (0, f.jsx)(`span`, {
    className: `words ${t}`,
    "aria-label": e,
    children: e
      .split(` `)
      .map((e, t) =>
        (0, f.jsxs)(
          `span`,
          {
            className: `w`,
            "aria-hidden": `true`,
            style: { "--w": t, "--wd": `${n}ms` },
            children: [e, `\xA0`],
          },
          t
        )
      ),
  });
}
function ce({ client: e, size: t = 40 }) {
  let n = (e?.name ?? `?`)
    .split(` `)
    .map((e) => e[0])
    .slice(0, 2)
    .join(``);
  return (0, f.jsx)(`span`, {
    className: `mono`,
    style: { "--s": `${t}px`, "--mc": e?.color ?? `var(--accent)` },
    "aria-hidden": `true`,
    children: n,
  });
}
function le({ people: e, size: t = 28, max: n = 4 }) {
  let r = e.slice(0, n);
  return (0, f.jsxs)(`span`, {
    className: `faces`,
    style: { "--s": `${t}px` },
    children: [
      r.map((e) =>
        (0, f.jsx)(
          D,
          { src: e.photo, name: `${e.first} ${e.last}`, size: t },
          e.id
        )
      ),
      e.length > n
        ? (0, f.jsxs)(`b`, {
            className: `faces-more`,
            children: [`+`, e.length - n],
          })
        : null,
    ],
  });
}
var ue = { paid: `Paid`, pending: `Pending`, overdue: `Overdue` };
function de({ status: e }) {
  return (0, f.jsx)(`em`, { className: `badge ${e}`, children: ue[e] ?? e });
}
var fe = `CODE XR`;
function pe() {
  return (0, f.jsx)(`div`, {
    className: `boot`,
    "aria-hidden": `true`,
    children: (0, f.jsxs)(`div`, {
      className: `boot-stage`,
      children: [
        (0, f.jsx)(te, { size: 96, className: `boot-logo` }),
        (0, f.jsx)(`p`, {
          className: `boot-word`,
          children: [...fe].map((e, t) =>
            (0, f.jsx)(
              `span`,
              { style: { "--c": t }, children: e === ` ` ? `\xA0` : e },
              t
            )
          ),
        }),
        (0, f.jsx)(`p`, {
          className: `boot-tag`,
          children: `Studio workspace · v63`,
        }),
        (0, f.jsx)(`span`, {
          className: `boot-bar`,
          children: (0, f.jsx)(`i`, {}),
        }),
      ],
    }),
  });
}
var me = (0, l.createContext)(null),
  M = () => (0, l.useContext)(me),
  he = 0,
  ge = () => `id${Date.now().toString(36)}${(he++).toString(36)}`,
  _e = (e, t) => {
    try {
      return window.localStorage.getItem(e) ?? t;
    } catch {
      return t;
    }
  },
  N = (e, t) => {
    try {
      window.localStorage.setItem(e, t);
    } catch {}
  },
  P = (e, t = 0) =>
    `$` +
    Number(e).toLocaleString(`en-US`, {
      minimumFractionDigits: t,
      maximumFractionDigits: t,
    }),
  ve = (e) =>
    e >= 1e6
      ? `$` + (e / 1e6).toFixed(1).replace(/\.0$/, ``) + `M`
      : e >= 1e3
      ? `$` + (e / 1e3).toFixed(1).replace(/\.0$/, ``) + `K`
      : `$` + e,
  ye = {
    home: (0, f.jsx)(`path`, {
      d: `M11.2 3.3a1.3 1.3 0 0 1 1.6 0l7.6 6.1c.4.3.6.8.6 1.3V19a2 2 0 0 1-2 2h-3.6v-5.4a1 1 0 0 0-1-1h-4.8a1 1 0 0 0-1 1V21H5a2 2 0 0 1-2-2v-8.3c0-.5.2-1 .6-1.3l7.6-6.1Z`,
    }),
    bolt: (0, f.jsx)(`path`, {
      d: `M13.6 2.2a.7.7 0 0 1 1.2.6l-1.2 6.8h5.6a.8.8 0 0 1 .6 1.3l-9.4 10.9a.7.7 0 0 1-1.2-.6l1.2-6.8H4.8a.8.8 0 0 1-.6-1.3l9.4-10.9Z`,
    }),
    pie: (0, f.jsxs)(f.Fragment, {
      children: [
        (0, f.jsx)(`path`, {
          d: `M10.6 4.1a8.4 8.4 0 1 0 9.3 9.3h-8.3a1 1 0 0 1-1-1V4.1Z`,
        }),
        (0, f.jsx)(`path`, {
          d: `M13.2 2.5a.6.6 0 0 0-.6.6v7.7c0 .3.3.6.6.6h7.7a.6.6 0 0 0 .6-.6 8.3 8.3 0 0 0-8.3-8.3Z`,
        }),
      ],
    }),
    users: (0, f.jsxs)(f.Fragment, {
      children: [
        (0, f.jsx)(`circle`, { cx: `9`, cy: `7.8`, r: `3.7` }),
        (0, f.jsx)(`path`, {
          d: `M2.4 19.1c0-3.7 3-6.2 6.6-6.2s6.6 2.5 6.6 6.2c0 .8-.6 1.4-1.3 1.4H3.7c-.7 0-1.3-.6-1.3-1.4Z`,
        }),
        (0, f.jsx)(`circle`, { cx: `17`, cy: `8.5`, r: `2.9` }),
        (0, f.jsx)(`path`, {
          d: `M16.9 13.2c2.9.2 4.8 2.3 4.8 5.2 0 .6-.5 1.1-1.1 1.1h-3.3c.2-.4.3-.9.3-1.4 0-1.9-.6-3.6-1.6-4.9h.9Z`,
        }),
      ],
    }),
    calendar: (0, f.jsxs)(f.Fragment, {
      children: [
        (0, f.jsx)(`path`, {
          fillRule: `evenodd`,
          d: `M7 2.6a1 1 0 0 1 1 1v1.1h8V3.6a1 1 0 1 1 2 0v1.2a3 3 0 0 1 3 3V18a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V7.8a3 3 0 0 1 3-3V3.6a1 1 0 0 1 1-1ZM5 10.2V18c0 .6.4 1 1 1h12c.6 0 1-.4 1-1v-7.8H5Z`,
        }),
        (0, f.jsx)(`rect`, {
          x: `7`,
          y: `12.4`,
          width: `3.4`,
          height: `3.4`,
          rx: `.9`,
        }),
        (0, f.jsx)(`rect`, {
          x: `13.4`,
          y: `12.4`,
          width: `3.4`,
          height: `3.4`,
          rx: `.9`,
        }),
      ],
    }),
    video: (0, f.jsx)(`path`, {
      d: `M2.6 7.6A2.6 2.6 0 0 1 5.2 5h8.3a2.6 2.6 0 0 1 2.6 2.6v8.8a2.6 2.6 0 0 1-2.6 2.6H5.2a2.6 2.6 0 0 1-2.6-2.6V7.6Zm14.9 2.2 3-2.2c.8-.5 1.8 0 1.8.9v7c0 .9-1 1.4-1.8.9l-3-2.2V9.8Z`,
    }),
    chat: (0, f.jsx)(`path`, {
      d: `M12 3.2c5 0 9 3.4 9 7.8s-4 7.8-9 7.8c-1 0-2-.1-2.9-.4l-3.7 2a.8.8 0 0 1-1.1-.9l.7-3.2C3.9 14.9 3 13 3 11c0-4.4 4-7.8 9-7.8Z`,
    }),
    gear: (0, f.jsx)(`path`, {
      fillRule: `evenodd`,
      d: `M10.3 2.4a1 1 0 0 1 1-.9h1.4a1 1 0 0 1 1 .9l.3 2.2c.6.2 1.2.5 1.7.9l2-.9a1 1 0 0 1 1.3.4l.7 1.2a1 1 0 0 1-.3 1.3l-1.8 1.3c.1.6.1 1.3 0 1.9l1.8 1.3a1 1 0 0 1 .3 1.3l-.7 1.2a1 1 0 0 1-1.3.4l-2-.9c-.5.4-1.1.7-1.7.9l-.3 2.2a1 1 0 0 1-1 .9h-1.4a1 1 0 0 1-1-.9l-.3-2.2c-.6-.2-1.2-.5-1.7-.9l-2 .9a1 1 0 0 1-1.3-.4l-.7-1.2a1 1 0 0 1 .3-1.3l1.8-1.3a6 6 0 0 1 0-1.9L4 7.5a1 1 0 0 1-.3-1.3l.7-1.2a1 1 0 0 1 1.3-.4l2 .9c.5-.4 1.1-.7 1.7-.9l.3-2.2ZM12 13.6a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z`,
      transform: `translate(0 1.4)`,
    }),
    board: (0, f.jsxs)(f.Fragment, {
      children: [
        (0, f.jsx)(`rect`, {
          x: `2.8`,
          y: `3.4`,
          width: `5.2`,
          height: `17.2`,
          rx: `1.9`,
        }),
        (0, f.jsx)(`rect`, {
          x: `9.4`,
          y: `3.4`,
          width: `5.2`,
          height: `11.6`,
          rx: `1.9`,
        }),
        (0, f.jsx)(`rect`, {
          x: `16`,
          y: `3.4`,
          width: `5.2`,
          height: `14.4`,
          rx: `1.9`,
        }),
      ],
    }),
    client: (0, f.jsx)(`path`, {
      fillRule: `evenodd`,
      d: `M9.4 3.2h5.2a2 2 0 0 1 2 2v1.3h2.6a2.6 2.6 0 0 1 2.6 2.6v3.1c0 .6-.4 1.1-1 1.2l-6.6 1.1v-.6a1 1 0 0 0-1-1h-2.4a1 1 0 0 0-1 1v.6l-6.6-1.1c-.6-.1-1-.6-1-1.2V9.1a2.6 2.6 0 0 1 2.6-2.6h2.6V5.2a2 2 0 0 1 2-2Zm0 3.3h5.2V5.2H9.4v1.3ZM2.8 14.6l6.5 1v.8a1 1 0 0 0 1 1h3.4a1 1 0 0 0 1-1v-.8l6.5-1v3.6a2.6 2.6 0 0 1-2.6 2.6H5.4a2.6 2.6 0 0 1-2.6-2.6v-3.6Z`,
    }),
    receipt: (0, f.jsx)(`path`, {
      fillRule: `evenodd`,
      d: `M5 3.6c0-.7.6-1.2 1.3-1.2h11.4c.7 0 1.3.5 1.3 1.2v17.1c0 .6-.7 1-1.2.6l-1.9-1.4-1.9 1.4a.9.9 0 0 1-1 0L12 19.9l-1.9 1.4a.9.9 0 0 1-1 0l-1.9-1.4-1.9 1.4c-.5.4-1.2 0-1.2-.6V3.6Zm3.6 3.6a.9.9 0 0 0 0 1.8h6.8a.9.9 0 1 0 0-1.8H8.6Zm0 3.8a.9.9 0 0 0 0 1.8h6.8a.9.9 0 1 0 0-1.8H8.6Zm0 3.8a.9.9 0 0 0 0 1.8h3.6a.9.9 0 1 0 0-1.8H8.6Z`,
    }),
    bell: (0, f.jsx)(`path`, {
      d: `M12 2.6a6.1 6.1 0 0 0-6.1 6.1v3.5l-1.6 3c-.5.9.2 1.9 1.1 1.9h13.2c1 0 1.6-1 1.1-1.9l-1.6-3V8.7A6.1 6.1 0 0 0 12 2.6Zm-2.8 15.9a2.9 2.9 0 0 0 5.6 0H9.2Z`,
    }),
  };
function be({ name: e }) {
  return (0, f.jsx)(`svg`, {
    width: `22`,
    height: `22`,
    viewBox: `0 0 24 24`,
    fill: `currentColor`,
    "aria-hidden": `true`,
    children: ye[e],
  });
}
var xe = [
    {
      title: `Main`,
      items: [
        { id: `dashboard`, glyph: `home`, label: `Dashboard` },
        { id: `analytics`, glyph: `pie`, label: `Analytics` },
        { id: `projects`, glyph: `board`, label: `Projects` },
      ],
    },
    {
      title: `Business`,
      items: [
        { id: `clients`, glyph: `client`, label: `Clients` },
        { id: `invoices`, glyph: `receipt`, label: `Invoices` },
      ],
    },
    {
      title: `Team`,
      items: [
        { id: `team`, glyph: `users`, label: `Team` },
        { id: `schedule`, glyph: `calendar`, label: `Schedule` },
        { id: `inbox`, glyph: `chat`, label: `Inbox` },
      ],
    },
    {
      title: `Workspace`,
      items: [
        { id: `media`, glyph: `video`, label: `Media` },
        { id: `activity`, glyph: `bolt`, label: `Activity` },
        { id: `settings`, glyph: `gear`, label: `Settings` },
      ],
    },
  ],
  Se = Object.fromEntries(
    xe.flatMap((e) => e.items).map((e, t) => [e.id, t + 1])
  ),
  F = [
    `Ask or search…`,
    `Find an invoice…`,
    `Open the Lumen project…`,
    `Start the timer…`,
    `What is overdue…`,
  ];
function Ce(e) {
  (0, l.useEffect)(() => {
    let t = e.current;
    if (!t) return;
    let n = 0,
      r = 0,
      i = 1,
      a = 0,
      o = () => {
        let e = F[n];
        (r += i),
          (t.textContent = e.slice(0, r)),
          (t.dataset.rest = e.slice(r));
        let s = i > 0 ? 45 + Math.random() * 55 : 20;
        i > 0 && r >= e.length
          ? ((i = -1), (s = 2300))
          : i < 0 && r <= 0 && ((i = 1), (n = (n + 1) % F.length), (s = 420)),
          (a = window.setTimeout(o, s));
      };
    return (a = window.setTimeout(o, 2600)), () => window.clearTimeout(a);
  }, [e]);
}
var we = 150,
  Te = 22;
function Ee(e, t, n) {
  let r = t.t ? Math.min(64, n - t.t) : 16.7;
  t.t = n;
  let i = 1 - 0.88 ** (r / 16.7),
    a = [...e.querySelectorAll(`[data-dock]`)].filter((e) => e.offsetParent),
    o = a.map((e) => e.getBoundingClientRect()),
    s = a.map((e) => ((t.m.get(e) ?? 1) - 1) * Te),
    c = 0,
    l = !1;
  return (
    a.forEach((e, n) => {
      let r = o[n].top + o[n].height / 2 - c - s[n] / 2;
      c += s[n];
      let a = t.y === null ? 1 / 0 : Math.abs(t.y - r),
        u = 1 + 0.5 * (a < we ? (Math.cos((Math.PI * a) / we) + 1) / 2 : 0),
        d = t.m.get(e) ?? 1,
        f = d + (u - d) * i;
      Math.abs(u - f) < 0.002 ? (f = u) : (l = !0), t.m.set(e, f);
    }),
    a.forEach((e) => {
      let n = t.m.get(e);
      n === 1
        ? (e.style.removeProperty(`--m`), e.style.removeProperty(`--g`))
        : (e.style.setProperty(`--m`, n.toFixed(4)),
          e.style.setProperty(`--g`, `${((n - 1) * Te).toFixed(2)}px`));
    }),
    l || ((t.t = 0), t.y === null && t.m.clear()),
    l
  );
}
var De = `(max-width: 720px)`,
  Oe = (e) => {
    let t = window.matchMedia(De);
    return (
      t.addEventListener(`change`, e), () => t.removeEventListener(`change`, e)
    );
  },
  ke = () => window.matchMedia(De).matches;
function Ae() {
  let e = M(),
    {
      view: t,
      go: n,
      inboxUnread: r,
      railOpen: i,
      toggleRail: a,
      user: o,
      notes: s,
      setNotes: c,
      sv: u,
    } = e,
    d = u.overdue.length,
    p = (0, l.useRef)(null),
    m = (0, l.useRef)(null),
    h = (0, l.useRef)(null),
    _ = (0, l.useRef)(null),
    v = (0, l.useRef)(t),
    b = (0, l.useRef)({ y: null, m: new Map(), raf: 0, t: 0 }),
    [S, C] = (0, l.useState)(null),
    ee = (0, l.useCallback)(() => C(null), []),
    w = (0, l.useSyncExternalStore)(Oe, ke),
    T = i && !w,
    E = s.filter((e) => e.unread).length;
  Ce(_),
    (0, l.useLayoutEffect)(() => {
      v.current = t;
    }, [t]);
  let O = (0, l.useCallback)((e) => {
      let t = m.current,
        n = p.current;
      if (!t || !n) return;
      let r = n.querySelector(`[data-rail="${v.current}"]`);
      if (!r || r.offsetParent !== n) {
        (t.style.opacity = `0`), (h.current = null);
        return;
      }
      let i = r.offsetLeft,
        a = r.offsetTop,
        o = r.offsetWidth,
        s = `translate(${i}px, ${a}px) scale(${
          parseFloat(r.style.getPropertyValue(`--m`)) || 1
        })`,
        c = h.current;
      if (
        ((t.style.opacity = `1`),
        (t.style.width = `${o}px`),
        (t.style.height = `${r.offsetHeight}px`),
        (t.style.transform = s),
        e && c && (Math.abs(c.y - a) > 2 || Math.abs(c.x - i) > 2) && !y())
      ) {
        let e = o > 60,
          n = Math.abs(a - c.y) >= Math.abs(i - c.x),
          r = n
            ? e
              ? `scale(0.96, 1.4)`
              : `scale(0.8, 1.38)`
            : `scale(1.38, 0.8)`,
          l = n
            ? e
              ? `scale(1.01, 0.92)`
              : `scale(1.08, 0.92)`
            : `scale(0.92, 1.08)`;
        t.animate(
          [
            { transform: `translate(${c.x}px, ${c.y}px)` },
            {
              transform: `translate(${(c.x + i) / 2}px, ${
                (c.y + a) / 2
              }px) ${r}`,
              offset: 0.45,
            },
            { transform: `translate(${i}px, ${a}px) ${l}`, offset: 0.8 },
            { transform: s },
          ],
          { duration: 680, easing: x }
        );
      }
      h.current = { x: i, y: a };
    }, []),
    k = (0, l.useRef)({ view: t, open: T, phone: w });
  (0, l.useLayoutEffect)(() => {
    let e = k.current;
    k.current = { view: t, open: T, phone: w };
    let n = e.view !== t && e.open === T && e.phone === w;
    n || m.current?.getAnimations().forEach((e) => e.cancel()), O(n);
    let r = new ResizeObserver(() => O(!1));
    r.observe(p.current);
    let i = 0;
    if (!n) {
      let e = performance.now() + 800,
        t = (n) => {
          O(!1), (i = n < e ? requestAnimationFrame(t) : 0);
        };
      i = requestAnimationFrame(t);
    }
    let a = window.setTimeout(() => O(!1), 760);
    return () => {
      r.disconnect(), cancelAnimationFrame(i), window.clearTimeout(a);
    };
  }, [t, T, w, O]);
  let ne = (0, l.useCallback)(() => {
    let e = b.current;
    if (e.raf) return;
    let t = (n) => {
      let r = Ee(p.current, e, n);
      O(!1), (e.raf = r ? requestAnimationFrame(t) : 0);
    };
    e.raf = requestAnimationFrame(t);
  }, [O]);
  (0, l.useEffect)(() => {
    let e = b.current;
    return (
      cancelAnimationFrame(e.raf),
      Object.assign(e, { y: null, raf: 0, t: 0 }),
      e.m.clear(),
      p.current?.querySelectorAll(`[data-dock]`).forEach((e) => {
        e.style.removeProperty(`--m`), e.style.removeProperty(`--g`);
      }),
      () => cancelAnimationFrame(e.raf)
    );
  }, [T]);
  let re = (e) => {
      T ||
        w ||
        e.pointerType !== `mouse` ||
        y() ||
        ((b.current.y = e.clientY), ne());
    },
    ie = () => {
      b.current.m.size && ((b.current.y = null), ne());
    },
    A = (e) => C((t) => (t === e ? null : e)),
    j = (e) =>
      (0, f.jsxs)(
        `button`,
        {
          type: `button`,
          "data-rail": e.id,
          "data-dock": !0,
          "data-tip": e.label,
          className: `g-rail-btn ${t === e.id ? `on` : ``}`,
          style: { "--i": Se[e.id] },
          "aria-label": e.label,
          "aria-current": t === e.id ? `page` : void 0,
          onClick: () => {
            C(null), n(e.id);
          },
          children: [
            (0, f.jsx)(be, { name: e.glyph }),
            (0, f.jsx)(`span`, { className: `rail-label`, children: e.label }),
            e.id === `inbox` && r
              ? (0, f.jsx)(`i`, { className: `rail-badge`, children: r })
              : null,
            e.id === `invoices` && d
              ? (0, f.jsx)(`i`, { className: `rail-badge red`, children: d }, d)
              : null,
          ],
        },
        e.id
      );
  return (0, f.jsxs)(`aside`, {
    className: `g-rail ${T ? `open` : ``}`,
    "aria-label": `Sections`,
    children: [
      (0, f.jsxs)(`nav`, {
        className: `g-rail-pill`,
        ref: p,
        onPointerMove: re,
        onPointerLeave: ie,
        children: [
          (0, f.jsx)(`span`, { className: `g-rail-ind`, ref: m }),
          (0, f.jsxs)(`div`, {
            className: `rail-brand`,
            children: [
              (0, f.jsx)(`span`, {
                className: `rail-logo`,
                children: (0, f.jsx)(te, { size: 26 }),
              }),
              (0, f.jsxs)(`span`, {
                children: [
                  (0, f.jsx)(`b`, { children: `Code XR` }),
                  (0, f.jsx)(`small`, { children: `Studio workspace` }),
                ],
              }),
            ],
          }),
          (0, f.jsxs)(`button`, {
            type: `button`,
            className: `g-rail-btn rail-search`,
            "data-dock": !0,
            "data-tip": `Search  ⌘K`,
            style: { "--i": 0 },
            "aria-label": `Search or ask (⌘K)`,
            onClick: e.openPalette,
            children: [
              (0, f.jsxs)(`span`, {
                className: `g-orb`,
                "aria-hidden": `true`,
                children: [
                  (0, f.jsx)(`i`, {}),
                  (0, f.jsx)(`i`, {}),
                  (0, f.jsx)(`i`, {}),
                ],
              }),
              (0, f.jsx)(`span`, {
                className: `rail-label g-typed`,
                ref: _,
                "data-rest": ``,
              }),
              (0, f.jsx)(`kbd`, { className: `rail-kbd`, children: `⌘K` }),
            ],
          }),
          xe.map((e) =>
            (0, f.jsxs)(
              `div`,
              {
                className: `rail-group`,
                children: [
                  (0, f.jsx)(`p`, {
                    className: `rail-title`,
                    children: e.title,
                  }),
                  e.items.map(j),
                ],
              },
              e.title
            )
          ),
          (0, f.jsxs)(`div`, {
            className: `rail-foot`,
            children: [
              (0, f.jsxs)(`button`, {
                type: `button`,
                className: `g-rail-btn rail-bell ${
                  S === `bell` ? `is-open` : ``
                }`,
                "data-dock": !0,
                "data-tip": `Notifications`,
                "data-pop-anchor": !0,
                style: { "--i": 12 },
                "aria-label": `Notifications, ${E} unread`,
                "aria-expanded": S === `bell`,
                onClick: () => A(`bell`),
                children: [
                  (0, f.jsx)(be, { name: `bell` }),
                  (0, f.jsx)(`span`, {
                    className: `rail-label`,
                    children: `Notifications`,
                  }),
                  E
                    ? (0, f.jsx)(
                        `i`,
                        { className: `rail-badge red`, children: E },
                        E
                      )
                    : null,
                ],
              }),
              (0, f.jsxs)(`button`, {
                type: `button`,
                className: `g-rail-btn rail-user ${
                  S === `user` ? `is-open` : ``
                }`,
                "data-dock": !0,
                "data-tip": o.name,
                "data-pop-anchor": !0,
                style: { "--i": 13 },
                "aria-label": `Account menu`,
                "aria-expanded": S === `user`,
                onClick: () => A(`user`),
                children: [
                  (0, f.jsx)(D, {
                    src: o.photo,
                    name: o.name,
                    size: 36,
                    online: !0,
                  }),
                  (0, f.jsxs)(`span`, {
                    className: `rail-label rail-who`,
                    children: [
                      (0, f.jsx)(`b`, { children: o.name }),
                      (0, f.jsx)(`small`, { children: o.email }),
                    ],
                  }),
                  (0, f.jsx)(g, {
                    name: `more`,
                    size: 18,
                    stroke: 2.6,
                    className: `rail-more`,
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      (0, f.jsx)(`button`, {
        type: `button`,
        className: `rail-toggle`,
        onClick: (e) => {
          a(), e.detail > 0 && e.currentTarget.blur();
        },
        "aria-label": T ? `Collapse sidebar` : `Expand sidebar`,
        "aria-expanded": T,
        title: `${T ? `Collapse` : `Expand`} sidebar  [`,
        children: (0, f.jsx)(g, { name: `chevLeft`, size: 16, stroke: 2.4 }),
      }),
      (0, f.jsxs)(oe, {
        open: S === `bell`,
        onClose: ee,
        className: `rail-pop notif-pop`,
        children: [
          (0, f.jsxs)(`div`, {
            className: `pop-head`,
            children: [
              (0, f.jsx)(`strong`, { children: `Notifications` }),
              (0, f.jsx)(`button`, {
                type: `button`,
                className: `link`,
                disabled: !E,
                onClick: () => c((e) => e.map((e) => ({ ...e, unread: !1 }))),
                children: `Mark all as read`,
              }),
            ],
          }),
          (0, f.jsx)(`div`, {
            className: `pop-list`,
            children: s
              .slice(0, 5)
              .map((e, t) =>
                (0, f.jsxs)(
                  `button`,
                  {
                    type: `button`,
                    className: `pop-note ${e.unread ? `unread` : ``}`,
                    style: { "--i": t },
                    onClick: () =>
                      c((t) =>
                        t.map((t) => (t.id === e.id ? { ...t, unread: !1 } : t))
                      ),
                    children: [
                      (0, f.jsx)(D, { src: e.photo, name: e.name, size: 36 }),
                      (0, f.jsxs)(`span`, {
                        children: [
                          (0, f.jsx)(`strong`, { children: e.name }),
                          ` `,
                          e.text,
                          (0, f.jsx)(`small`, { children: e.time }),
                        ],
                      }),
                    ],
                  },
                  e.id
                )
              ),
          }),
          (0, f.jsxs)(`button`, {
            type: `button`,
            className: `pop-foot`,
            onClick: () => (ee(), n(`activity`)),
            children: [
              `View all activity `,
              (0, f.jsx)(g, { name: `arrowRight`, size: 15 }),
            ],
          }),
        ],
      }),
      (0, f.jsxs)(oe, {
        open: S === `user`,
        onClose: ee,
        className: `rail-pop user-pop`,
        children: [
          (0, f.jsxs)(`div`, {
            className: `user-card`,
            children: [
              (0, f.jsx)(D, { src: o.photo, name: o.name, size: 44 }),
              (0, f.jsxs)(`div`, {
                children: [
                  (0, f.jsx)(`strong`, { children: o.name }),
                  (0, f.jsx)(`small`, { children: o.email }),
                ],
              }),
            ],
          }),
          (0, f.jsxs)(`button`, {
            type: `button`,
            className: `menu-item`,
            onClick: () => (ee(), n(`settings`)),
            children: [(0, f.jsx)(g, { name: `gear`, size: 17 }), ` Settings`],
          }),
          (0, f.jsxs)(`button`, {
            type: `button`,
            className: `menu-item`,
            onClick: () => (ee(), e.replayIntro()),
            children: [
              (0, f.jsx)(g, { name: `refresh`, size: 17 }),
              ` Replay intro animation`,
            ],
          }),
          (0, f.jsxs)(`button`, {
            type: `button`,
            className: `menu-item`,
            onClick: () => (ee(), a()),
            children: [
              (0, f.jsx)(g, { name: `layers`, size: 17 }),
              ` `,
              T ? `Fold sidebar into a dock` : `Open the sidebar`,
            ],
          }),
          (0, f.jsx)(`hr`, {}),
          (0, f.jsxs)(`button`, {
            type: `button`,
            className: `menu-item danger`,
            onClick: () => (ee(), e.signOut()),
            children: [(0, f.jsx)(g, { name: `logout`, size: 17 }), ` Log out`],
          }),
        ],
      }),
    ],
  });
}
var je = [
    { id: `dashboard`, label: `Dashboard`, icon: `home`, hint: `1` },
    { id: `analytics`, label: `Analytics`, icon: `pie`, hint: `2` },
    { id: `projects`, label: `Projects`, icon: `layers`, hint: `3` },
    { id: `clients`, label: `Clients`, icon: `briefcase`, hint: `4` },
    { id: `invoices`, label: `Invoices`, icon: `dollar`, hint: `5` },
    { id: `team`, label: `Team`, icon: `users`, hint: `6` },
    { id: `schedule`, label: `Schedule`, icon: `calendar`, hint: `7` },
    { id: `inbox`, label: `Inbox`, icon: `chat`, hint: `8` },
    { id: `media`, label: `Media`, icon: `video`, hint: `9` },
    { id: `activity`, label: `Activity`, icon: `bolt` },
    { id: `settings`, label: `Settings`, icon: `gear` },
  ],
  I = 864e5,
  Me = [
    `Jan`,
    `Feb`,
    `Mar`,
    `Apr`,
    `May`,
    `Jun`,
    `Jul`,
    `Aug`,
    `Sep`,
    `Oct`,
    `Nov`,
    `Dec`,
  ],
  Ne = [
    `January`,
    `February`,
    `March`,
    `April`,
    `May`,
    `June`,
    `July`,
    `August`,
    `September`,
    `October`,
    `November`,
    `December`,
  ],
  Pe = [
    `Sunday`,
    `Monday`,
    `Tuesday`,
    `Wednesday`,
    `Thursday`,
    `Friday`,
    `Saturday`,
  ],
  Fe = (e = new Date()) => {
    let t = new Date(e);
    return t.setHours(0, 0, 0, 0), t;
  },
  Ie = (e, t) => {
    let n = new Date(e);
    return n.setDate(n.getDate() + t), n;
  },
  Le = (e, t) => new Date(e.getFullYear(), e.getMonth() + t, 1),
  Re = (e = new Date()) => new Date(e.getFullYear(), e.getMonth(), 1),
  ze = (e = new Date()) =>
    new Date(e.getFullYear(), e.getMonth() + 1, 0).getDate(),
  Be = (e = new Date()) => {
    let t = Fe(e);
    return Ie(t, -((t.getDay() + 6) % 7));
  },
  L = (e) =>
    `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, `0`)}-${String(
      e.getDate()
    ).padStart(2, `0`)}`,
  Ve = (e) => {
    let [t, n, r] = e.split(`-`).map(Number);
    return new Date(t, n - 1, r);
  },
  He = () => L(new Date()),
  Ue = (e, t = new Date()) => Math.round((Ve(e) - Fe(t)) / I),
  We = (e) => Ve(e).getTime() + I - 1,
  Ge = (e) => {
    let t = typeof e == `string` ? Ve(e) : new Date(e);
    return `${Me[t.getMonth()]} ${t.getDate()}`;
  },
  Ke = (e) => {
    let t = typeof e == `string` ? Ve(e) : new Date(e);
    return `${Me[t.getMonth()]} ${t.getDate()}, ${t.getFullYear()}`;
  },
  qe = (e, t = new Date()) => {
    let n = Ue(e, t);
    return n === 0
      ? `Today`
      : n === 1
      ? `Tomorrow`
      : n === -1
      ? `1 day late`
      : n > 0
      ? `in ${n} days`
      : `${-n} days late`;
  },
  Je = (e, t = Date.now()) => {
    let n = Math.max(0, t - e) / 1e3;
    return n < 60
      ? `Just now`
      : n < 3600
      ? `${Math.floor(n / 60)} min ago`
      : Fe(new Date(e)).getTime() === Fe(new Date(t)).getTime()
      ? `${Math.floor(n / 3600)} h ago`
      : Fe(new Date(e)).getTime() === Ie(Fe(new Date(t)), -1).getTime()
      ? `Yesterday`
      : Ge(e);
  },
  Ye = (e) => {
    let t = new Date(e);
    return `${String(t.getHours()).padStart(2, `0`)}:${String(
      t.getMinutes()
    ).padStart(2, `0`)}`;
  },
  Xe = (e) => {
    let t = Math.floor(e / 60),
      n = Math.round(e % 60);
    return t ? (n ? `${t}h ${String(n).padStart(2, `0`)}m` : `${t}h`) : `${n}m`;
  };
function Ze(e) {
  return () => {
    (e |= 0), (e = (e + 1831565813) | 0);
    let t = Math.imul(e ^ (e >>> 15), 1 | e);
    return (
      (t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t),
      ((t ^ (t >>> 14)) >>> 0) / 4294967296
    );
  };
}
var Qe = [
    { id: `backlog`, label: `Backlog`, tone: `var(--faint)` },
    { id: `progress`, label: `In progress`, tone: `var(--c2)` },
    { id: `review`, label: `In review`, tone: `var(--c3)` },
    { id: `shipped`, label: `Shipped`, tone: `var(--c1)` },
  ],
  $e = [`Product`, `Web`, `App`, `Brand`, `Motion`],
  et = [
    { id: `deep`, label: `Deep work`, tone: `var(--accent-deep)` },
    { id: `meet`, label: `Meetings`, tone: `var(--accent-2)` },
    { id: `admin`, label: `Admin`, tone: `var(--c3)` },
  ],
  tt = 55e3,
  nt = [
    `#9b2343`,
    `#c47a3a`,
    `#6d4c8f`,
    `#2a9d8f`,
    `#7c5cf0`,
    `#d0788c`,
    `#5b6b7a`,
    `#b8892f`,
  ],
  rt = (e) => nt[e % nt.length],
  it = {
    Product: [
      `Audit the current flows`,
      `Map the user journeys`,
      `Wireframe the key screens`,
      `Design system tokens`,
      `High-fidelity screens`,
      `Usability test round`,
      `Dev handoff and specs`,
      `QA the build`,
      `Launch checklist`,
      `Write the release notes`,
    ],
    Web: [
      `Sitemap and content plan`,
      `Moodboard and direction`,
      `Homepage design`,
      `Inner page templates`,
      `Responsive pass`,
      `CMS setup`,
      `Build the components`,
      `SEO and analytics`,
      `Speed and accessibility pass`,
      `Go-live and redirects`,
    ],
    App: [
      `Kickoff workshop`,
      `Onboarding flow`,
      `Navigation model`,
      `Core screens`,
      `Empty and error states`,
      `Prototype the gestures`,
      `API contract with the team`,
      `Build sprint review`,
      `TestFlight beta`,
      `Store screenshots`,
    ],
    Brand: [
      `Brand workshop`,
      `Competitor review`,
      `Logo exploration`,
      `Type and colour`,
      `Brand guidelines`,
      `Social templates`,
      `Stationery set`,
      `Launch assets`,
      `Final files and handover`,
    ],
    Motion: [
      `Storyboard`,
      `Style frames`,
      `Animatic`,
      `Main animation pass`,
      `Sound design`,
      `Colour grade`,
      `Cut-downs for social`,
      `Final delivery`,
    ],
  };
function at(e = new Date(), t = []) {
  let n = Ze(Number(L(e).replaceAll(`-`, ``)) % 1e5 || 63),
    r = (e, t) => e + Math.floor(n() * (t - e + 1)),
    i = (e) => e[Math.floor(n() * e.length)],
    a = Fe(e),
    o = a.getTime(),
    s = (e, t = 9 + n() * 9) => o + e * I + Math.round(t * 60) * 6e4,
    c = (e) => L(Ie(a, e)),
    l = t.map((e) => e.id),
    u = [
      [`lumen`, `Lumen Labs`, `SaaS`, `Hana Okafor`, `Amsterdam`, 610],
      [
        `northwind`,
        `Northwind Traders`,
        `Retail`,
        `Marcus Bell`,
        `Chicago`,
        540,
      ],
      [`globex`, `Globex`, `Fintech`, `Priya Shah`, `Singapore`, 470],
      [`initech`, `Initech`, `Software`, `Elena Ruiz`, `Austin`, 395],
      [
        `aurora`,
        `Aurora Hotels`,
        `Hospitality`,
        `Jonas Lind`,
        `Copenhagen`,
        330,
      ],
      [`kestrel`, `Kestrel Air`, `Travel`, `Amara Diallo`, `Nairobi`, 260],
      [`umbrella`, `Umbrella Health`, `Healthcare`, `Kenji Mori`, `Osaka`, 120],
      [`vela`, `Vela Atelier`, `Fashion`, `Chloé Martin`, `Paris`, 75],
    ].map(([e, t, n, r, i, a], o) => ({
      id: e,
      name: t,
      industry: n,
      contact: r,
      email: `${r
        .split(` `)[0]
        .toLowerCase()
        .normalize(`NFD`)
        .replace(/[̀-ͯ]/g, ``)}@${e}.co`,
      city: i,
      since: c(-a),
      color: rt(o),
    })),
    d = [
      [
        `progress`,
        `Lumen dashboard redesign`,
        `lumen`,
        `Product`,
        `sophia`,
        [`sophia`, `daniel`, `mia`],
        34,
        9,
        48e3,
      ],
      [
        `progress`,
        `Globex mobile onboarding`,
        `globex`,
        `App`,
        `alex`,
        [`alex`, `daniel`, `noah`],
        28,
        4,
        39e3,
      ],
      [
        `progress`,
        `Northwind spring campaign`,
        `northwind`,
        `Brand`,
        `mia`,
        [`mia`, `ava`],
        21,
        16,
        26e3,
      ],
      [
        `progress`,
        `Kestrel booking flow`,
        `kestrel`,
        `Web`,
        `daniel`,
        [`daniel`, `sophia`],
        12,
        23,
        31e3,
      ],
      [
        `review`,
        `Aurora Hotels website`,
        `aurora`,
        `Web`,
        `sophia`,
        [`sophia`, `mia`, `daniel`],
        46,
        2,
        42e3,
      ],
      [
        `review`,
        `Initech design system`,
        `initech`,
        `Product`,
        `alex`,
        [`alex`, `sophia`],
        52,
        1,
        36e3,
      ],
      [
        `backlog`,
        `Umbrella patient portal`,
        `umbrella`,
        `App`,
        `alex`,
        [`alex`, `noah`],
        -6,
        48,
        54e3,
      ],
      [
        `backlog`,
        `Vela lookbook film`,
        `vela`,
        `Motion`,
        `mia`,
        [`mia`],
        -3,
        30,
        14e3,
      ],
      [
        `backlog`,
        `Globex annual report`,
        `globex`,
        `Brand`,
        `ava`,
        [`ava`, `noah`],
        -10,
        40,
        18e3,
      ],
      [
        `shipped`,
        `Lumen brand refresh`,
        `lumen`,
        `Brand`,
        `mia`,
        [`mia`, `sophia`],
        72,
        -24,
        22e3,
        26,
      ],
      [
        `shipped`,
        `Northwind checkout`,
        `northwind`,
        `Web`,
        `daniel`,
        [`daniel`, `alex`],
        64,
        -9,
        34e3,
        11,
      ],
      [
        `shipped`,
        `Kestrel app icons`,
        `kestrel`,
        `Brand`,
        `sophia`,
        [`sophia`, `mia`],
        30,
        -3,
        9e3,
        2,
      ],
    ],
    f = 0,
    p = d.map(([t, i, a, l, u, d, p, m, h, g], _) => {
      let v = it[l],
        y = Math.min(v.length, r(7, 10)),
        b = p + m,
        x = t === `shipped` ? s(-g, 15 + n() * 2) : null,
        S = v.slice(0, y).map((i, a) => {
          let s = Math.round(-p + (b * (a + 1)) / y),
            l = !1;
          t === `shipped`
            ? (l = !0)
            : t === `review`
            ? (l = a < y - 1 || n() < 0.3)
            : t === `progress` && (l = s < 0 ? n() < 0.9 : s < 3 && n() < 0.35);
          let u = null;
          if (l) {
            let t = x ? Math.min(x, o + I) : e.getTime(),
              i = o + s * I - r(0, 3) * I + (n() < 0.14 ? r(1, 2) * I : 0);
            u = Math.min(
              t - r(1, 30) * 6e4,
              Math.max(o - p * I + I, i) + Math.round((9 + n() * 9) * 36e5)
            );
          }
          return {
            id: `t${++f}`,
            title: i,
            who: d[a % d.length],
            due: c(s),
            done: l,
            doneAt: u,
          };
        });
      return {
        id: `p${_ + 1}`,
        name: i,
        clientId: a,
        tag: l,
        stage: t,
        lead: u,
        team: d,
        start: c(-p),
        due: c(m),
        budget: h,
        shippedAt: x,
        tasks: S,
      };
    }),
    m = [],
    h = u.map((e) => e.id),
    g = [6, 5, 5, 4, 4, 3, 1, 1],
    _ = () => {
      let e = n() * g.reduce((e, t) => e + t, 0);
      for (let t = 0; t < g.length; t++) if (((e -= g[t]), e < 0)) return h[t];
      return h[0];
    },
    v = (e, t) => {
      let n = p.filter(
        (n) => n.clientId === e && n.stage !== `backlog` && n.start <= t
      );
      return n.length ? i(n).id : null;
    };
  for (let t = 11; t >= 0; t--) {
    let i = Le(a, -t),
      o = ze(i),
      s = t === 0,
      c = s ? a.getDate() : o,
      l = 31e3 + (11 - t) * 1700 + r(-4e3, 5e3);
    s && (l = Math.round((l * (c + 3)) / (o + 3))),
      (l = Math.round(l / 50) * 50);
    let u = l,
      d = s ? Math.max(1, Math.round(c / 3)) : r(3, 5);
    for (let t = 0; t < d && u > 900; t++) {
      let a =
        t === d - 1
          ? u
          : Math.round(Math.min(u, (l / d) * (0.6 + n() * 0.8)) / 50) * 50;
      u -= a;
      let o = r(1, c),
        s = new Date(
          i.getFullYear(),
          i.getMonth(),
          o,
          9 + r(0, 8),
          r(0, 59)
        ).getTime();
      if (s > e.getTime()) continue;
      let f = Fe(new Date(s - r(4, 36) * I)),
        p = _();
      m.push({
        clientId: p,
        projectId: v(p, L(f)),
        amount: a,
        issued: L(f),
        due: L(Ie(f, 30)),
        paidAt: s,
      });
    }
  }
  [
    [3, 30, `lumen`, 14800],
    [8, 30, `globex`, 9600],
    [12, 30, `kestrel`, 7400],
    [19, 30, `northwind`, 11250],
    [41, 30, `aurora`, 8900],
    [52, 30, `initech`, 6300],
    [77, 30, `vela`, 4200],
  ].forEach(([e, t, n, r]) => {
    let i = Ie(a, -e);
    m.push({
      clientId: n,
      projectId: v(n, L(i)),
      amount: r,
      issued: L(i),
      due: L(Ie(i, t)),
      paidAt: null,
    });
  }),
    m.sort((e, t) => (e.issued < t.issued ? -1 : 1));
  let y = m.map((e, t) => ({
      id: `i${t + 1}`,
      number: `INV-${1001 + t}`,
      ...e,
      reminded: null,
    })),
    b = p.filter((e) => e.stage !== `backlog`),
    x = [],
    S = 0;
  for (let t = 34; t >= 0; t--) {
    let o = Ie(a, -t),
      s = o.getDay() === 0 || o.getDay() === 6;
    l.forEach((t) => {
      if (s && n() > 0.3) return;
      let a = b.filter(
          (e) =>
            e.team.includes(t) &&
            e.start <= L(o) &&
            (!e.shippedAt || e.shippedAt >= o.getTime())
        ),
        c = 540 + r(0, 40),
        l = s ? r(1, 2) : r(3, 5);
      for (let s = 0; s < l; s++) {
        let s = n(),
          l = s < 0.56 ? `deep` : s < 0.86 ? `meet` : `admin`,
          u = l === `deep` ? r(60, 150) : l === `meet` ? r(30, 75) : r(20, 50),
          d = o.getTime() + c * 6e4;
        if (d + u * 6e4 > e.getTime()) break;
        x.push({
          id: `w${++S}`,
          who: t,
          projectId: a.length ? i(a).id : null,
          kind: l,
          start: d,
          mins: u,
        }),
          (c += u + r(5, 40));
      }
    });
  }
  let C = (t) => {
    let n = new Date(e.getTime() + t * 6e4);
    return (
      n.setMinutes(Math.ceil(n.getMinutes() / 15) * 15, 0, 0),
      [
        L(n),
        `${String(n.getHours()).padStart(2, `0`)}:${String(
          n.getMinutes()
        ).padStart(2, `0`)}`,
      ]
    );
  };
  return {
    clients: u,
    projects: p,
    invoices: y,
    time: x,
    events: [
      [-2, `10:00`, `Team payout run`, `Finance`, `blue`],
      [-1, `15:00`, `Design critique`, `Design lab`, `accent`],
      [...C(25), `Design sync with Lumen`, `Zoom`, `accent`, `lumen`],
      [...C(110), `Client call · Globex`, `Zoom`, `peach`, `globex`],
      [...C(220), `Weekly team retro`, `Lounge`, `violet`],
      [1, `09:30`, `Managers’ weekly sync`, `Room Aurora`, `accent`],
      [1, `12:45`, `Breakthrough brainstorm`, `Design lab`, `peach`],
      [2, `11:00`, `Aurora launch review`, `Room Nova`, `blue`, `aurora`],
      [3, `14:00`, `Hiring panel`, `Room Aurora`, `blue`],
      [3, `16:30`, `Initech handoff`, `Zoom`, `violet`, `initech`],
      [5, `10:30`, `Office lease renewal`, `Legal`, `violet`],
      [6, `13:00`, `Kestrel sprint demo`, `Zoom`, `accent`, `kestrel`],
      [9, `09:00`, `Quarter planning offsite`, `Lisbon`, `peach`],
      [12, `15:00`, `Umbrella kickoff`, `Room Nova`, `accent`, `umbrella`],
      [16, `11:00`, `Quarterly business review`, `Boardroom`, `blue`],
      [21, `12:00`, `Business plan renews`, `20 seats`, `blue`],
      [-6, `11:30`, `Northwind retro`, `Zoom`, `peach`, `northwind`],
      [-9, `16:00`, `Portfolio shoot`, `Studio B`, `violet`],
    ].map(([e, t, n, r, i, a], o) => ({
      id: `e${o + 1}`,
      date: typeof e == `string` ? e : c(e),
      time: t,
      title: n,
      place: r,
      tone: i,
      clientId: a ?? null,
    })),
    costs: Array.from({ length: 12 }, (e, t) => {
      let n = 11 - t,
        i = 15500 + r(0, 7e3) + (11 - n) * 250;
      return n === 0 ? Math.round((i * a.getDate()) / ze(a)) : i;
    }),
  };
}
var ot = (e, t) => e.reduce((e, n) => e + t(n), 0),
  st = (e, t) => (t ? Math.round((e / t) * 100) : 0),
  ct = (e, t) => (t ? Math.round(((e - t) / t) * 1e3) / 10 : e ? 100 : 0),
  lt = (e, t = He()) => !e.paidAt && e.due < t,
  ut = (e, t = He()) => (e.paidAt ? `paid` : e.due < t ? `overdue` : `pending`),
  dt = (e) =>
    e.tasks.length
      ? e.tasks.filter((e) => e.done).length / e.tasks.length
      : +(e.stage === `shipped`);
function ft(e, t, n) {
  let r = Fe(new Date(t)),
    i = r.getTime(),
    a = L(r),
    o = Object.fromEntries(e.clients.map((e) => [e.id, e])),
    s = Object.fromEntries(e.projects.map((e) => [e.id, e])),
    c = Object.fromEntries(
      Qe.map((t) => [t.id, e.projects.filter((e) => e.stage === t.id)])
    ),
    l = [...c.progress, ...c.review],
    u = l.flatMap((e) => e.tasks),
    d = u.filter((e) => e.done).length,
    f = st(d, u.length),
    p = L(Ie(r, 7)),
    m = u.filter((e) => !e.done && e.due <= p),
    h = u.filter((e) => !e.done && e.due <= a),
    g = (t) =>
      e.projects.filter(
        (e) =>
          e.start <= L(new Date(t)) &&
          e.stage !== `backlog` &&
          (!e.shippedAt || e.shippedAt > t)
      ).length,
    _ = e.projects.flatMap((e) =>
      e.tasks.map((t) => ({ ...t, projectId: e.id }))
    ),
    v = _.filter((e) => e.done && e.doneAt),
    y = (e, t) => v.filter((n) => n.doneAt >= e && n.doneAt < t).length,
    b = y(t - 7 * I, t + 1),
    x = y(t - 14 * I, t - 7 * I),
    S = v.filter((e) => e.doneAt >= t - 60 * I),
    C = st(S.filter((e) => e.doneAt <= We(e.due)).length, S.length),
    ee = v.filter((e) => e.doneAt >= t - 10368e6 && e.doneAt < t - 5184e6),
    w = st(ee.filter((e) => e.doneAt <= We(e.due)).length, ee.length),
    T = i - 41 * I,
    E = Array.from({ length: 42 }, (e, t) => y(T + t * I, T + (t + 1) * I)),
    te = Math.max(1, ...E),
    D = E.map((e) => (e === 0 ? 0 : Math.min(4, Math.ceil((e / te) * 4)))),
    O = Be(r).getTime(),
    k = Re(r).getTime(),
    ne = {
      weekly: {
        done: y(O, t + 1),
        total:
          y(O, t + 1) +
          _.filter((e) => !e.done && e.due <= L(Ie(Be(r), 6))).length,
        complete: y(O, t + 1),
        progress: u.filter((e) => !e.done && e.due <= L(Ie(Be(r), 6))).length,
        trend: ct(y(O, t + 1), y(O - 7 * I, t - 7 * I + 1)),
      },
      monthly: {
        done: y(k, t + 1),
        total:
          y(k, t + 1) +
          _.filter(
            (e) =>
              !e.done &&
              e.due <= L(new Date(r.getFullYear(), r.getMonth(), ze(r)))
          ).length,
        complete: y(k, t + 1),
        progress: u.filter((e) => !e.done).length,
        trend: ct(
          y(k, t + 1),
          y(Le(r, -1).getTime(), Le(r, -1).getTime() + (t - k))
        ),
      },
    },
    re = e.invoices.filter((e) => e.paidAt),
    ie = e.invoices.filter((e) => !e.paidAt),
    A = (e, t) =>
      ot(
        re.filter((n) => n.paidAt >= e && n.paidAt < t),
        (e) => e.amount
      ),
    j = A(t - 30 * I, t + 1),
    ae = A(t - 60 * I, t - 30 * I),
    oe = ot(ie, (e) => e.amount),
    se = ie.filter((e) => e.due < a),
    ce = ot(se, (e) => e.amount),
    le = Array.from({ length: 12 }, (t, n) => {
      let i = 11 - n,
        a = Le(r, -i).getTime(),
        o = Le(r, -i + 1).getTime(),
        s = A(a, o) / 1e3,
        c = (e.costs[n] ?? 0) / 1e3;
      return {
        m: Me[new Date(a).getMonth()],
        total: s,
        cost: Math.round(c),
        profit: Math.max(0, Math.round(s - c)),
        back: i,
      };
    }),
    ue = A(k, t + 1),
    de = ze(r) - r.getDate(),
    fe = {
      goal: tt,
      value: ue,
      share: Math.min(1, ue / tt),
      toGo: Math.max(0, tt - ue),
      daysLeft: de,
      perDay: de
        ? Math.round(Math.max(0, tt - ue) / (de + 1))
        : Math.max(0, tt - ue),
    },
    pe = Le(r, -5).getTime(),
    me = e.clients
      .map((e) => ({
        id: e.id,
        label: e.name,
        tone: e.color,
        value: ot(
          re.filter((t) => t.clientId === e.id && t.paidAt >= pe),
          (e) => e.amount
        ),
      }))
      .sort((e, t) => t.value - e.value),
    M = me.slice(0, 4),
    he = ot(me.slice(4), (e) => e.value),
    ge = [
      ...M,
      ...(he
        ? [
            {
              id: `other`,
              label: `Everyone else`,
              tone: `var(--faint)`,
              value: he,
            },
          ]
        : []),
    ]
      .filter((e) => e.value > 0)
      .map(({ tone: e, ...t }) => ({
        ...t,
        value: Math.round(t.value / 100) / 10,
        color: e,
      })),
    _e = (e) => Math.floor((i - new Date(e.due).getTime()) / I),
    N = [
      {
        id: `current`,
        label: `Not due yet`,
        value: ot(
          ie.filter((e) => _e(e) <= 0),
          (e) => e.amount
        ),
        tone: `var(--c4)`,
      },
      {
        id: `d30`,
        label: `1–30 days late`,
        value: ot(
          ie.filter((e) => _e(e) > 0 && _e(e) <= 30),
          (e) => e.amount
        ),
        tone: `var(--c3)`,
      },
      {
        id: `d60`,
        label: `31–60 days late`,
        value: ot(
          ie.filter((e) => _e(e) > 30 && _e(e) <= 60),
          (e) => e.amount
        ),
        tone: `var(--accent-2)`,
      },
      {
        id: `d90`,
        label: `Over 60 days`,
        value: ot(
          ie.filter((e) => _e(e) > 60),
          (e) => e.amount
        ),
        tone: `var(--accent-deep)`,
      },
    ],
    P = re.filter((e) => e.paidAt >= t - 120 * I),
    ve = P.length
      ? Math.round(
          ot(P, (e) => (e.paidAt - new Date(e.issued).getTime()) / I) / P.length
        )
      : 0,
    ye = e.invoices.filter((e) => e.due >= L(Ie(r, -90)) && e.due <= a),
    be = st(
      ye.filter((e) => e.paidAt && e.paidAt <= We(e.due)).length,
      ye.length
    ),
    xe = e.invoices.filter(
      (e) => e.due >= L(Ie(r, -180)) && e.due < L(Ie(r, -90))
    ),
    Se = st(
      xe.filter((e) => e.paidAt && e.paidAt <= We(e.due)).length,
      xe.length
    ),
    F = (t, n, r) =>
      ot(
        e.time.filter(
          (e) => e.start >= t && e.start < n && (!r || e.who === r)
        ),
        (e) => e.mins
      ),
    Ce = F(O, t + 1) / 60,
    we = F(O - 7 * I, t - 7 * I + 1) / 60,
    Te = n.length + 1,
    Ee = Math.min(5, Math.max(1, Math.round((i - O) / I) + 1)),
    De = Te * 8 * Ee,
    Oe = Math.min(100, st(Ce, De)),
    ke = Math.min(100, st(we, De)),
    Ae = (n, r) => {
      let i = e.time.filter((e) => e.start >= n && e.start <= t),
        a = ot(i, (e) => e.mins),
        o = 0,
        s = et.map((e) => {
          let t = ot(
              i.filter((t) => t.kind === e.id),
              (e) => e.mins
            ),
            n = a ? Math.round((t / a) * 100) : 0,
            r = { ...e, mins: t, share: n, before: o };
          return (o += n), r;
        });
      return { period: r, total: Math.round((a / 60) * 10) / 10, segs: s };
    },
    je = [Ae(i, `Today`), Ae(O, `This week`), Ae(k, `This month`)],
    Ne = Array.from({ length: 10 }, (e, t) => O - (9 - t) * 7 * I),
    Pe = {
      revenue: Ne.map((e) => A(e, e + 7 * I) / 1e3),
      tasks: Ne.map((e) => y(e, e + 7 * I)),
      hours: Ne.map((e) => Math.round(F(e, e + 7 * I) / 60)),
      active: Ne.map((e) => g(Math.min(t, e + 7 * I - 1))),
    },
    Ve = g(t - 30 * I),
    He = [
      {
        id: `projects`,
        icon: `briefcase`,
        label: `Active projects`,
        value: l.length,
        sub: `${c.review.length} in review · ${c.backlog.length} queued`,
        trend: ct(l.length, Ve),
        spark: Pe.active,
        to: `projects`,
      },
      {
        id: `tasks`,
        icon: `check`,
        label: `Tasks done · 7 days`,
        value: b,
        sub: `${f}% of the sprint shipped`,
        trend: ct(b, x),
        spark: Pe.tasks,
        to: `projects`,
      },
      {
        id: `revenue`,
        icon: `dollar`,
        label: `Revenue · 30 days`,
        value: j,
        prefix: `$`,
        sub: `vs $${(ae / 1e3).toFixed(1)}K the 30 days before`,
        trend: ct(j, ae),
        spark: Pe.revenue,
        to: `invoices`,
      },
      {
        id: `hours`,
        icon: `clock`,
        label: `Hours tracked · this week`,
        value: Math.round(Ce * 10) / 10,
        decimals: 1,
        suffix: `h`,
        sub: `${Oe}% of team capacity`,
        trend: ct(Ce, we),
        spark: Pe.hours,
        to: `team`,
      },
    ],
    Ue = Object.fromEntries(
      n.map((e) => [
        e.id,
        {
          tasks30: v.filter((n) => n.who === e.id && n.doneAt >= t - 2592e6)
            .length,
          hoursWeek: Math.round((F(O, t + 1, e.id) / 60) * 10) / 10,
          projects: l.filter((t) => t.team.includes(e.id)).length,
          open: u.filter((t) => !t.done && t.who === e.id).length,
        },
      ])
    ),
    Ge = n
      .map((e) => ({ ...e, ...Ue[e.id] }))
      .sort((e, t) => t.tasks30 - e.tasks30 || t.hoursWeek - e.hoursWeek)
      .slice(0, 5),
    Ke = [
      {
        label: `On time`,
        value: C,
        delta: Math.round(C - w),
        hint: `Tasks done by their due date, last 60 days`,
      },
      {
        label: `Collected`,
        value: be,
        delta: Math.round(be - Se),
        hint: `Invoices paid by their due date, last 90 days`,
      },
      {
        label: `Utilised`,
        value: Oe,
        delta: Math.round(Oe - ke),
        hint: `Hours tracked against team capacity this week`,
      },
    ],
    qe = e.clients.map((t) => {
      let n = e.invoices.filter((e) => e.clientId === t.id),
        r = ot(
          n.filter((e) => e.paidAt),
          (e) => e.amount
        ),
        i = ot(
          n.filter((e) => !e.paidAt),
          (e) => e.amount
        ),
        o = n.filter((e) => lt(e, a)),
        s = e.projects.filter((e) => e.clientId === t.id),
        c = n.filter((e) => e.paidAt).sort((e, t) => t.paidAt - e.paidAt)[0],
        l = o.length
          ? `late`
          : s.some((e) => e.stage === `progress` || e.stage === `review`)
          ? `active`
          : `quiet`;
      return {
        ...t,
        lifetime: r,
        owed: i,
        late: o.length,
        projects: s,
        live: s.filter((e) => e.stage === `progress` || e.stage === `review`)
          .length,
        lastPaid: c?.paidAt ?? null,
        health: l,
        invoices: n,
      };
    }),
    Je = Qe.map((e) => ({
      id: e.id,
      label: e.label,
      color: e.tone,
      count: c[e.id].length,
      value: ot(c[e.id], (e) => e.budget),
    }));
  return {
    now: t,
    todayStr: a,
    clientById: o,
    projectById: s,
    byStage: c,
    active: l,
    sprint: {
      done: d,
      total: u.length,
      pct: f,
      dueSoon: m.length,
      dueToday: h.length,
      review: c.review.length,
    },
    onTime: C,
    tasks7: b,
    tasksPrev7: x,
    heat: D,
    taskStats: ne,
    kpis: He,
    months: le,
    target: fe,
    clientMix: ge,
    pipeline: Je,
    outstanding: oe,
    overdue: se,
    overdueTotal: ce,
    aging: N,
    avgDaysToPay: ve,
    collection: be,
    focus: je,
    util: Oe,
    health: Ke,
    leaders: Ge,
    perMember: Ue,
    clients: qe,
    monthRevenue: ue,
  };
}
function pt({
  first: e,
  members: t,
  user: n,
  toast: r,
  pushFeed: i,
  pushNote: a,
  live: o,
}) {
  let [s, c] = (0, l.useState)(() => ({
      ...(e ?? at(new Date(), t)),
      stamp: Date.now(),
    })),
    [u, d] = (0, l.useState)(() => Date.now()),
    [f, p] = (0, l.useState)(null);
  (0, l.useEffect)(() => {
    let e = window.setInterval(() => d(Date.now()), 3e4);
    return () => window.clearInterval(e);
  }, []);
  let m = (0, l.useCallback)(
      (e) => c((t) => ({ ...e(t), stamp: Date.now() })),
      []
    ),
    h = Math.max(u, s.stamp),
    g = (0, l.useMemo)(() => ft(s, h, t), [s, h, t]),
    _ = (0, l.useRef)(s);
  (0, l.useEffect)(() => {
    _.current = s;
  }, [s]);
  let v = (0, l.useCallback)(
      (e) =>
        e === `me` ? n.first : t.find((t) => t.id === e)?.first ?? `Someone`,
      [t, n.first]
    ),
    y = (0, l.useCallback)(
      (e, t) => {
        let a = _.current.projects.find((t) => t.id === e);
        if (!a || a.stage === t) return;
        let o = Date.now();
        m((n) => ({
          ...n,
          projects: n.projects.map((n) => {
            if (n.id !== e) return n;
            let r = { ...n, stage: t, shippedAt: t === `shipped` ? o : null };
            return (
              t === `shipped` &&
                (r.tasks = n.tasks.map((e) =>
                  e.done ? e : { ...e, done: !0, doneAt: o }
                )),
              t !== `backlog` && n.start > He() && (r.start = He()),
              r
            );
          }),
        }));
        let s = {
          backlog: `back to the backlog`,
          progress: `into progress`,
          review: `into review`,
          shipped: `to shipped`,
        };
        i({
          icon: t === `shipped` ? `sparkle` : `layers`,
          tone: t === `shipped` ? `green` : `blue`,
          who: n.first,
          what: `moved “${a.name}” ${s[t]}`,
        }),
          r(
            t === `shipped` ? `Shipped 🎉` : `Project moved`,
            t === `shipped`
              ? `${a.name} is live. Every open task was closed.`
              : `${a.name} is now ${s[t]
                  .replace(/^(into|to) /, ``)
                  .replace(`back to the `, ``)}.`,
            { icon: t === `shipped` ? `sparkle` : `layers` }
          );
      },
      [i, r, m, n.first]
    ),
    b = (0, l.useCallback)(
      (e, t) => {
        let a = _.current.projects.find((t) => t.id === e),
          o = a?.tasks.find((e) => e.id === t);
        if (!o) return;
        let s = !o.done;
        m((n) => ({
          ...n,
          projects: n.projects.map((n) =>
            n.id === e
              ? {
                  ...n,
                  tasks: n.tasks.map((e) =>
                    e.id === t
                      ? { ...e, done: s, doneAt: s ? Date.now() : null }
                      : e
                  ),
                }
              : n
          ),
        })),
          s &&
            (i({
              icon: `check`,
              tone: `green`,
              who: n.first,
              what: `completed “${o.title}” · ${a.name}`,
            }),
            !a.tasks.filter((e) => !e.done && e.id !== t).length &&
              a.stage !== `shipped` &&
              r(
                `Every task is done`,
                `${a.name} is ready to move to ${
                  a.stage === `review` ? `Shipped` : `Review`
                }.`,
                { icon: `check` }
              ));
      },
      [i, r, m, n.first]
    ),
    x = (0, l.useCallback)(
      (e, t) => {
        let n = _.current.projects.find((t) => t.id === e);
        if (!n || !t.trim()) return;
        let r = n.due < He() ? L(Ie(new Date(), 3)) : n.due;
        m((n) => ({
          ...n,
          projects: n.projects.map((n) =>
            n.id === e
              ? {
                  ...n,
                  tasks: [
                    ...n.tasks,
                    {
                      id: ge(),
                      title: t.trim(),
                      who: n.lead,
                      due: r,
                      done: !1,
                      doneAt: null,
                      fresh: !0,
                    },
                  ],
                }
              : n
          ),
        }));
      },
      [m]
    ),
    S = (0, l.useCallback)(
      ({
        name: e,
        clientId: a,
        tag: o,
        lead: s,
        due: c,
        budget: l,
        stage: u = `backlog`,
      }) => {
        let d = ge(),
          f = [
            s,
            ...t
              .filter((e) => e.id !== s)
              .slice(0, 1)
              .map((e) => e.id),
          ],
          p = u === `backlog` ? L(Ie(new Date(), 3)) : He(),
          h = Math.max(4, Math.round((new Date(c) - new Date()) / I)),
          g = (it[o] ?? it.Product)
            .slice(0, 5)
            .map((e, t) => ({
              id: ge(),
              title: e,
              who: f[t % f.length],
              due: L(Ie(new Date(), Math.round((h * (t + 1)) / 5))),
              done: !1,
              doneAt: null,
            }));
        m((t) => ({
          ...t,
          projects: [
            {
              id: d,
              name: e,
              clientId: a,
              tag: o,
              stage: u,
              lead: s,
              team: f,
              start: p,
              due: c,
              budget: Number(l) || 0,
              shippedAt: null,
              tasks: g,
              fresh: !0,
            },
            ...t.projects,
          ],
        }));
        let v = _.current.clients.find((e) => e.id === a);
        return (
          i({
            icon: `plus`,
            tone: `accent`,
            who: n.first,
            what: `started “${e}” for ${v?.name ?? `a client`}`,
          }),
          r(`Project created`, `${e} · 5 starter tasks added`, {
            icon: `briefcase`,
          }),
          d
        );
      },
      [t, i, r, m, n.first]
    ),
    C = (0, l.useCallback)(
      (e) => {
        let t = _.current.projects,
          n = t.findIndex((t) => t.id === e);
        if (n < 0) return;
        let i = t[n];
        m((t) => ({ ...t, projects: t.projects.filter((t) => t.id !== e) })),
          r(`Project deleted`, i.name, {
            icon: `archive`,
            ms: 6e3,
            action: {
              label: `Undo`,
              run: () =>
                m((e) => {
                  let t = [...e.projects];
                  return (
                    t.splice(Math.min(n, t.length), 0, i), { ...e, projects: t }
                  );
                }),
            },
          });
      },
      [r, m]
    ),
    ee = (0, l.useCallback)(
      ({
        clientId: e,
        projectId: t,
        amount: a,
        terms: o = 30,
        paid: s = !1,
      }) => {
        let c = new Date(),
          l = `INV-${
            Math.max(
              1e3,
              ..._.current.invoices.map((e) => Number(e.number.slice(4)) || 0)
            ) + 1
          }`;
        m((n) => ({
          ...n,
          invoices: [
            ...n.invoices,
            {
              id: ge(),
              number: l,
              clientId: e,
              projectId: t || null,
              amount: Number(a),
              issued: L(c),
              due: L(Ie(c, Number(o))),
              paidAt: s ? Date.now() : null,
              reminded: null,
              fresh: !0,
            },
          ],
        }));
        let u = _.current.clients.find((t) => t.id === e);
        i({
          icon: s ? `dollar` : `send`,
          tone: `accent`,
          who: n.first,
          what: s
            ? `recorded a ${P(a)} payment from ${u?.name}`
            : `sent a ${P(a)} invoice to ${u?.name}`,
        }),
          r(
            s ? `Payment recorded` : `Invoice sent`,
            `${P(a)} · ${u?.name}${s ? `` : ` · due in ${o} days`}`,
            { icon: s ? `dollar` : `send` }
          );
      },
      [i, r, m, n.first]
    ),
    w = (0, l.useCallback)(
      (e, t) => {
        let n = _.current.invoices.find((t) => t.id === e);
        if (!n || n.paidAt) return;
        m((t) => ({
          ...t,
          invoices: t.invoices.map((t) =>
            t.id === e ? { ...t, paidAt: Date.now(), fresh: !0 } : t
          ),
        }));
        let a = _.current.clients.find((e) => e.id === n.clientId);
        i({
          icon: `dollar`,
          tone: `accent`,
          who: t ?? a?.name ?? `A client`,
          what: t
            ? `marked ${n.number} as paid · ${P(n.amount)}`
            : `paid ${n.number} · ${P(n.amount)}`,
        }),
          t
            ? r(
                `Marked as paid`,
                `${n.number} · ${P(n.amount)} from ${a?.name}`,
                { icon: `dollar` }
              )
            : r(
                `Payment received`,
                `${a?.name} paid ${n.number} · ${P(n.amount)}`,
                { icon: `dollar` }
              );
      },
      [i, r, m]
    ),
    T = (0, l.useCallback)(
      (e) => {
        let t = _.current.invoices.find((t) => t.id === e);
        if (!t) return;
        let a = _.current.clients.find((e) => e.id === t.clientId);
        m((t) => ({
          ...t,
          invoices: t.invoices.map((t) =>
            t.id === e ? { ...t, reminded: Date.now() } : t
          ),
        })),
          i({
            icon: `mail`,
            tone: `amber`,
            who: n.first,
            what: `sent a reminder for ${t.number} to ${a?.contact}`,
          }),
          r(`Reminder sent`, `${a?.contact} (${a?.email}) · ${t.number}`, {
            icon: `mail`,
          });
      },
      [i, r, m, n.first]
    ),
    E = (0, l.useCallback)(
      (e) => {
        let t = _.current.invoices,
          n = t.findIndex((t) => t.id === e);
        if (n < 0) return;
        let i = t[n];
        m((t) => ({ ...t, invoices: t.invoices.filter((t) => t.id !== e) })),
          r(`Invoice voided`, `${i.number} · ${P(i.amount)}`, {
            icon: `archive`,
            ms: 6e3,
            action: {
              label: `Undo`,
              run: () =>
                m((e) => {
                  let t = [...e.invoices];
                  return (
                    t.splice(Math.min(n, t.length), 0, i), { ...e, invoices: t }
                  );
                }),
            },
          });
      },
      [r, m]
    ),
    te = (0, l.useCallback)(
      ({ name: e, industry: t, contact: a, email: o, city: s }) => {
        let c = ge();
        return (
          m((n) => ({
            ...n,
            clients: [
              ...n.clients,
              {
                id: c,
                name: e,
                industry: t,
                contact: a,
                email: o,
                city: s,
                since: He(),
                color: rt(n.clients.length),
                fresh: !0,
              },
            ],
          })),
          i({
            icon: `users`,
            tone: `accent`,
            who: n.first,
            what: `added ${e} as a client`,
          }),
          r(`Client added`, `${e} · ${a}`, { icon: `users` }),
          c
        );
      },
      [i, r, m, n.first]
    ),
    D = (0, l.useCallback)(
      ({ date: e, time: t, title: n, place: i, tone: a = `accent` }) => {
        m((r) => ({
          ...r,
          events: [
            ...r.events,
            {
              id: ge(),
              date: e,
              time: t,
              title: n,
              place: i,
              tone: a,
              clientId: null,
              fresh: !0,
            },
          ],
        })),
          r(`Event added`, `${n} · ${Ge(e)} at ${t}`, { icon: `calendar` });
      },
      [r, m]
    ),
    O = (0, l.useRef)(f);
  (0, l.useEffect)(() => {
    O.current = f;
  }, [f]);
  let k = (0, l.useCallback)(
      (e) => {
        let t = _.current.projects.find((t) => t.id === e),
          n = { projectId: e, start: Date.now() };
        (O.current = n),
          p(n),
          r(
            `Timer started`,
            t ? `Tracking time on ${t.name}` : `Tracking time`,
            { icon: `clock`, ms: 2200 }
          );
      },
      [r]
    ),
    ne = (0, l.useCallback)(() => {
      let e = O.current;
      if (!e) return;
      (O.current = null), p(null);
      let t = Math.max(1, Math.round((Date.now() - e.start) / 6e4)),
        a = _.current.projects.find((t) => t.id === e.projectId);
      m((n) => ({
        ...n,
        time: [
          ...n.time,
          {
            id: ge(),
            who: `me`,
            projectId: e.projectId,
            kind: `deep`,
            start: e.start,
            mins: t,
          },
        ],
      })),
        i({
          icon: `clock`,
          tone: `blue`,
          who: n.first,
          what: `logged ${t} min on ${a?.name ?? `focus work`}`,
        }),
        r(`Time logged`, `${t} min · ${a?.name ?? `Focus work`}`, {
          icon: `clock`,
        });
    }, [i, r, m, n.first]);
  return (
    (0, l.useEffect)(() => {
      if (!o) return;
      let e = window.setInterval(() => {
          if (document.hidden || Math.random() > 0.55) return;
          let e = _.current.projects
            .filter((e) => e.stage === `progress` || e.stage === `review`)
            .flatMap((e) =>
              e.tasks
                .filter((e) => !e.done && e.who !== `me`)
                .map((t) => ({ p: e, t }))
            )
            .sort((e, t) => (e.t.due < t.t.due ? -1 : 1));
          if (!e.length) return;
          let { p: n, t: r } =
            e[Math.floor(Math.random() * Math.min(4, e.length))];
          m((e) => ({
            ...e,
            projects: e.projects.map((e) =>
              e.id === n.id
                ? {
                    ...e,
                    tasks: e.tasks.map((e) =>
                      e.id === r.id ? { ...e, done: !0, doneAt: Date.now() } : e
                    ),
                  }
                : e
            ),
          }));
          let o = t.find((e) => e.id === r.who);
          i({
            icon: `check`,
            tone: `green`,
            who: o ? `${o.first} ${o.last}` : `A teammate`,
            what: `completed “${r.title}” · ${n.name}`,
          }),
            o &&
              Math.random() < 0.4 &&
              a({
                photo: o.photo,
                name: `${o.first} ${o.last}`,
                text: `finished ‘${r.title}’ on ${n.name}`,
                kind: `Comment`,
                tab: `comments`,
              });
        }, 12e3),
        n = window.setInterval(() => {
          if (document.hidden || Math.random() > 0.4) return;
          let e = _.current.invoices
            .filter((e) => !e.paidAt)
            .sort((e, t) => (e.due < t.due ? -1 : 1));
          e.length < 2 ||
            w(e[Math.floor(Math.random() * Math.min(3, e.length))].id);
        }, 41e3);
      return () => {
        window.clearInterval(e), window.clearInterval(n);
      };
    }, [o, w, t, i, a, m]),
    {
      data: s,
      view: g,
      timer: f,
      nameOf: v,
      moveProject: y,
      toggleTask: b,
      addTask: x,
      addProject: S,
      deleteProject: C,
      addInvoice: ee,
      markPaid: w,
      remind: T,
      deleteInvoice: E,
      addClient: te,
      addEvent: D,
      startTimer: k,
      stopTimer: ne,
    }
  );
}
var mt = (e) =>
  e.map((e) =>
    e
      .map((e) => {
        let t = String(e ?? ``);
        return /[",\n]/.test(t) ? `"${t.replaceAll(`"`, `""`)}"` : t;
      })
      .join(`,`)
  ).join(`
`);
function ht(e, t, n = `text/csv`) {
  let r = URL.createObjectURL(new Blob([t], { type: n })),
    i = document.createElement(`a`);
  (i.href = r),
    (i.download = e),
    document.body.appendChild(i),
    i.click(),
    i.remove(),
    window.setTimeout(() => URL.revokeObjectURL(r), 1e3);
}
function gt(e, t) {
  let n = (t) => e.clients.find((e) => e.id === t)?.name ?? ``,
    r = (t) => e.projects.find((e) => e.id === t)?.name ?? ``,
    i = He(),
    a = [
      [
        `Number`,
        `Client`,
        `Project`,
        `Issued`,
        `Due`,
        `Amount (USD)`,
        `Status`,
        `Paid on`,
      ],
      ...e.invoices.map((e) => [
        e.number,
        n(e.clientId),
        r(e.projectId),
        e.issued,
        e.due,
        e.amount,
        ut(e, i),
        e.paidAt ? new Date(e.paidAt).toISOString().slice(0, 10) : ``,
      ]),
    ],
    o = `invoices-${i}.csv`;
  ht(o, mt(a)),
    t(
      `Export ready`,
      `${o} · ${e.invoices.length} invoices saved to Downloads.`,
      { icon: `download` }
    );
}
function _t() {
  let e = M(),
    { paletteOpen: t, closePalette: n } = e,
    [r, i] = (0, l.useState)(``),
    [a, o] = (0, l.useState)(0),
    s = (0, l.useRef)(null),
    c = (0, l.useRef)(null),
    u = (0, l.useMemo)(
      () => [
        ...je.map((t) => ({
          id: `go-${t.id}`,
          group: `Go to`,
          icon: t.icon,
          label: t.label,
          hint: t.hint,
          run: () => e.go(t.id),
        })),
        {
          id: `new-project`,
          group: `Create`,
          icon: `layers`,
          label: `New project`,
          run: () => e.openModal(`project`),
        },
        {
          id: `new-invoice`,
          group: `Create`,
          icon: `send`,
          label: `New invoice`,
          run: () => e.openModal(`invoice`),
        },
        {
          id: `new-client`,
          group: `Create`,
          icon: `briefcase`,
          label: `Add a client`,
          run: () => e.openModal(`client`),
        },
        {
          id: `new-event`,
          group: `Create`,
          icon: `calendar`,
          label: `New event`,
          run: () => e.openModal(`event`),
        },
        e.studio.timer
          ? {
              id: `timer`,
              group: `Actions`,
              icon: `clock`,
              label: `Stop the timer`,
              run: () => e.studio.stopTimer(),
            }
          : {
              id: `timer`,
              group: `Actions`,
              icon: `clock`,
              label: `Start the timer`,
              run: () => e.studio.startTimer(e.sv.active[0]?.id ?? null),
            },
        {
          id: `export`,
          group: `Actions`,
          icon: `download`,
          label: `Export invoices as CSV`,
          run: () => gt(e.studio.data, e.toast),
        },
        {
          id: `rail`,
          group: `Actions`,
          icon: `layers`,
          label: e.railOpen
            ? `Fold the sidebar into a dock`
            : `Open the sidebar`,
          hint: `[`,
          run: () => e.toggleRail(),
        },
        {
          id: `invite`,
          group: `Actions`,
          icon: `users`,
          label: `Invite a team member`,
          run: () => e.addMember(),
        },
        {
          id: `replay`,
          group: `Actions`,
          icon: `refresh`,
          label: `Replay the intro`,
          run: () => e.replayIntro(),
        },
        {
          id: `upgrade`,
          group: `Actions`,
          icon: `sparkle`,
          label: `Upgrade to Pro`,
          run: () => e.upgrade(),
        },
        ...[`burgundy`, `coral`, `teal`, `ocean`, `amber`, `violet`].map(
          (t) => ({
            id: `accent-${t}`,
            group: `Accent colour`,
            icon: `palette`,
            label: `Accent: ${t[0].toUpperCase()}${t.slice(1)}`,
            swatch: t,
            run: () => e.setAccent(t),
          })
        ),
      ],
      [e]
    ),
    d = (0, l.useMemo)(() => {
      let t = e.studio.data,
        n = (e) => t.clients.find((t) => t.id === e)?.name ?? ``;
      return [
        ...t.projects.map((t) => ({
          id: `p-${t.id}`,
          group: `Projects`,
          icon: `layers`,
          label: t.name,
          meta: n(t.clientId),
          run: () => e.openSheet(`project`, t.id),
        })),
        ...t.clients.map((t) => ({
          id: `c-${t.id}`,
          group: `Clients`,
          icon: `briefcase`,
          label: t.name,
          meta: t.contact,
          run: () => e.openSheet(`client`, t.id),
        })),
        ...t.invoices.map((t) => ({
          id: `i-${t.id}`,
          group: `Invoices`,
          icon: `dollar`,
          label: `${t.number} · ${P(t.amount)}`,
          meta: n(t.clientId),
          run: () => e.openSheet(`invoice`, t.id),
        })),
      ];
    }, [e]),
    p = (0, l.useMemo)(() => {
      let e = r.trim().toLowerCase();
      if (!e) return u;
      let t = (t) =>
        `${t.label} ${t.group} ${t.meta ?? ``}`.toLowerCase().includes(e);
      return [...u.filter(t), ...d.filter(t).slice(0, 12)];
    }, [u, d, r]),
    [m, h] = (0, l.useState)(t);
  t !== m && (h(t), t && (i(``), o(0))),
    (0, l.useEffect)(() => {
      if (!t) return;
      let e = window.setTimeout(() => s.current?.focus(), 40);
      return () => window.clearTimeout(e);
    }, [t]),
    (0, l.useEffect)(() => {
      c.current
        ?.querySelector(`[data-at="true"]`)
        ?.scrollIntoView({ block: `nearest` });
    }, [a]);
  let _ = (e) => {
      n(), window.setTimeout(() => e.run(), 120);
    },
    v = (e) => {
      e.key === `Escape`
        ? n()
        : e.key === `ArrowDown`
        ? (e.preventDefault(), o((e) => Math.min(p.length - 1, e + 1)))
        : e.key === `ArrowUp`
        ? (e.preventDefault(), o((e) => Math.max(0, e - 1)))
        : e.key === `Enter` && p[a] && _(p[a]);
    },
    y = ``;
  return (0, f.jsx)(`div`, {
    className: `palette-wrap ${t ? `open` : ``}`,
    "aria-hidden": !t,
    inert: !t,
    onPointerDown: (e) => e.target === e.currentTarget && n(),
    children: (0, f.jsxs)(`div`, {
      className: `palette`,
      role: `dialog`,
      "aria-label": `Command palette`,
      onKeyDown: v,
      children: [
        (0, f.jsxs)(`label`, {
          className: `palette-search`,
          children: [
            (0, f.jsxs)(`span`, {
              className: `g-orb small`,
              "aria-hidden": `true`,
              children: [
                (0, f.jsx)(`i`, {}),
                (0, f.jsx)(`i`, {}),
                (0, f.jsx)(`i`, {}),
              ],
            }),
            (0, f.jsx)(`input`, {
              ref: s,
              value: r,
              onChange: (e) => {
                i(e.target.value), o(0);
              },
              placeholder: `Search projects, clients, invoices…`,
              "aria-label": `Search`,
            }),
            (0, f.jsx)(`kbd`, { children: `esc` }),
          ],
        }),
        (0, f.jsx)(`div`, {
          className: `palette-list`,
          ref: c,
          role: `listbox`,
          children: p.length
            ? p.map((e, t) => {
                let n = e.group === y ? null : (y = e.group);
                return (0, f.jsxs)(
                  `div`,
                  {
                    children: [
                      n
                        ? (0, f.jsx)(`p`, {
                            className: `palette-group`,
                            children: n,
                          })
                        : null,
                      (0, f.jsxs)(`button`, {
                        type: `button`,
                        role: `option`,
                        "aria-selected": t === a,
                        "data-at": t === a,
                        className: `palette-item`,
                        style: { "--i": Math.min(t, 10) },
                        onPointerMove: () => o(t),
                        onClick: () => _(e),
                        children: [
                          (0, f.jsx)(`span`, {
                            className: `palette-ic`,
                            children: e.swatch
                              ? (0, f.jsx)(`i`, {
                                  className: `swatch`,
                                  "data-accent-swatch": e.swatch,
                                })
                              : (0, f.jsx)(g, { name: e.icon, size: 17 }),
                          }),
                          (0, f.jsxs)(`span`, {
                            className: `palette-label`,
                            children: [
                              e.label,
                              e.meta
                                ? (0, f.jsxs)(`small`, {
                                    children: [` · `, e.meta],
                                  })
                                : null,
                            ],
                          }),
                          e.hint
                            ? (0, f.jsx)(`kbd`, { children: e.hint })
                            : (0, f.jsx)(g, {
                                name: `arrowRight`,
                                size: 15,
                                className: `palette-go`,
                              }),
                        ],
                      }),
                    ],
                  },
                  e.id
                );
              })
            : (0, f.jsxs)(`p`, {
                className: `palette-empty`,
                children: [`Nothing matches “`, r, `”.`],
              }),
        }),
      ],
    }),
  });
}
var vt = o();
function yt({ open: e, onClose: t, kind: n = `sheet`, label: r, children: i }) {
  let [a, o] = (0, l.useState)(e),
    [s, c] = (0, l.useState)(!1),
    u = (0, l.useRef)(null),
    d = (0, l.useRef)(null),
    [p, m] = (0, l.useState)(e);
  return (
    e !== p && (m(e), e ? (o(!0), c(!1)) : a && c(!0)),
    (0, l.useEffect)(() => {
      if (!s) return;
      let e = window.setTimeout(() => {
        o(!1), c(!1);
      }, 300);
      return () => window.clearTimeout(e);
    }, [s]),
    (0, l.useEffect)(() => {
      if (!e) return;
      d.current = document.activeElement;
      let r = window.setTimeout(() => {
          (
            (n === `modal`
              ? u.current?.querySelector(`[data-autofocus]`) ??
                u.current?.querySelector(`input, select, textarea`)
              : null) ?? u.current
          )?.focus({ preventScroll: !0 });
        }, 60),
        i = (e) => {
          e.key === `Escape` && (e.stopPropagation(), t());
        };
      return (
        document.addEventListener(`keydown`, i),
        () => {
          window.clearTimeout(r),
            document.removeEventListener(`keydown`, i),
            d.current?.focus?.({ preventScroll: !0 });
        }
      );
    }, [e, t, n]),
    a
      ? (0, vt.createPortal)(
          (0, f.jsx)(`div`, {
            className: `layer ${n} ${s ? `leaving` : ``}`,
            onPointerDown: (e) => e.target === e.currentTarget && t(),
            children: (0, f.jsx)(`div`, {
              className: `layer-box`,
              role: `dialog`,
              "aria-modal": `true`,
              "aria-label": r,
              ref: u,
              tabIndex: -1,
              children: i,
            }),
          }),
          document.body
        )
      : null
  );
}
function bt({ data: e, max: t = 60, height: n = 250 }) {
  let [r, i] = C(120),
    [a, o] = (0, l.useState)(null),
    s = [t, (t * 3) / 4, t / 2, t / 4, 0].map((e) => Math.round(e));
  return (0, f.jsxs)(`div`, {
    className: `rbars ${a == null ? `` : `hovering`}`,
    ref: r,
    style: { "--h": `${n}px` },
    children: [
      (0, f.jsx)(`div`, {
        className: `rb-axis`,
        "aria-hidden": `true`,
        children: s.map((e) =>
          (0, f.jsx)(`span`, { children: e ? `${e}K` : `0` }, e)
        ),
      }),
      (0, f.jsxs)(`div`, {
        className: `rb-plot`,
        children: [
          (0, f.jsx)(`div`, {
            className: `rb-grid`,
            "aria-hidden": `true`,
            children: s.map((e) => (0, f.jsx)(`i`, {}, e)),
          }),
          e.map((n, r) =>
            (0, f.jsxs)(
              `button`,
              {
                type: `button`,
                className: `rb-col ${a === r ? `on` : ``} ${
                  r === e.length - 1 ? `now` : ``
                }`,
                style: {
                  "--i": r,
                  "--p": i ? n.profit / t : 0,
                  "--c": i ? n.cost / t : 0,
                },
                onPointerEnter: () => o(r),
                onPointerLeave: () => o(null),
                onFocus: () => o(r),
                onBlur: () => o(null),
                "aria-label": `${n.m}: paid $${Math.round(
                  n.total ?? n.profit + n.cost
                )}K, profit $${n.profit}K, cost $${n.cost}K`,
                children: [
                  (0, f.jsxs)(`span`, {
                    className: `rb-stack`,
                    children: [
                      (0, f.jsx)(`span`, { className: `rb-cost` }),
                      (0, f.jsx)(`span`, { className: `rb-profit` }),
                    ],
                  }),
                  (0, f.jsx)(`span`, { className: `rb-m`, children: n.m }),
                  (0, f.jsxs)(`span`, {
                    className: `rb-tip`,
                    "aria-hidden": `true`,
                    children: [
                      (0, f.jsxs)(`b`, {
                        children: [
                          `$`,
                          Math.round(n.total ?? n.profit + n.cost),
                          `K paid`,
                        ],
                      }),
                      (0, f.jsxs)(`span`, {
                        children: [
                          (0, f.jsx)(`i`, { className: `dot profit` }),
                          ` Profit $`,
                          n.profit,
                          `K`,
                        ],
                      }),
                      (0, f.jsxs)(`span`, {
                        children: [
                          (0, f.jsx)(`i`, { className: `dot cost` }),
                          ` Cost $`,
                          n.cost,
                          `K`,
                        ],
                      }),
                    ],
                  }),
                ],
              },
              n.m
            )
          ),
        ],
      }),
    ],
  });
}
function xt({
  items: e,
  unit: t = `total`,
  format: n = (e) => `$${e}K`,
  size: r = 176,
  stroke: i = 22,
}) {
  let [a, o] = C(160),
    [s, c] = (0, l.useState)(null),
    u = (r - i) / 2,
    d = 2 * Math.PI * u,
    p = e.reduce((e, t) => e + t.value, 0),
    m = e.map((t, n) => {
      let r = t.value / p,
        i = e.slice(0, n).reduce((e, t) => e + t.value, 0) / p;
      return { ...t, share: r, len: Math.max(r * d - 3, 0.5), offset: -i * d };
    }),
    h = m.find((e) => e.id === s);
  return (0, f.jsxs)(`div`, {
    className: `donut`,
    ref: a,
    children: [
      (0, f.jsxs)(`div`, {
        className: `donut-ring`,
        style: { width: r, height: r },
        children: [
          (0, f.jsxs)(`svg`, {
            width: r,
            height: r,
            viewBox: `0 0 ${r} ${r}`,
            role: `img`,
            "aria-label": m.map((e) => `${e.label} ${n(e.value)}`).join(`, `),
            children: [
              (0, f.jsx)(`circle`, {
                className: `donut-track`,
                cx: r / 2,
                cy: r / 2,
                r: u,
                strokeWidth: i,
              }),
              (0, f.jsx)(`g`, {
                transform: `rotate(-90 ${r / 2} ${r / 2})`,
                fill: `none`,
                children: m.map((e, t) =>
                  (0, f.jsx)(
                    `circle`,
                    {
                      className: `donut-seg ${h && h !== e ? `dim` : ``} ${
                        h === e ? `lit` : ``
                      }`,
                      cx: r / 2,
                      cy: r / 2,
                      r: u,
                      style: {
                        stroke: e.color,
                        strokeDasharray: o ? `${e.len} ${d - e.len}` : `0 ${d}`,
                        transitionDelay: o && !s ? `${t * 110}ms` : `0ms`,
                      },
                      strokeWidth: i,
                      strokeDashoffset: e.offset,
                      onPointerEnter: () => c(e.id),
                      onPointerLeave: () => c(null),
                    },
                    e.id
                  )
                ),
              }),
            ],
          }),
          (0, f.jsxs)(`div`, {
            className: `donut-mid`,
            children: [
              (0, f.jsx)(
                `b`,
                { children: n(h ? h.value : Math.round(p * 10) / 10) },
                h?.id ?? `total`
              ),
              (0, f.jsx)(`span`, {
                children: h ? `${h.label} · ${Math.round(h.share * 100)}%` : t,
              }),
            ],
          }),
        ],
      }),
      (0, f.jsx)(`ul`, {
        className: `legend`,
        children: m.map((e) =>
          (0, f.jsxs)(
            `li`,
            {
              className: h && h !== e ? `dim` : ``,
              onPointerEnter: () => c(e.id),
              onPointerLeave: () => c(null),
              children: [
                (0, f.jsx)(`i`, { style: { background: e.color } }),
                (0, f.jsx)(`span`, { children: e.label }),
                (0, f.jsx)(`b`, { children: n(e.value) }),
              ],
            },
            e.id
          )
        ),
      }),
    ],
  });
}
function St({
  value: e,
  size: t = 150,
  stroke: n = 13,
  light: r = !1,
  children: i,
}) {
  let a = (0, l.useId)(),
    [o, s] = C(200),
    c = (t - n) / 2,
    u = 2 * Math.PI * c,
    d = s ? e : 0;
  return (0, f.jsxs)(`div`, {
    className: `ring ${r ? `light` : ``}`,
    ref: o,
    style: { width: t, height: t },
    children: [
      (0, f.jsxs)(`svg`, {
        width: t,
        height: t,
        viewBox: `0 0 ${t} ${t}`,
        "aria-hidden": `true`,
        children: [
          (0, f.jsx)(`defs`, {
            children: (0, f.jsxs)(`linearGradient`, {
              id: `${a}g`,
              x1: `0`,
              y1: `0`,
              x2: `1`,
              y2: `1`,
              children: [
                (0, f.jsx)(`stop`, {
                  offset: `0`,
                  stopColor: `var(--accent-2)`,
                }),
                (0, f.jsx)(`stop`, { offset: `1`, stopColor: `var(--accent)` }),
              ],
            }),
          }),
          (0, f.jsx)(`circle`, {
            className: `ring-track`,
            cx: t / 2,
            cy: t / 2,
            r: c,
            strokeWidth: n,
          }),
          (0, f.jsx)(`circle`, {
            className: `ring-arc`,
            cx: t / 2,
            cy: t / 2,
            r: c,
            strokeWidth: n,
            stroke: `url(#${a}g)`,
            strokeDasharray: u,
            strokeDashoffset: u * (1 - d),
            transform: `rotate(-90 ${t / 2} ${t / 2})`,
          }),
          (0, f.jsxs)(`g`, {
            className: `ring-head`,
            style: {
              transform: `rotate(${d * 360}deg)`,
              transformOrigin: `50% 50%`,
            },
            children: [
              (0, f.jsx)(`circle`, {
                cx: t / 2,
                cy: n / 2,
                r: n / 2 + 3,
                className: `ring-glow`,
              }),
              (0, f.jsx)(`circle`, {
                cx: t / 2,
                cy: n / 2,
                r: n / 2 - 2.5,
                className: `ring-dot`,
              }),
            ],
          }),
        ],
      }),
      (0, f.jsx)(`div`, { className: `ring-mid`, children: i }),
    ],
  });
}
var Ct = null,
  R = null,
  wt = [],
  Tt = 0,
  Et = 0;
function Dt() {
  let e = Math.min(window.devicePixelRatio || 1, 2);
  (Ct.width = window.innerWidth * e),
    (Ct.height = window.innerHeight * e),
    R.setTransform(e, 0, 0, e, 0, 0);
}
function Ot() {
  Ct ||
    ((Ct = document.createElement(`canvas`)),
    (Ct.className = `burst-layer`),
    Ct.setAttribute(`aria-hidden`, `true`),
    document.body.appendChild(Ct),
    (R = Ct.getContext(`2d`)),
    Dt(),
    window.addEventListener(`resize`, Dt));
}
function kt(e) {
  let t = Math.min(0.033, (e - Et) / 1e3);
  (Et = e),
    R.clearRect(0, 0, window.innerWidth, window.innerHeight),
    (wt = wt.filter((e) => e.life < e.ttl));
  for (let e of wt) {
    (e.life += t),
      (e.vy += e.g * t),
      (e.vx *= e.drag),
      (e.vy *= e.drag),
      (e.x += e.vx * t),
      (e.y += e.vy * t),
      (e.rot += e.spin * t);
    let n = 1 - e.life / e.ttl;
    if (
      (R.save(),
      R.translate(e.x, e.y),
      R.rotate(e.rot),
      (R.globalAlpha = Math.min(1, n * 2.2)),
      (R.fillStyle = e.color),
      e.shape === `dot`)
    )
      R.beginPath(),
        R.arc(0, 0, e.s * (0.45 + n * 0.55), 0, Math.PI * 2),
        R.fill();
    else if (e.shape === `star`) {
      R.beginPath();
      for (let t = 0; t < 8; t++) {
        let n = t % 2 ? e.s * 0.4 : e.s,
          r = (t / 8) * Math.PI * 2;
        R.lineTo(Math.cos(r) * n, Math.sin(r) * n);
      }
      R.closePath(), R.fill();
    } else {
      let t = Math.abs(Math.cos(e.rot * 2.4));
      R.beginPath(),
        R.roundRect
          ? R.roundRect(-e.s, -e.s * 0.5 * t, e.s * 2, e.s * t, 1.5)
          : R.rect(-e.s, -e.s * 0.5 * t, e.s * 2, e.s * t),
        R.fill();
    }
    R.restore();
  }
  wt.length
    ? (Tt = requestAnimationFrame(kt))
    : ((Tt = 0), R.clearRect(0, 0, window.innerWidth, window.innerHeight));
}
var At = () => {
  let e = getComputedStyle(document.documentElement);
  return [
    e.getPropertyValue(`--accent`).trim() || `#14a58a`,
    `#f6a36d`,
    `#ffffff`,
    `#ffd27a`,
    e.getPropertyValue(`--accent-2`).trim() || `#5ee0c2`,
  ];
};
function jt(e, t, { kind: n = `spark`, count: r = 26 } = {}) {
  if (y()) return;
  Ot();
  let i = At();
  for (let a = 0; a < r; a++) {
    let r = n === `confetti`,
      o = r
        ? -Math.PI / 2 + (Math.random() - 0.5) * 1.6
        : Math.random() * Math.PI * 2,
      s = r ? 420 + Math.random() * 560 : 160 + Math.random() * 320;
    wt.push({
      x: e,
      y: t,
      vx: Math.cos(o) * s,
      vy: Math.sin(o) * s,
      g: r ? 950 : 240,
      drag: r ? 0.985 : 0.955,
      rot: Math.random() * 6,
      spin: (Math.random() - 0.5) * 10,
      s: r ? 4 + Math.random() * 4 : 2 + Math.random() * 3,
      color: i[a % i.length],
      shape: r ? (a % 5 == 0 ? `star` : `ribbon`) : a % 4 == 0 ? `star` : `dot`,
      life: 0,
      ttl: r ? 1.6 + Math.random() * 0.8 : 0.6 + Math.random() * 0.5,
    });
  }
  Tt ||= ((Et = performance.now()), requestAnimationFrame(kt));
}
function Mt(e, t) {
  if (e?.clientX || e?.clientY) return jt(e.clientX, e.clientY, t);
  let n = (e?.currentTarget ?? e)?.getBoundingClientRect?.();
  n && jt(n.left + n.width / 2, n.top + n.height / 2, t);
}
function Nt() {
  let { sheet: e, closeSheet: t } = M(),
    n = E(e),
    r = n ? `${n.kind} details` : `Details`;
  return (0, f.jsxs)(yt, {
    open: !!e,
    onClose: t,
    kind: `sheet`,
    label: r,
    children: [
      n?.kind === `project` ? (0, f.jsx)(Lt, { id: n.id }, n.id) : null,
      n?.kind === `client` ? (0, f.jsx)(Rt, { id: n.id }, n.id) : null,
      n?.kind === `invoice` ? (0, f.jsx)(Bt, { id: n.id }, n.id) : null,
    ],
  });
}
function Pt({ children: e, onClose: t }) {
  return (0, f.jsxs)(`header`, {
    className: `sh-head`,
    children: [
      (0, f.jsx)(`div`, { className: `sh-title`, children: e }),
      (0, f.jsx)(`button`, {
        type: `button`,
        className: `icon-btn`,
        "aria-label": `Close`,
        onClick: t,
        "data-skip-focus": !0,
        children: (0, f.jsx)(g, { name: `close`, size: 17, stroke: 2.2 }),
      }),
    ],
  });
}
function Ft({ what: e }) {
  let { closeSheet: t } = M();
  return (0, f.jsxs)(`div`, {
    className: `sh-gone`,
    children: [
      (0, f.jsx)(g, { name: `archive`, size: 22 }),
      (0, f.jsxs)(`p`, { children: [`This `, e, ` was deleted.`] }),
      (0, f.jsx)(`button`, {
        type: `button`,
        className: `btn glass sm`,
        onClick: t,
        children: `Close`,
      }),
    ],
  });
}
var It = Qe.map((e) => ({ v: e.id, label: e.label }));
function Lt({ id: e }) {
  let {
      studio: t,
      members: n,
      closeSheet: r,
      openSheet: i,
      openModal: a,
    } = M(),
    o = t.data.projects.find((t) => t.id === e),
    [s, c] = (0, l.useState)(``),
    u = t.data.clients.find((e) => e.id === o?.clientId),
    d = (0, l.useMemo)(
      () =>
        o ? o.team.map((e) => n.find((t) => t.id === e)).filter(Boolean) : [],
      [o, n]
    );
  if (!o) return (0, f.jsx)(Ft, { what: `project` });
  let p = dt(o),
    m = o.tasks.filter((e) => e.done).length,
    h = t.data.time
      .filter((e) => e.projectId === o.id)
      .reduce((e, t) => e + t.mins, 0),
    _ = t.data.invoices.filter((e) => e.projectId === o.id),
    v = _.filter((e) => e.paidAt).reduce((e, t) => e + t.amount, 0),
    y = t.timer?.projectId === o.id,
    b = n.find((e) => e.id === o.lead);
  return (
    o.stage !== `shipped` && Ue(o.due),
    (0, f.jsxs)(f.Fragment, {
      children: [
        (0, f.jsxs)(Pt, {
          onClose: r,
          children: [
            (0, f.jsx)(ce, { client: u, size: 46 }),
            (0, f.jsxs)(`div`, {
              children: [
                (0, f.jsxs)(`small`, {
                  className: `sh-kicker`,
                  children: [o.tag, ` · `, u?.name ?? `No client`],
                }),
                (0, f.jsx)(`h2`, { children: o.name }),
              ],
            }),
          ],
        }),
        (0, f.jsxs)(`div`, {
          className: `sh-body`,
          children: [
            (0, f.jsx)(re, {
              items: It,
              value: o.stage,
              onChange: (e) => t.moveProject(o.id, e),
              label: `Stage`,
              className: `sh-stages`,
            }),
            (0, f.jsxs)(`div`, {
              className: `sh-stats`,
              style: { "--i": 1 },
              children: [
                (0, f.jsxs)(`div`, {
                  className: `sh-ring`,
                  children: [
                    (0, f.jsx)(St, {
                      value: p,
                      size: 92,
                      stroke: 9,
                      children: (0, f.jsxs)(`b`, {
                        children: [Math.round(p * 100), `%`],
                      }),
                    }),
                    (0, f.jsxs)(`span`, {
                      children: [
                        (0, f.jsxs)(`strong`, {
                          children: [m, ` of `, o.tasks.length, ` tasks`],
                        }),
                        (0, f.jsx)(`small`, {
                          children:
                            o.stage === `shipped`
                              ? `Shipped ${Je(o.shippedAt)}`
                              : `Due ${Ge(o.due)} · ${qe(o.due)}`,
                        }),
                      ],
                    }),
                  ],
                }),
                (0, f.jsxs)(`dl`, {
                  className: `sh-facts`,
                  children: [
                    (0, f.jsxs)(`div`, {
                      children: [
                        (0, f.jsx)(`dt`, { children: `Budget` }),
                        (0, f.jsx)(`dd`, { children: P(o.budget) }),
                      ],
                    }),
                    (0, f.jsxs)(`div`, {
                      children: [
                        (0, f.jsx)(`dt`, { children: `Billed` }),
                        (0, f.jsx)(`dd`, { children: P(v) }),
                      ],
                    }),
                    (0, f.jsxs)(`div`, {
                      children: [
                        (0, f.jsx)(`dt`, { children: `Time logged` }),
                        (0, f.jsx)(`dd`, { children: Xe(h) }),
                      ],
                    }),
                    (0, f.jsxs)(`div`, {
                      children: [
                        (0, f.jsx)(`dt`, {
                          children: Ue(o.start) > 0 ? `Starts` : `Started`,
                        }),
                        (0, f.jsx)(`dd`, { children: Ge(o.start) }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            (0, f.jsxs)(`div`, {
              className: `sh-team`,
              style: { "--i": 2 },
              children: [
                (0, f.jsx)(le, { people: d, size: 32 }),
                (0, f.jsxs)(`span`, {
                  children: [
                    `Led by `,
                    (0, f.jsx)(`strong`, {
                      children: b ? `${b.first} ${b.last}` : `—`,
                    }),
                    ` · `,
                    d.length,
                    ` on the team`,
                  ],
                }),
              ],
            }),
            (0, f.jsxs)(`section`, {
              className: `sh-sec`,
              style: { "--i": 3 },
              children: [
                (0, f.jsxs)(`h3`, {
                  children: [
                    `Tasks `,
                    (0, f.jsx)(`span`, {
                      className: `count-dot`,
                      children: o.tasks.length - m,
                    }),
                  ],
                }),
                (0, f.jsx)(`ul`, {
                  className: `checklist`,
                  children: o.tasks.map((e, r) => {
                    let i = n.find((t) => t.id === e.who),
                      a = !e.done && Ue(e.due) < 0;
                    return (0, f.jsxs)(
                      `li`,
                      {
                        className: `${e.done ? `done` : ``} ${
                          e.fresh ? `fresh` : ``
                        }`,
                        style: { "--i": r },
                        children: [
                          (0, f.jsx)(`button`, {
                            type: `button`,
                            className: `check`,
                            role: `checkbox`,
                            "aria-checked": e.done,
                            "aria-label": e.title,
                            onClick: () => t.toggleTask(o.id, e.id),
                            children: (0, f.jsx)(g, {
                              name: `check`,
                              size: 13,
                              stroke: 3,
                            }),
                          }),
                          (0, f.jsx)(`span`, {
                            className: `cl-title`,
                            children: e.title,
                          }),
                          (0, f.jsx)(`em`, {
                            className: `cl-due ${a ? `late` : ``}`,
                            children: e.done
                              ? e.doneAt
                                ? Ge(e.doneAt)
                                : `Done`
                              : qe(e.due),
                          }),
                          i
                            ? (0, f.jsx)(D, {
                                src: i.photo,
                                name: `${i.first} ${i.last}`,
                                size: 24,
                              })
                            : null,
                        ],
                      },
                      e.id
                    );
                  }),
                }),
                (0, f.jsxs)(`form`, {
                  className: `cl-add`,
                  onSubmit: (e) => {
                    e.preventDefault(), t.addTask(o.id, s), c(``);
                  },
                  children: [
                    (0, f.jsx)(g, { name: `plus`, size: 15, stroke: 2.2 }),
                    (0, f.jsx)(`input`, {
                      value: s,
                      onChange: (e) => c(e.target.value),
                      placeholder: `Add a task and press Enter`,
                      "aria-label": `New task`,
                    }),
                  ],
                }),
              ],
            }),
            (0, f.jsxs)(`section`, {
              className: `sh-sec`,
              style: { "--i": 4 },
              children: [
                (0, f.jsx)(`h3`, { children: `Invoices` }),
                _.length
                  ? (0, f.jsx)(`ul`, {
                      className: `sh-rows`,
                      children: _.slice()
                        .reverse()
                        .slice(0, 5)
                        .map((e) =>
                          (0, f.jsx)(
                            `li`,
                            {
                              children: (0, f.jsxs)(`button`, {
                                type: `button`,
                                onClick: () => i(`invoice`, e.id),
                                children: [
                                  (0, f.jsxs)(`span`, {
                                    children: [
                                      (0, f.jsx)(`strong`, {
                                        children: e.number,
                                      }),
                                      (0, f.jsxs)(`small`, {
                                        children: [`Issued `, Ge(e.issued)],
                                      }),
                                    ],
                                  }),
                                  (0, f.jsx)(`b`, { children: P(e.amount) }),
                                  (0, f.jsx)(de, { status: ut(e) }),
                                ],
                              }),
                            },
                            e.id
                          )
                        ),
                    })
                  : (0, f.jsx)(`p`, {
                      className: `sh-empty`,
                      children: `Nothing billed on this project yet.`,
                    }),
              ],
            }),
          ],
        }),
        (0, f.jsxs)(`footer`, {
          className: `sh-foot`,
          children: [
            (0, f.jsxs)(`button`, {
              type: `button`,
              className: `btn ${y ? `coral` : `dark`}`,
              onClick: () => (y ? t.stopTimer() : t.startTimer(o.id)),
              children: [
                (0, f.jsx)(g, {
                  name: y ? `close` : `play`,
                  size: 16,
                  stroke: 2.2,
                }),
                ` `,
                y ? `Stop timer` : `Start timer`,
              ],
            }),
            (0, f.jsxs)(`button`, {
              type: `button`,
              className: `btn glass`,
              onClick: () =>
                a(`invoice`, { clientId: o.clientId, projectId: o.id }),
              children: [(0, f.jsx)(g, { name: `send`, size: 16 }), ` Invoice`],
            }),
            (0, f.jsx)(`button`, {
              type: `button`,
              className: `icon-btn danger`,
              "aria-label": `Delete project`,
              onClick: () => {
                r(), t.deleteProject(o.id);
              },
              children: (0, f.jsx)(g, { name: `archive`, size: 17 }),
            }),
          ],
        }),
      ],
    })
  );
}
function Rt({ id: e }) {
  let { sv: t, closeSheet: n, openSheet: r, openModal: i, toast: a } = M(),
    o = t.clients.find((t) => t.id === e);
  if (!o) return (0, f.jsx)(Ft, { what: `client` });
  let s = Fe(new Date(t.now)),
    c = Array.from({ length: 6 }, (e, t) => {
      let n = Le(s, -(5 - t)).getTime(),
        r = Le(s, -(4 - t)).getTime();
      return {
        m: Me[new Date(n).getMonth()],
        v: o.invoices
          .filter((e) => e.paidAt && e.paidAt >= n && e.paidAt < r)
          .reduce((e, t) => e + t.amount, 0),
      };
    }),
    l = Math.max(1, ...c.map((e) => e.v)),
    u = Math.max(0, Math.round((t.now - new Date(o.since).getTime()) / I / 30));
  return (0, f.jsxs)(f.Fragment, {
    children: [
      (0, f.jsxs)(Pt, {
        onClose: n,
        children: [
          (0, f.jsx)(ce, { client: o, size: 46 }),
          (0, f.jsxs)(`div`, {
            children: [
              (0, f.jsxs)(`small`, {
                className: `sh-kicker`,
                children: [o.industry, ` · `, o.city],
              }),
              (0, f.jsx)(`h2`, { children: o.name }),
            ],
          }),
        ],
      }),
      (0, f.jsxs)(`div`, {
        className: `sh-body`,
        children: [
          (0, f.jsxs)(`div`, {
            className: `sh-contact`,
            style: { "--i": 0 },
            children: [
              (0, f.jsx)(`span`, {
                className: `mono-ph`,
                "aria-hidden": `true`,
                children: o.contact
                  .split(` `)
                  .map((e) => e[0])
                  .join(``),
              }),
              (0, f.jsxs)(`span`, {
                children: [
                  (0, f.jsx)(`strong`, { children: o.contact }),
                  (0, f.jsx)(`small`, { children: o.email }),
                ],
              }),
              (0, f.jsxs)(`button`, {
                type: `button`,
                className: `btn glass sm`,
                onClick: () =>
                  a(`Email drafted`, `To ${o.contact} <${o.email}>`, {
                    icon: `mail`,
                  }),
                children: [(0, f.jsx)(g, { name: `mail`, size: 15 }), ` Email`],
              }),
            ],
          }),
          (0, f.jsxs)(`dl`, {
            className: `sh-facts three`,
            style: { "--i": 1 },
            children: [
              (0, f.jsxs)(`div`, {
                children: [
                  (0, f.jsx)(`dt`, { children: `Billed to date` }),
                  (0, f.jsx)(`dd`, {
                    children: (0, f.jsx)(ne, {
                      value: o.lifetime,
                      prefix: `$`,
                    }),
                  }),
                ],
              }),
              (0, f.jsxs)(`div`, {
                children: [
                  (0, f.jsx)(`dt`, { children: `Outstanding` }),
                  (0, f.jsx)(`dd`, {
                    className: o.late ? `late` : ``,
                    children: P(o.owed),
                  }),
                ],
              }),
              (0, f.jsxs)(`div`, {
                children: [
                  (0, f.jsx)(`dt`, { children: `Client for` }),
                  (0, f.jsx)(`dd`, {
                    children:
                      u < 1
                        ? `New`
                        : u < 12
                        ? `${u} mo`
                        : `${(u / 12).toFixed(1)} yr`,
                  }),
                ],
              }),
            ],
          }),
          (0, f.jsxs)(`section`, {
            className: `sh-sec`,
            style: { "--i": 2 },
            children: [
              (0, f.jsx)(`h3`, { children: `Paid, last 6 months` }),
              (0, f.jsx)(`div`, {
                className: `mini-bars`,
                role: `img`,
                "aria-label": c.map((e) => `${e.m} ${P(e.v)}`).join(`, `),
                children: c.map((e, t) =>
                  (0, f.jsxs)(
                    `span`,
                    {
                      style: { "--h": e.v / l, "--i": t },
                      children: [
                        (0, f.jsx)(`i`, {}),
                        (0, f.jsx)(`small`, { children: e.m }),
                      ],
                    },
                    e.m + t
                  )
                ),
              }),
            ],
          }),
          (0, f.jsxs)(`section`, {
            className: `sh-sec`,
            style: { "--i": 3 },
            children: [
              (0, f.jsx)(`h3`, { children: `Projects` }),
              o.projects.length
                ? (0, f.jsx)(`ul`, {
                    className: `sh-rows`,
                    children: o.projects.map((e) =>
                      (0, f.jsx)(
                        `li`,
                        {
                          children: (0, f.jsxs)(`button`, {
                            type: `button`,
                            onClick: () => r(`project`, e.id),
                            children: [
                              (0, f.jsxs)(`span`, {
                                children: [
                                  (0, f.jsx)(`strong`, { children: e.name }),
                                  (0, f.jsxs)(`small`, {
                                    children: [
                                      Qe.find((t) => t.id === e.stage)?.label,
                                      ` · due `,
                                      Ge(e.due),
                                    ],
                                  }),
                                ],
                              }),
                              (0, f.jsx)(`span`, {
                                className: `track sm`,
                                children: (0, f.jsx)(`span`, {
                                  className: `fill`,
                                  style: { width: `${dt(e) * 100}%` },
                                }),
                              }),
                            ],
                          }),
                        },
                        e.id
                      )
                    ),
                  })
                : (0, f.jsx)(`p`, {
                    className: `sh-empty`,
                    children: `No projects yet.`,
                  }),
            ],
          }),
          (0, f.jsxs)(`section`, {
            className: `sh-sec`,
            style: { "--i": 4 },
            children: [
              (0, f.jsx)(`h3`, { children: `Invoices` }),
              o.invoices.length
                ? (0, f.jsx)(`ul`, {
                    className: `sh-rows`,
                    children: o.invoices
                      .slice()
                      .reverse()
                      .slice(0, 6)
                      .map((e) =>
                        (0, f.jsx)(
                          `li`,
                          {
                            children: (0, f.jsxs)(`button`, {
                              type: `button`,
                              onClick: () => r(`invoice`, e.id),
                              children: [
                                (0, f.jsxs)(`span`, {
                                  children: [
                                    (0, f.jsx)(`strong`, {
                                      children: e.number,
                                    }),
                                    (0, f.jsx)(`small`, {
                                      children: e.paidAt
                                        ? `Paid ${Ge(e.paidAt)}`
                                        : `Due ${Ge(e.due)}`,
                                    }),
                                  ],
                                }),
                                (0, f.jsx)(`b`, { children: P(e.amount) }),
                                (0, f.jsx)(de, { status: ut(e) }),
                              ],
                            }),
                          },
                          e.id
                        )
                      ),
                  })
                : (0, f.jsx)(`p`, {
                    className: `sh-empty`,
                    children: `Nothing billed yet.`,
                  }),
            ],
          }),
        ],
      }),
      (0, f.jsxs)(`footer`, {
        className: `sh-foot`,
        children: [
          (0, f.jsxs)(`button`, {
            type: `button`,
            className: `btn dark`,
            onClick: () => i(`project`, { clientId: o.id }),
            children: [
              (0, f.jsx)(g, { name: `plus`, size: 16, stroke: 2.2 }),
              ` New project`,
            ],
          }),
          (0, f.jsxs)(`button`, {
            type: `button`,
            className: `btn glass`,
            onClick: () => i(`invoice`, { clientId: o.id }),
            children: [(0, f.jsx)(g, { name: `send`, size: 16 }), ` Invoice`],
          }),
        ],
      }),
    ],
  });
}
var zt = {
  Product: [`Product design`, `Prototyping and testing`, `Project management`],
  Web: [`Design and build`, `Content and SEO`, `Project management`],
  App: [`App design`, `Engineering support`, `Project management`],
  Brand: [`Brand identity`, `Brand assets`, `Project management`],
  Motion: [`Animation`, `Sound and grade`, `Project management`],
};
function Bt({ id: e }) {
  let t = M(),
    { studio: n, closeSheet: r, openSheet: i } = t,
    a = n.data.invoices.find((t) => t.id === e);
  if (!a) return (0, f.jsx)(Ft, { what: `invoice` });
  let o = n.data.clients.find((e) => e.id === a.clientId),
    s = n.data.projects.find((e) => e.id === a.projectId),
    c = ut(a),
    l = zt[s?.tag] ?? zt.Product,
    u = Math.round((a.amount * 0.7) / 50) * 50,
    d = Math.round((a.amount * 0.2) / 50) * 50,
    p = [
      [l[0], u],
      [l[1], d],
      [l[2], a.amount - u - d],
    ],
    m = [
      { label: `Issued`, when: Ke(a.issued), on: !0 },
      {
        label: a.reminded ? `Reminder sent` : `Sent`,
        when: a.reminded ? Je(a.reminded) : Ke(a.issued),
        on: !0,
      },
      {
        label: c === `overdue` ? `Overdue` : `Due`,
        when: `${Ke(a.due)}${a.paidAt ? `` : ` · ${qe(a.due)}`}`,
        on: c !== `pending`,
        late: c === `overdue`,
      },
      {
        label: `Paid`,
        when: a.paidAt ? Ke(a.paidAt) : `Waiting`,
        on: !!a.paidAt,
      },
    ];
  return (0, f.jsxs)(f.Fragment, {
    children: [
      (0, f.jsxs)(Pt, {
        onClose: r,
        children: [
          (0, f.jsx)(ce, { client: o, size: 46 }),
          (0, f.jsxs)(`div`, {
            children: [
              (0, f.jsxs)(`small`, {
                className: `sh-kicker`,
                children: [a.number, ` · `, o?.name],
              }),
              (0, f.jsx)(`h2`, {
                children: (0, f.jsx)(ne, { value: a.amount, prefix: `$` }),
              }),
            ],
          }),
        ],
      }),
      (0, f.jsxs)(`div`, {
        className: `sh-body`,
        children: [
          (0, f.jsxs)(`div`, {
            className: `sh-status`,
            style: { "--i": 0 },
            children: [
              (0, f.jsx)(de, { status: c }),
              (0, f.jsx)(`span`, {
                children:
                  c === `paid`
                    ? `Paid ${Je(a.paidAt)}`
                    : c === `overdue`
                    ? `${-Ue(a.due)} days past due`
                    : `Due ${qe(a.due).toLowerCase()}`,
              }),
            ],
          }),
          (0, f.jsx)(`ol`, {
            className: `steps`,
            style: { "--i": 1 },
            children: m.map((e, t) =>
              (0, f.jsxs)(
                `li`,
                {
                  className: `${e.on ? `on` : ``} ${e.late ? `late` : ``}`,
                  style: { "--s": t },
                  children: [
                    (0, f.jsx)(`i`, {}),
                    (0, f.jsxs)(`span`, {
                      children: [
                        (0, f.jsx)(`strong`, { children: e.label }),
                        (0, f.jsx)(`small`, { children: e.when }),
                      ],
                    }),
                  ],
                },
                e.label
              )
            ),
          }),
          (0, f.jsxs)(`section`, {
            className: `sh-sec`,
            style: { "--i": 2 },
            children: [
              (0, f.jsx)(`h3`, { children: `Line items` }),
              (0, f.jsxs)(`ul`, {
                className: `lines`,
                children: [
                  p.map(([e, t]) =>
                    (0, f.jsxs)(
                      `li`,
                      {
                        children: [
                          (0, f.jsx)(`span`, { children: e }),
                          (0, f.jsx)(`b`, { children: P(t) }),
                        ],
                      },
                      e
                    )
                  ),
                  (0, f.jsxs)(`li`, {
                    className: `total`,
                    children: [
                      (0, f.jsx)(`span`, { children: `Total` }),
                      (0, f.jsx)(`b`, { children: P(a.amount) }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          (0, f.jsxs)(`section`, {
            className: `sh-sec`,
            style: { "--i": 3 },
            children: [
              (0, f.jsx)(`h3`, { children: `Billed to` }),
              (0, f.jsxs)(`ul`, {
                className: `sh-rows`,
                children: [
                  (0, f.jsx)(`li`, {
                    children: (0, f.jsxs)(`button`, {
                      type: `button`,
                      onClick: () => i(`client`, o.id),
                      children: [
                        (0, f.jsxs)(`span`, {
                          children: [
                            (0, f.jsx)(`strong`, { children: o?.name }),
                            (0, f.jsxs)(`small`, {
                              children: [o?.contact, ` · `, o?.email],
                            }),
                          ],
                        }),
                        (0, f.jsx)(g, { name: `arrowRight`, size: 15 }),
                      ],
                    }),
                  }),
                  s
                    ? (0, f.jsx)(`li`, {
                        children: (0, f.jsxs)(`button`, {
                          type: `button`,
                          onClick: () => i(`project`, s.id),
                          children: [
                            (0, f.jsxs)(`span`, {
                              children: [
                                (0, f.jsx)(`strong`, { children: s.name }),
                                (0, f.jsx)(`small`, {
                                  children: Qe.find((e) => e.id === s.stage)
                                    ?.label,
                                }),
                              ],
                            }),
                            (0, f.jsx)(g, { name: `arrowRight`, size: 15 }),
                          ],
                        }),
                      })
                    : null,
                ],
              }),
            ],
          }),
        ],
      }),
      (0, f.jsxs)(`footer`, {
        className: `sh-foot`,
        children: [
          a.paidAt
            ? (0, f.jsxs)(`button`, {
                type: `button`,
                className: `btn glass`,
                disabled: !0,
                children: [
                  (0, f.jsx)(g, { name: `check`, size: 16, stroke: 2.4 }),
                  ` Paid in full`,
                ],
              })
            : (0, f.jsxs)(f.Fragment, {
                children: [
                  (0, f.jsxs)(`button`, {
                    type: `button`,
                    className: `btn dark`,
                    onClick: (e) => {
                      n.markPaid(a.id, t.user.first),
                        Mt(e, { kind: `confetti`, count: 40 });
                    },
                    children: [
                      (0, f.jsx)(g, { name: `check`, size: 16, stroke: 2.4 }),
                      ` Mark as paid`,
                    ],
                  }),
                  (0, f.jsxs)(`button`, {
                    type: `button`,
                    className: `btn glass`,
                    onClick: () => n.remind(a.id),
                    children: [
                      (0, f.jsx)(g, { name: `mail`, size: 16 }),
                      ` Remind`,
                    ],
                  }),
                ],
              }),
          (0, f.jsx)(`button`, {
            type: `button`,
            className: `icon-btn danger`,
            "aria-label": `Void invoice`,
            onClick: () => {
              r(), n.deleteInvoice(a.id);
            },
            children: (0, f.jsx)(g, { name: `archive`, size: 17 }),
          }),
        ],
      }),
    ],
  });
}
var Vt = {
  project: `New project`,
  invoice: `New invoice`,
  client: `Add a client`,
  event: `New event`,
};
function Ht() {
  let { modal: e, closeModal: t } = M(),
    n = E(e);
  return (0, f.jsx)(yt, {
    open: !!e,
    onClose: t,
    kind: `modal`,
    label: n ? Vt[n.kind] : `Form`,
    children: n
      ? (0, f.jsxs)(`div`, {
          className: `form-card`,
          children: [
            (0, f.jsxs)(`header`, {
              className: `form-head`,
              children: [
                (0, f.jsx)(`h2`, { children: Vt[n.kind] }),
                (0, f.jsx)(`button`, {
                  type: `button`,
                  className: `icon-btn`,
                  "aria-label": `Close`,
                  onClick: t,
                  "data-skip-focus": !0,
                  children: (0, f.jsx)(g, {
                    name: `close`,
                    size: 17,
                    stroke: 2.2,
                  }),
                }),
              ],
            }),
            n.kind === `project`
              ? (0, f.jsx)(Gt, { preset: n.preset }, JSON.stringify(n))
              : null,
            n.kind === `invoice`
              ? (0, f.jsx)(z, { preset: n.preset }, JSON.stringify(n))
              : null,
            n.kind === `client` ? (0, f.jsx)(Kt, {}, JSON.stringify(n)) : null,
            n.kind === `event`
              ? (0, f.jsx)(Jt, { preset: n.preset }, JSON.stringify(n))
              : null,
          ],
        })
      : null,
  });
}
function Ut({ label: e, children: t, wide: n }) {
  return (0, f.jsxs)(`label`, {
    className: `field ${n ? `wide` : ``}`,
    children: [(0, f.jsx)(`span`, { children: e }), t],
  });
}
function Wt({ ok: e, label: t, icon: n = `check` }) {
  let { closeModal: r } = M();
  return (0, f.jsxs)(`div`, {
    className: `form-actions`,
    children: [
      (0, f.jsx)(`button`, {
        type: `button`,
        className: `btn glass`,
        onClick: r,
        children: `Cancel`,
      }),
      (0, f.jsxs)(`button`, {
        type: `submit`,
        className: `btn dark`,
        disabled: !e,
        children: [(0, f.jsx)(g, { name: n, size: 16, stroke: 2.2 }), ` `, t],
      }),
    ],
  });
}
function Gt({ preset: e }) {
  let { studio: t, members: n, closeModal: r, openSheet: i, go: a } = M(),
    o = t.data.clients,
    [s, c] = (0, l.useState)({
      name: ``,
      clientId: e.clientId ?? o[0]?.id,
      tag: `Product`,
      lead: n[0]?.id,
      due: L(Ie(new Date(), 30)),
      budget: `24000`,
      stage: `backlog`,
    }),
    u = (e) => (t) => c((n) => ({ ...n, [e]: t.target ? t.target.value : t })),
    d = s.name.trim().length > 1 && s.clientId && s.due >= He();
  return (0, f.jsxs)(`form`, {
    className: `form-grid`,
    onSubmit: (e) => {
      if ((e.preventDefault(), !d)) return;
      let n = t.addProject({ ...s, name: s.name.trim() });
      Mt(e.nativeEvent.submitter ?? e.currentTarget, {
        kind: `confetti`,
        count: 36,
      }),
        r(),
        a(`projects`),
        window.setTimeout(() => i(`project`, n), 420);
    },
    children: [
      (0, f.jsx)(Ut, {
        label: `Project name`,
        wide: !0,
        children: (0, f.jsx)(`input`, {
          value: s.name,
          onChange: u(`name`),
          placeholder: `e.g. Lumen pricing page`,
          "data-autofocus": !0,
        }),
      }),
      (0, f.jsx)(Ut, {
        label: `Client`,
        children: (0, f.jsx)(`select`, {
          value: s.clientId,
          onChange: u(`clientId`),
          children: o.map((e) =>
            (0, f.jsx)(`option`, { value: e.id, children: e.name }, e.id)
          ),
        }),
      }),
      (0, f.jsx)(Ut, {
        label: `Lead`,
        children: (0, f.jsx)(`select`, {
          value: s.lead,
          onChange: u(`lead`),
          children: n.map((e) =>
            (0, f.jsxs)(
              `option`,
              { value: e.id, children: [e.first, ` `, e.last] },
              e.id
            )
          ),
        }),
      }),
      (0, f.jsxs)(`div`, {
        className: `field wide`,
        children: [
          (0, f.jsx)(`span`, { children: `Type` }),
          (0, f.jsx)(re, {
            items: $e.map((e) => ({ v: e, label: e })),
            value: s.tag,
            onChange: u(`tag`),
            label: `Project type`,
          }),
        ],
      }),
      (0, f.jsx)(Ut, {
        label: `Due date`,
        children: (0, f.jsx)(`input`, {
          type: `date`,
          value: s.due,
          min: He(),
          onChange: u(`due`),
        }),
      }),
      (0, f.jsx)(Ut, {
        label: `Budget (USD)`,
        children: (0, f.jsx)(`input`, {
          inputMode: `numeric`,
          value: s.budget,
          onChange: (e) =>
            c((t) => ({ ...t, budget: e.target.value.replace(/[^\d]/g, ``) })),
        }),
      }),
      (0, f.jsxs)(`div`, {
        className: `field wide`,
        children: [
          (0, f.jsx)(`span`, { children: `Start in` }),
          (0, f.jsx)(re, {
            items: [
              { v: `backlog`, label: `Backlog` },
              { v: `progress`, label: `In progress` },
            ],
            value: s.stage,
            onChange: u(`stage`),
            label: `Stage`,
          }),
        ],
      }),
      (0, f.jsxs)(`p`, {
        className: `form-note wide`,
        children: [
          (0, f.jsx)(g, { name: `sparkle`, size: 14 }),
          ` Five starter tasks for a `,
          s.tag.toLowerCase(),
          ` project are added, spread up to the due date.`,
        ],
      }),
      (0, f.jsx)(Wt, { ok: d, label: `Create project`, icon: `plus` }),
    ],
  });
}
function z({ preset: e }) {
  let { studio: t, closeModal: n, sv: r } = M(),
    { clients: i, projects: a } = t.data,
    [o, s] = (0, l.useState)({
      clientId: e.clientId ?? i[0]?.id,
      projectId: e.projectId ?? ``,
      amount: ``,
      terms: 30,
      paid: !1,
    }),
    c = a.filter((e) => e.clientId === o.clientId),
    u = Number(o.amount) || 0,
    d = o.clientId && u >= 50;
  return (0, f.jsxs)(`form`, {
    className: `form-grid`,
    onSubmit: (e) => {
      e.preventDefault(),
        d &&
          (t.addInvoice({ ...o, amount: u }),
          Mt(e.nativeEvent.submitter ?? e.currentTarget, { count: 30 }),
          n());
    },
    children: [
      (0, f.jsx)(Ut, {
        label: `Client`,
        children: (0, f.jsx)(`select`, {
          value: o.clientId,
          onChange: (e) =>
            s((t) => ({ ...t, clientId: e.target.value, projectId: `` })),
          children: i.map((e) =>
            (0, f.jsx)(`option`, { value: e.id, children: e.name }, e.id)
          ),
        }),
      }),
      (0, f.jsx)(Ut, {
        label: `Project`,
        children: (0, f.jsxs)(`select`, {
          value: o.projectId,
          onChange: (e) => s((t) => ({ ...t, projectId: e.target.value })),
          children: [
            (0, f.jsx)(`option`, { value: ``, children: `No project` }),
            c.map((e) =>
              (0, f.jsx)(`option`, { value: e.id, children: e.name }, e.id)
            ),
          ],
        }),
      }),
      (0, f.jsx)(Ut, {
        label: `Amount (USD)`,
        wide: !0,
        children: (0, f.jsx)(`input`, {
          inputMode: `numeric`,
          value: o.amount,
          onChange: (e) =>
            s((t) => ({ ...t, amount: e.target.value.replace(/[^\d]/g, ``) })),
          placeholder: `e.g. 8400`,
          "data-autofocus": !0,
        }),
      }),
      (0, f.jsxs)(`div`, {
        className: `field wide`,
        children: [
          (0, f.jsx)(`span`, { children: `Payment terms` }),
          (0, f.jsx)(re, {
            items: [
              { v: 14, label: `14 days` },
              { v: 30, label: `30 days` },
              { v: 45, label: `45 days` },
            ],
            value: o.terms,
            onChange: (e) => s((t) => ({ ...t, terms: e })),
            label: `Payment terms`,
          }),
        ],
      }),
      (0, f.jsxs)(`label`, {
        className: `form-toggle wide`,
        children: [
          (0, f.jsxs)(`span`, {
            children: [
              (0, f.jsx)(`strong`, { children: `Already paid` }),
              (0, f.jsx)(`small`, {
                children: `Record it as a payment received today`,
              }),
            ],
          }),
          (0, f.jsx)(`button`, {
            type: `button`,
            role: `switch`,
            "aria-checked": o.paid,
            className: `switch ${o.paid ? `on` : ``}`,
            onClick: () => s((e) => ({ ...e, paid: !e.paid })),
            children: (0, f.jsx)(`i`, {}),
          }),
        ],
      }),
      (0, f.jsxs)(`div`, {
        className: `form-sum wide`,
        children: [
          (0, f.jsx)(`span`, {
            children: o.paid
              ? `Received today`
              : `Due ${new Date(r.now + o.terms * 864e5).toLocaleDateString(
                  `en-US`,
                  { month: `short`, day: `numeric` }
                )}`,
          }),
          (0, f.jsx)(`b`, { children: P(u) }),
        ],
      }),
      (0, f.jsx)(Wt, {
        ok: d,
        label: o.paid ? `Record payment` : `Send invoice`,
        icon: o.paid ? `check` : `send`,
      }),
    ],
  });
}
function Kt() {
  let { studio: e, closeModal: t, openSheet: n, go: r } = M(),
    [i, a] = (0, l.useState)({
      name: ``,
      industry: ``,
      contact: ``,
      email: ``,
      city: ``,
    }),
    o = (e) => (t) => a((n) => ({ ...n, [e]: t.target.value })),
    s = i.name.trim() && i.contact.trim() && /.+@.+\..+/.test(i.email);
  return (0, f.jsxs)(`form`, {
    className: `form-grid`,
    onSubmit: (a) => {
      if ((a.preventDefault(), !s)) return;
      let o = e.addClient({
        ...i,
        name: i.name.trim(),
        industry: i.industry.trim() || `Other`,
        city: i.city.trim() || `—`,
      });
      t(), r(`clients`), window.setTimeout(() => n(`client`, o), 420);
    },
    children: [
      (0, f.jsx)(Ut, {
        label: `Company`,
        wide: !0,
        children: (0, f.jsx)(`input`, {
          value: i.name,
          onChange: o(`name`),
          placeholder: `e.g. Halcyon Coffee`,
          "data-autofocus": !0,
        }),
      }),
      (0, f.jsx)(Ut, {
        label: `Industry`,
        children: (0, f.jsx)(`input`, {
          value: i.industry,
          onChange: o(`industry`),
          placeholder: `Food & drink`,
        }),
      }),
      (0, f.jsx)(Ut, {
        label: `City`,
        children: (0, f.jsx)(`input`, {
          value: i.city,
          onChange: o(`city`),
          placeholder: `Melbourne`,
        }),
      }),
      (0, f.jsx)(Ut, {
        label: `Contact name`,
        children: (0, f.jsx)(`input`, {
          value: i.contact,
          onChange: o(`contact`),
          placeholder: `Grace Lee`,
        }),
      }),
      (0, f.jsx)(Ut, {
        label: `Contact email`,
        children: (0, f.jsx)(`input`, {
          type: `email`,
          value: i.email,
          onChange: o(`email`),
          placeholder: `grace@halcyon.co`,
        }),
      }),
      (0, f.jsx)(Wt, { ok: s, label: `Add client`, icon: `plus` }),
    ],
  });
}
var qt = [`accent`, `peach`, `blue`, `violet`];
function Jt({ preset: e }) {
  let { studio: t, closeModal: n } = M(),
    [r, i] = (0, l.useState)({
      title: ``,
      date: e.date ?? He(),
      time: `15:00`,
      place: ``,
      tone: `accent`,
    }),
    a = (e) => (t) => i((n) => ({ ...n, [e]: t.target.value })),
    o = r.title.trim() && r.date && r.time;
  return (0, f.jsxs)(`form`, {
    className: `form-grid`,
    onSubmit: (e) => {
      e.preventDefault(),
        o &&
          (t.addEvent({
            ...r,
            title: r.title.trim(),
            place: r.place.trim() || `No place set`,
          }),
          n());
    },
    children: [
      (0, f.jsx)(Ut, {
        label: `Title`,
        wide: !0,
        children: (0, f.jsx)(`input`, {
          value: r.title,
          onChange: a(`title`),
          placeholder: `e.g. Lumen design review`,
          "data-autofocus": !0,
        }),
      }),
      (0, f.jsx)(Ut, {
        label: `Date`,
        children: (0, f.jsx)(`input`, {
          type: `date`,
          value: r.date,
          onChange: a(`date`),
        }),
      }),
      (0, f.jsx)(Ut, {
        label: `Time`,
        children: (0, f.jsx)(`input`, {
          type: `time`,
          value: r.time,
          onChange: a(`time`),
        }),
      }),
      (0, f.jsx)(Ut, {
        label: `Where`,
        wide: !0,
        children: (0, f.jsx)(`input`, {
          value: r.place,
          onChange: a(`place`),
          placeholder: `Zoom, Room Aurora…`,
        }),
      }),
      (0, f.jsxs)(`div`, {
        className: `field wide`,
        children: [
          (0, f.jsx)(`span`, { children: `Colour` }),
          (0, f.jsx)(`div`, {
            className: `tone-pick`,
            role: `radiogroup`,
            "aria-label": `Colour`,
            children: qt.map((e) =>
              (0, f.jsx)(
                `button`,
                {
                  type: `button`,
                  role: `radio`,
                  "aria-checked": r.tone === e,
                  "aria-label": e,
                  className: `tone-dot ${e} ${r.tone === e ? `on` : ``}`,
                  onClick: () => i((t) => ({ ...t, tone: e })),
                },
                e
              )
            ),
          }),
        ],
      }),
      (0, f.jsx)(Wt, { ok: o, label: `Add event`, icon: `calendar` }),
    ],
  });
}
var Yt = (e) => {
  let t = Math.floor(e / 1e3),
    n = Math.floor(t / 3600),
    r = Math.floor((t % 3600) / 60),
    i = (e) => String(e).padStart(2, `0`);
  return n ? `${n}:${i(r)}:${i(t % 60)}` : `${i(r)}:${i(t % 60)}`;
};
function Xt() {
  let { studio: e, openSheet: t } = M(),
    n = e.timer,
    [r, i] = (0, l.useState)(() => Date.now());
  if (
    ((0, l.useEffect)(() => {
      if (!n) return;
      let e = window.setInterval(() => i(Date.now()), 1e3);
      return () => window.clearInterval(e);
    }, [n]),
    !n)
  )
    return null;
  let a = e.data.projects.find((e) => e.id === n.projectId);
  return (0, f.jsxs)(`div`, {
    className: `timer-pill`,
    role: `status`,
    "aria-live": `off`,
    children: [
      (0, f.jsxs)(`button`, {
        type: `button`,
        className: `tp-main`,
        onClick: () => a && t(`project`, a.id),
        children: [
          (0, f.jsx)(`i`, { className: `tp-dot` }),
          (0, f.jsxs)(`span`, {
            className: `tp-txt`,
            children: [
              (0, f.jsx)(`b`, { children: Yt(Math.max(0, r - n.start)) }),
              (0, f.jsx)(`small`, { children: a?.name ?? `Focus work` }),
            ],
          }),
        ],
      }),
      (0, f.jsx)(`button`, {
        type: `button`,
        className: `tp-stop`,
        "aria-label": `Stop the timer`,
        onClick: e.stopTimer,
        children: (0, f.jsx)(g, { name: `close`, size: 14, stroke: 2.6 }),
      }),
    ],
  });
}
function Zt({ title: e, sub: t, children: n }) {
  return (0, f.jsxs)(`header`, {
    className: `page-head`,
    children: [
      (0, f.jsxs)(`div`, {
        children: [
          (0, f.jsx)(`h1`, { children: (0, f.jsx)(se, { text: e }) }),
          t ? (0, f.jsx)(`p`, { className: `page-sub`, children: t }) : null,
        ],
      }),
      n ? (0, f.jsx)(`div`, { className: `page-actions`, children: n }) : null,
    ],
  });
}
var Qt = [
    `no`,
    `one`,
    `two`,
    `three`,
    `four`,
    `five`,
    `six`,
    `seven`,
    `eight`,
    `nine`,
  ],
  $t = (e) => {
    let t = new Date(e);
    return Math.floor((t - new Date(t.getFullYear(), 0, 1)) / 12096e5) + 1;
  };
function en({ className: e = `` }) {
  let { members: t, addMember: n, go: r, sv: i } = M(),
    a = t.filter((e) => e.online).length,
    o = t.slice(0, 6),
    s = i.sprint,
    c = i.tasks7 >= i.tasksPrev7,
    l = [
      { value: i.active.length, label: `projects live` },
      { value: s.dueSoon, label: `due this week` },
      { value: i.onTime, suffix: `%`, label: `on time` },
    ],
    u = s.review
      ? `${Qt[s.review] ?? s.review} launch${
          s.review === 1 ? ` is` : `es are`
        } ready to go live`
      : `nothing is waiting on review`;
  return (0, f.jsxs)(`section`, {
    className: `card hero ${e}`,
    "data-reveal": !0,
    children: [
      (0, f.jsxs)(`div`, {
        className: `hero-copy`,
        children: [
          (0, f.jsxs)(`span`, {
            className: `hero-tag`,
            children: [
              (0, f.jsx)(`i`, {}),
              ` Sprint `,
              $t(i.now),
              ` · `,
              a,
              ` teammates online`,
            ],
          }),
          (0, f.jsx)(`h2`, {
            children: c
              ? (0, f.jsxs)(f.Fragment, {
                  children: [
                    `Your studio is on a `,
                    (0, f.jsx)(`em`, { children: `roll` }),
                    ` this week`,
                  ],
                })
              : (0, f.jsxs)(f.Fragment, {
                  children: [
                    `A `,
                    (0, f.jsx)(`em`, { children: `big` }),
                    ` week ahead for the studio`,
                  ],
                }),
          }),
          (0, f.jsxs)(`p`, {
            children: [s.pct, `% of the sprint is shipped and `, u, `.`],
          }),
          (0, f.jsx)(`div`, {
            className: `hero-stats`,
            children: l.map((e, t) =>
              (0, f.jsxs)(
                `span`,
                {
                  className: `h-stat`,
                  style: { "--s": t },
                  children: [
                    (0, f.jsx)(`b`, {
                      children: (0, f.jsx)(ne, {
                        value: e.value,
                        suffix: e.suffix,
                        delay: 250 + t * 120,
                      }),
                    }),
                    (0, f.jsx)(`small`, { children: e.label }),
                  ],
                },
                e.label
              )
            ),
          }),
          (0, f.jsxs)(`div`, {
            className: `hero-cta`,
            children: [
              (0, f.jsxs)(`button`, {
                type: `button`,
                className: `btn light`,
                onClick: () => r(`projects`),
                children: [
                  `View sprint `,
                  (0, f.jsx)(g, { name: `arrowUpRight`, size: 17, stroke: 2 }),
                ],
              }),
              (0, f.jsxs)(`button`, {
                type: `button`,
                className: `btn outline-light`,
                onClick: (e) => {
                  n(), Mt(e, { kind: `confetti`, count: 36 });
                },
                children: [
                  (0, f.jsx)(g, { name: `plus`, size: 17, stroke: 2.2 }),
                  ` Add member`,
                ],
              }),
            ],
          }),
        ],
      }),
      (0, f.jsxs)(`div`, {
        className: `hero-orbit`,
        "aria-hidden": `true`,
        children: [
          (0, f.jsxs)(St, {
            value: s.pct / 100,
            size: 176,
            stroke: 12,
            light: !0,
            children: [
              (0, f.jsx)(`b`, {
                children: (0, f.jsx)(ne, {
                  value: s.pct,
                  suffix: `%`,
                  delay: 200,
                }),
              }),
              (0, f.jsx)(`span`, { children: `shipped` }),
            ],
          }),
          (0, f.jsx)(`div`, {
            className: `orbit`,
            children: o.map((e, t) =>
              (0, f.jsx)(
                `span`,
                {
                  className: `orbit-face`,
                  style: { "--a": `${(360 / o.length) * t}deg`, "--f": t },
                  children: (0, f.jsx)(D, {
                    src: e.photo,
                    name: `${e.first} ${e.last}`,
                    size: 38,
                  }),
                },
                e.id
              )
            ),
          }),
        ],
      }),
    ],
  });
}
function tn({ className: e = `` }) {
  let { go: t, studio: n, sv: r, openModal: i } = M(),
    a = L(new Date(r.now)),
    [o, s] = (0, l.useState)(a),
    c = (0, l.useRef)(null);
  w(c, o);
  let u = Array.from({ length: 7 }, (e, t) => Ie(Be(new Date(r.now)), t)),
    d = new Date(o + `T00:00`),
    p = n.data.events,
    m = p
      .filter((e) => e.date === o)
      .sort((e, t) => e.time.localeCompare(t.time)),
    h = `${String(new Date(r.now).getHours()).padStart(2, `0`)}:${String(
      new Date(r.now).getMinutes()
    ).padStart(2, `0`)}`,
    _ = o === a ? m.find((e) => e.time >= h)?.id : null;
  return (0, f.jsxs)(`section`, {
    className: `card agenda-c ${e}`,
    "data-reveal": !0,
    children: [
      (0, f.jsxs)(`div`, {
        className: `ag-head`,
        children: [
          (0, f.jsx)(
            `b`,
            {
              className: `ag-num`,
              children: String(d.getDate()).padStart(2, `0`),
            },
            o
          ),
          (0, f.jsxs)(`span`, {
            className: `ag-when`,
            children: [
              (0, f.jsx)(`strong`, { children: Pe[d.getDay()] }),
              (0, f.jsxs)(`small`, {
                children: [
                  Ne[d.getMonth()],
                  ` `,
                  d.getFullYear(),
                  ` · `,
                  m.length,
                  ` event`,
                  m.length === 1 ? `` : `s`,
                ],
              }),
            ],
          }),
          (0, f.jsx)(`button`, {
            type: `button`,
            className: `icon-btn`,
            "aria-label": `Open schedule`,
            onClick: () => t(`schedule`),
            children: (0, f.jsx)(g, { name: `calendar`, size: 17 }),
          }),
        ],
      }),
      (0, f.jsxs)(`div`, {
        className: `ag-chips`,
        ref: c,
        role: `group`,
        "aria-label": `Days`,
        children: [
          (0, f.jsx)(`span`, { className: `pill`, "aria-hidden": `true` }),
          u.map((e) => {
            let t = L(e),
              n = p.filter((e) => e.date === t).length;
            return (0, f.jsxs)(
              `button`,
              {
                type: `button`,
                className: `ag-chip ${t === a ? `is-today` : ``}`,
                "aria-pressed": t === o,
                onClick: () => s(t),
                children: [
                  (0, f.jsx)(`small`, { children: Pe[e.getDay()][0] }),
                  (0, f.jsx)(`b`, { children: e.getDate() }),
                  n ? (0, f.jsx)(`i`, {}) : null,
                ],
              },
              t
            );
          }),
        ],
      }),
      (0, f.jsx)(
        `ol`,
        {
          className: `ag-list`,
          children: m.length
            ? m
                .slice(0, 3)
                .map((e, t) =>
                  (0, f.jsxs)(
                    `li`,
                    {
                      className: e.tone,
                      style: { "--i": t },
                      children: [
                        (0, f.jsx)(`span`, {
                          className: `ag-time`,
                          children: e.time,
                        }),
                        (0, f.jsx)(`span`, { className: `ag-bar` }),
                        (0, f.jsxs)(`span`, {
                          className: `ag-txt`,
                          children: [
                            (0, f.jsx)(`strong`, { children: e.title }),
                            (0, f.jsxs)(`small`, {
                              children: [
                                (0, f.jsx)(g, { name: `mapPin`, size: 12 }),
                                ` `,
                                e.place,
                              ],
                            }),
                          ],
                        }),
                        e.id === _
                          ? (0, f.jsx)(`em`, { children: `Next` })
                          : null,
                      ],
                    },
                    e.id
                  )
                )
            : (0, f.jsxs)(`li`, {
                className: `ag-empty`,
                children: [
                  (0, f.jsx)(g, { name: `sparkle`, size: 16 }),
                  ` A clear day.`,
                  ` `,
                  (0, f.jsx)(`button`, {
                    type: `button`,
                    className: `link`,
                    onClick: () => i(`event`, { date: o }),
                    children: `Add something`,
                  }),
                ],
              }),
        },
        o
      ),
    ],
  });
}
function nn() {
  let { sv: e } = M();
  return e.kpis.map((e, t) =>
    (0, f.jsxs)(
      `section`,
      {
        className: `kpi ${e.id}`,
        "data-reveal": !0,
        children: [
          (0, f.jsxs)(`div`, {
            className: `kpi-top`,
            children: [
              (0, f.jsx)(`span`, {
                className: `kpi-ic`,
                children: (0, f.jsx)(g, {
                  name: e.icon,
                  size: 19,
                  stroke: 1.8,
                }),
              }),
              (0, f.jsx)(ie, { value: e.trend }),
            ],
          }),
          (0, f.jsx)(`div`, {
            className: `kpi-num`,
            children: (0, f.jsx)(ne, {
              value: e.value,
              decimals: e.decimals || 0,
              prefix: e.prefix,
              suffix: e.suffix,
              delay: t * 90,
            }),
          }),
          (0, f.jsxs)(`div`, {
            className: `kpi-foot`,
            children: [
              (0, f.jsxs)(`div`, {
                children: [
                  (0, f.jsx)(`strong`, { children: e.label }),
                  (0, f.jsx)(`small`, { children: e.sub }),
                ],
              }),
              (0, f.jsx)(A, {
                data: e.spark,
                w: 74,
                h: 36,
                tone: e.trend < 0 ? `down` : `accent`,
              }),
            ],
          }),
        ],
      },
      e.id
    )
  );
}
function rn() {
  let { sv: e, studio: t, openModal: n, openSheet: r, toast: i } = M(),
    a = e.overdue[0],
    o = [
      {
        id: `project`,
        icon: `layers`,
        label: `New project`,
        sub: `${e.byStage.backlog.length} in the backlog`,
        run: () => n(`project`),
      },
      {
        id: `invoice`,
        icon: `send`,
        label: `Send an invoice`,
        sub: `${ve(e.outstanding)} still open`,
        run: () => n(`invoice`),
      },
      {
        id: `chase`,
        icon: `mail`,
        label: `Chase a payment`,
        sub: e.overdue.length
          ? `${e.overdue.length} overdue`
          : `Nothing overdue`,
        run: () =>
          a
            ? r(`invoice`, a.id)
            : i(`All caught up`, `No invoice is past its due date.`, {
                icon: `check`,
              }),
      },
      {
        id: `timer`,
        icon: `clock`,
        label: t.timer ? `Stop the timer` : `Start the timer`,
        sub: t.timer ? `Log the time` : `${e.focus[0].total}h tracked today`,
        run: () =>
          t.timer ? t.stopTimer() : t.startTimer(e.active[0]?.id ?? null),
      },
      {
        id: `client`,
        icon: `briefcase`,
        label: `Add a client`,
        sub: `${e.clients.length} on the books`,
        run: () => n(`client`),
      },
      {
        id: `export`,
        icon: `download`,
        label: `Export invoices`,
        sub: `CSV for your accountant`,
        run: () => gt(t.data, i),
      },
    ];
  return (0, f.jsx)(`div`, {
    className: `quick`,
    "data-reveal": !0,
    children: o.map((e, t) =>
      (0, f.jsxs)(
        `button`,
        {
          type: `button`,
          className: `chip-action`,
          style: { "--q": t },
          onClick: e.run,
          children: [
            (0, f.jsx)(`span`, {
              className: `chip-ic`,
              children: (0, f.jsx)(g, { name: e.icon, size: 18 }),
            }),
            (0, f.jsxs)(`span`, {
              className: `chip-txt`,
              children: [
                (0, f.jsx)(`strong`, { children: e.label }),
                (0, f.jsx)(`small`, { children: e.sub }),
              ],
            }),
          ],
        },
        e.id
      )
    ),
  });
}
var an = [
  { v: 3, label: `3 months` },
  { v: 6, label: `6 months` },
  { v: 12, label: `12 months` },
];
function on({ className: e = ``, height: t = 250 }) {
  let { sv: n, openModal: r } = M(),
    [i, a] = (0, l.useState)(6),
    o = n.months.slice(-i),
    s = Math.round(o.reduce((e, t) => e + t.total, 0)),
    c = o.reduce((e, t) => e + t.profit, 0),
    u = Math.max(
      15,
      Math.ceil(Math.max(...o.map((e) => e.profit + e.cost)) / 15) * 15
    );
  return (0, f.jsxs)(`section`, {
    className: `card revenue ${e}`,
    "data-reveal": !0,
    children: [
      (0, f.jsxs)(j, {
        title: `Revenue`,
        sub: `$${s.toLocaleString()}K paid and $${c.toLocaleString()}K profit in the last ${i} months`,
        children: [
          (0, f.jsx)(re, { items: an, value: i, onChange: a, label: `Period` }),
          (0, f.jsxs)(`button`, {
            type: `button`,
            className: `btn dark`,
            onClick: () => r(`invoice`),
            children: [
              (0, f.jsx)(g, { name: `plus`, size: 17, stroke: 2.2 }),
              ` New invoice`,
            ],
          }),
        ],
      }),
      (0, f.jsxs)(`div`, {
        className: `legend-row`,
        children: [
          (0, f.jsxs)(`span`, {
            children: [(0, f.jsx)(`i`, { className: `dot profit` }), ` Profit`],
          }),
          (0, f.jsxs)(`span`, {
            children: [(0, f.jsx)(`i`, { className: `dot cost` }), ` Cost`],
          }),
        ],
      }),
      (0, f.jsx)(bt, { data: o, height: t, max: u }),
    ],
  });
}
function sn({ className: e = `` }) {
  let { sv: t } = M();
  return (0, f.jsxs)(`section`, {
    className: `card channels ${e}`,
    "data-reveal": !0,
    children: [
      (0, f.jsx)(j, {
        title: `Revenue by client`,
        sub: `Paid in the last 6 months · point at a slice`,
      }),
      (0, f.jsx)(xt, { items: t.clientMix, unit: `paid` }),
    ],
  });
}
function cn({ className: e = `` }) {
  let { sv: t } = M(),
    n = t.target,
    r = Math.round(n.share * 100);
  return (0, f.jsxs)(`section`, {
    className: `card target ${e}`,
    "data-reveal": !0,
    children: [
      (0, f.jsx)(j, {
        title: `Monthly target`,
        sub: `${P(n.value)} paid against the ${P(n.goal)} goal`,
      }),
      (0, f.jsx)(`div`, {
        className: `target-ring`,
        children: (0, f.jsxs)(St, {
          value: n.share,
          size: 156,
          children: [
            (0, f.jsx)(`b`, {
              children: (0, f.jsx)(ne, { value: r, suffix: `%`, delay: 150 }),
            }),
            (0, f.jsx)(`span`, { children: `of the goal` }),
          ],
        }),
      }),
      (0, f.jsxs)(`div`, {
        className: `mini-stats`,
        children: [
          (0, f.jsxs)(`div`, {
            children: [
              (0, f.jsx)(`b`, { children: ve(n.toGo) }),
              (0, f.jsx)(`small`, { children: `Still to go` }),
            ],
          }),
          (0, f.jsxs)(`div`, {
            children: [
              (0, f.jsx)(`b`, { children: n.daysLeft }),
              (0, f.jsx)(`small`, { children: `Days left` }),
            ],
          }),
          (0, f.jsxs)(`div`, {
            children: [
              (0, f.jsx)(`b`, { children: n.toGo ? P(n.perDay) : `Met` }),
              (0, f.jsx)(`small`, { children: `Per day` }),
            ],
          }),
        ],
      }),
    ],
  });
}
function ln({ className: e = `` }) {
  let { go: t, sv: n } = M(),
    [r, i] = C(100),
    a = Math.max(1, ...n.pipeline.map((e) => e.count));
  return (0, f.jsxs)(`section`, {
    className: `card pipeline ${e}`,
    "data-reveal": !0,
    children: [
      (0, f.jsx)(j, {
        title: `Project pipeline`,
        sub: `Projects and budget at each stage`,
        children: (0, f.jsx)(`button`, {
          type: `button`,
          className: `icon-btn`,
          "aria-label": `Open the project board`,
          onClick: () => t(`projects`),
          children: (0, f.jsx)(g, { name: `arrowRight`, size: 17, stroke: 2 }),
        }),
      }),
      (0, f.jsx)(`ul`, {
        className: `stages`,
        ref: r,
        children: n.pipeline.map((e, t) =>
          (0, f.jsxs)(
            `li`,
            {
              style: { "--i": t },
              children: [
                (0, f.jsx)(`i`, {
                  className: `dot`,
                  style: { background: e.color },
                }),
                (0, f.jsx)(`span`, {
                  className: `stage-name`,
                  children: e.label,
                }),
                (0, f.jsx)(`span`, {
                  className: `track`,
                  children: (0, f.jsx)(`span`, {
                    className: `fill`,
                    style: {
                      width: i ? `${(e.count / a) * 100}%` : 0,
                      background: e.color,
                    },
                  }),
                }),
                (0, f.jsx)(`b`, { children: e.count }),
                (0, f.jsx)(`small`, { children: ve(e.value) }),
              ],
            },
            e.id
          )
        ),
      }),
    ],
  });
}
var un = (e, t) =>
  e.online
    ? t % 3 == 1
      ? [`In a meeting`, `busy`]
      : [`Online`, `on`]
    : [`Away`, `away`];
function dn({ className: e = `` }) {
  let { members: t, addMember: n, go: r } = M(),
    i = t.filter((e) => e.online).length,
    a = [...t].reverse().slice(0, 4);
  return (0, f.jsxs)(`section`, {
    className: `card pulse ${e}`,
    "data-reveal": !0,
    children: [
      (0, f.jsx)(j, {
        title: `Team pulse`,
        sub: `${i} of ${t.length} online`,
        children: (0, f.jsx)(`button`, {
          type: `button`,
          className: `icon-btn`,
          "aria-label": `Add member`,
          onClick: (e) => {
            n(), Mt(e, { count: 24 });
          },
          children: (0, f.jsx)(g, { name: `plus`, size: 18, stroke: 2.2 }),
        }),
      }),
      (0, f.jsx)(`ul`, {
        className: `pulse-list`,
        children: a.map((e, n) => {
          let [r, i] = un(e, t.indexOf(e));
          return (0, f.jsxs)(
            `li`,
            {
              className: e.fresh ? `fresh` : ``,
              style: { "--i": n },
              children: [
                (0, f.jsx)(D, {
                  src: e.photo,
                  name: `${e.first} ${e.last}`,
                  size: 38,
                  online: e.online,
                }),
                (0, f.jsxs)(`span`, {
                  className: `pulse-who`,
                  children: [
                    (0, f.jsxs)(`strong`, { children: [e.first, ` `, e.last] }),
                    (0, f.jsx)(`small`, { children: e.role }),
                  ],
                }),
                (0, f.jsx)(`em`, { className: `status ${i}`, children: r }),
              ],
            },
            e.id
          );
        }),
      }),
      (0, f.jsxs)(`button`, {
        type: `button`,
        className: `pulse-all`,
        onClick: () => r(`team`),
        children: [
          `View all `,
          t.length,
          ` members `,
          (0, f.jsx)(g, { name: `arrowRight`, size: 15 }),
        ],
      }),
    ],
  });
}
var fn = `M 22 100 A 78 78 0 0 1 178 100`;
function pn({ className: e = `` }) {
  let { sv: t } = M(),
    [n, r] = (0, l.useState)(() => (t.focus[0].total > 0 ? 0 : 1)),
    [i, a] = C(150),
    o = t.focus[n],
    s = o.segs;
  return (0, f.jsxs)(`section`, {
    className: `card focus ${e}`,
    "data-reveal": !0,
    children: [
      (0, f.jsx)(j, {
        title: `Focus time`,
        sub: `${o.period} · the whole team`,
        children: (0, f.jsx)(`button`, {
          type: `button`,
          className: `icon-btn`,
          "aria-label": `Next period`,
          onClick: () => r((e) => (e + 1) % t.focus.length),
          children: (0, f.jsx)(g, { name: `arrowRight`, size: 17, stroke: 2 }),
        }),
      }),
      (0, f.jsxs)(`div`, {
        className: `gauge`,
        ref: i,
        children: [
          (0, f.jsxs)(`svg`, {
            viewBox: `0 0 200 108`,
            "aria-hidden": `true`,
            children: [
              (0, f.jsx)(`path`, {
                d: fn,
                className: `gauge-track`,
                pathLength: `100`,
              }),
              s.map((e) =>
                (0, f.jsx)(
                  `path`,
                  {
                    d: fn,
                    className: `gauge-seg`,
                    pathLength: `100`,
                    style: {
                      stroke: e.tone,
                      strokeDasharray:
                        a && e.share
                          ? `${Math.max(0.5, e.share - 1.4)} 100`
                          : `0 100`,
                      strokeDashoffset: -e.before,
                    },
                  },
                  e.id
                )
              ),
            ],
          }),
          (0, f.jsxs)(`div`, {
            className: `gauge-mid`,
            children: [
              (0, f.jsx)(`b`, {
                children: (0, f.jsx)(ne, {
                  value: o.total,
                  decimals: 1,
                  suffix: `h`,
                }),
              }),
              (0, f.jsx)(`span`, { children: `tracked` }),
            ],
          }),
        ],
      }),
      (0, f.jsx)(`ul`, {
        className: `gauge-legend`,
        children: s.map((e) =>
          (0, f.jsxs)(
            `li`,
            {
              children: [
                (0, f.jsx)(`i`, { style: { background: e.tone } }),
                (0, f.jsx)(`span`, { children: e.label }),
                (0, f.jsx)(`b`, { children: Xe(e.mins) }),
                (0, f.jsxs)(`small`, { children: [e.share, `%`] }),
              ],
            },
            e.id
          )
        ),
      }),
    ],
  });
}
var mn = [`S`, `M`, `T`, `W`, `T`, `F`, `S`];
function hn({ className: e = `` }) {
  let { sv: t } = M(),
    [n, r] = (0, l.useState)(`weekly`),
    [i, a] = C(200),
    o = t.taskStats[n],
    s = new Date(t.now - 5184e5).getDay(),
    c = Array.from({ length: 7 }, (e, t) => mn[(s + t) % 7]);
  return (0, f.jsxs)(`section`, {
    className: `card tasks ${e}`,
    "data-reveal": !0,
    children: [
      (0, f.jsx)(j, {
        title: `Tasks`,
        sub: `Completed each day`,
        children: (0, f.jsx)(re, {
          items: [
            { v: `weekly`, label: `Weekly` },
            { v: `monthly`, label: `Monthly` },
          ],
          value: n,
          onChange: r,
          label: `Range`,
        }),
      }),
      (0, f.jsxs)(`div`, {
        className: `tasks-big`,
        children: [
          (0, f.jsx)(`b`, { children: (0, f.jsx)(ne, { value: o.done }) }),
          (0, f.jsxs)(`span`, {
            children: [
              `of `,
              o.total,
              ` done `,
              n === `weekly` ? `this week` : `this month`,
            ],
          }),
          (0, f.jsx)(ie, { value: o.trend }),
        ],
      }),
      (0, f.jsx)(`div`, {
        className: `heat-days`,
        "aria-hidden": `true`,
        children: c.map((e, t) => (0, f.jsx)(`span`, { children: e }, t)),
      }),
      (0, f.jsx)(
        `div`,
        {
          className: `heat`,
          ref: i,
          "aria-label": `${o.done} of ${o.total} tasks done`,
          children: t.heat.map((e, t) =>
            (0, f.jsx)(
              `i`,
              { className: a ? `l${e}` : ``, style: { "--t": t } },
              t
            )
          ),
        },
        n
      ),
      (0, f.jsxs)(`div`, {
        className: `heat-foot`,
        children: [
          (0, f.jsxs)(`span`, {
            className: `tasks-chip`,
            children: [
              (0, f.jsx)(`b`, {
                children: (0, f.jsx)(ne, { value: o.complete }),
              }),
              ` `,
              `done`,
            ],
          }),
          (0, f.jsxs)(`span`, {
            className: `tasks-chip`,
            children: [
              (0, f.jsx)(`b`, {
                children: (0, f.jsx)(ne, { value: o.progress }),
              }),
              ` `,
              `still open`,
            ],
          }),
          (0, f.jsxs)(`span`, {
            className: `heat-legend`,
            "aria-hidden": `true`,
            children: [
              `Less `,
              (0, f.jsx)(`i`, { className: `l0` }),
              (0, f.jsx)(`i`, { className: `l1` }),
              (0, f.jsx)(`i`, { className: `l2` }),
              (0, f.jsx)(`i`, { className: `l3` }),
              (0, f.jsx)(`i`, { className: `l4` }),
              ` More`,
            ],
          }),
        ],
      }),
    ],
  });
}
var gn = (e, t) => {
  let n = t.find((t) => t.id === e.clientId);
  return n ? `${n.contact} · ${n.name} · ${e.place}` : e.place;
};
function _n({ className: e = `` }) {
  let { toast: t, studio: n, sv: r } = M(),
    [i, a] = (0, l.useState)([]),
    [o, s] = (0, l.useState)(!1),
    c = new Date(r.now).getHours() * 60 + new Date(r.now).getMinutes(),
    u = He(),
    d = n.data.events
      .filter((e) => e.date === u && !i.includes(e.id))
      .map((e) => {
        let [t, r] = e.time.split(`:`).map(Number);
        return { ...e, in: t * 60 + r - c, who: gn(e, n.data.clients) };
      })
      .filter((e) => e.in > -30)
      .sort((e, t) => e.in - t.in),
    p = d[0];
  return (0, f.jsxs)(`section`, {
    className: `card upnext ${e}`,
    "data-reveal": !0,
    children: [
      (0, f.jsxs)(`div`, {
        className: `un-head`,
        children: [
          (0, f.jsxs)(`span`, {
            className: `un-label`,
            children: [(0, f.jsx)(`i`, {}), ` Up next`],
          }),
          (0, f.jsxs)(`span`, {
            className: `un-count`,
            children: [d.length, ` left today`],
          }),
        ],
      }),
      p
        ? (0, f.jsxs)(
            `div`,
            {
              className: `un-ticket ${o ? `leaving` : ``}`,
              children: [
                (0, f.jsxs)(`span`, {
                  className: `un-time`,
                  children: [
                    (0, f.jsx)(`b`, { children: p.time }),
                    (0, f.jsx)(`small`, {
                      children:
                        p.in <= 0
                          ? `happening now`
                          : p.in < 60
                          ? `in ${p.in} min`
                          : `in ${Xe(p.in)}`,
                    }),
                  ],
                }),
                (0, f.jsxs)(`span`, {
                  className: `un-txt`,
                  children: [
                    (0, f.jsx)(`strong`, { children: p.title }),
                    (0, f.jsx)(`small`, { children: p.who }),
                  ],
                }),
                (0, f.jsxs)(`span`, {
                  className: `un-actions`,
                  children: [
                    (0, f.jsx)(`button`, {
                      type: `button`,
                      className: `btn coral sm`,
                      onClick: () =>
                        t(`Joining the call`, p.title, { icon: `headset` }),
                      children: `Join`,
                    }),
                    (0, f.jsx)(`button`, {
                      type: `button`,
                      className: `icon-btn`,
                      "aria-label": `Skip`,
                      onClick: () => {
                        p &&
                          !o &&
                          (s(!0),
                          window.setTimeout(() => {
                            a((e) => [...e, p.id]), s(!1);
                          }, 380));
                      },
                      children: (0, f.jsx)(g, {
                        name: `close`,
                        size: 15,
                        stroke: 2.2,
                      }),
                    }),
                  ],
                }),
              ],
            },
            p.id
          )
        : (0, f.jsxs)(`div`, {
            className: `un-ticket done`,
            children: [
              (0, f.jsxs)(`span`, {
                className: `un-txt`,
                children: [
                  (0, f.jsx)(`strong`, { children: `All caught up` }),
                  (0, f.jsx)(`small`, {
                    children: i.length
                      ? `${i.length} skipped`
                      : `No more meetings today`,
                  }),
                ],
              }),
              (0, f.jsx)(`button`, {
                type: `button`,
                className: `icon-btn`,
                "aria-label": `Bring meetings back`,
                disabled: !i.length,
                onClick: () => {
                  t(
                    `Meetings restored`,
                    `${i.length} skipped meeting${
                      i.length === 1 ? ` is` : `s are`
                    } back.`,
                    { icon: `refresh` }
                  ),
                    a([]);
                },
                children: (0, f.jsx)(g, {
                  name: `refresh`,
                  size: 15,
                  stroke: 2,
                }),
              }),
            ],
          }),
    ],
  });
}
var vn = [`Unlimited team`, `1 TB storage`, `4K video`, `Priority support`];
function yn({ className: e = `` }) {
  let { pro: t, upgrade: n } = M();
  return (0, f.jsxs)(`section`, {
    className: `card procard ${t ? `is-pro` : ``} ${e}`,
    "data-reveal": !0,
    children: [
      (0, f.jsxs)(`div`, {
        className: `pro-top`,
        children: [
          (0, f.jsxs)(`span`, {
            className: `pro-badge`,
            children: [
              (0, f.jsx)(g, { name: `bolt`, size: 14, stroke: 2.2 }),
              ` PRO`,
            ],
          }),
          (0, f.jsxs)(`span`, {
            className: `pro-price`,
            children: [(0, f.jsx)(`b`, { children: `$12` }), ` / seat / mo`],
          }),
        ],
      }),
      (0, f.jsx)(`h3`, {
        children: t ? `You’re on Pro` : `Unlock the full studio`,
      }),
      (0, f.jsx)(`ul`, {
        className: `pro-feats`,
        children: vn.map((e, t) =>
          (0, f.jsxs)(
            `li`,
            {
              style: { "--i": t },
              children: [
                (0, f.jsx)(g, { name: `check`, size: 13, stroke: 2.6 }),
                ` `,
                e,
              ],
            },
            e
          )
        ),
      }),
      (0, f.jsxs)(`button`, {
        type: `button`,
        className: `btn light`,
        disabled: t,
        onClick: (e) => {
          n(), Mt(e, { kind: `confetti`, count: 60 });
        },
        children: [
          (0, f.jsx)(g, {
            name: t ? `check` : `arrowUpRight`,
            size: 17,
            stroke: 2,
          }),
          ` `,
          t ? `Active` : `Upgrade to Pro`,
        ],
      }),
    ],
  });
}
var bn = (e) => `./thumbs/${e.thumb}.jpg`;
function xn({ v: e, i: t = 0 }) {
  let { toast: n } = M();
  return (0, f.jsxs)(`button`, {
    type: `button`,
    className: `video ${e.fresh ? `fresh` : ``}`,
    style: { "--i": t },
    onClick: () => n(`Now playing`, e.title, { icon: `play` }),
    children: [
      (0, f.jsxs)(`span`, {
        className: `video-art`,
        children: [
          (0, f.jsx)(`img`, {
            src: bn(e),
            alt: ``,
            loading: `lazy`,
            decoding: `async`,
          }),
          (0, f.jsx)(`span`, {
            className: `video-play`,
            children: (0, f.jsx)(g, { name: `play`, size: 18, stroke: 2 }),
          }),
          (0, f.jsxs)(`em`, {
            className: `video-len`,
            children: [e.mins, ` min`],
          }),
        ],
      }),
      (0, f.jsx)(`strong`, { children: e.title }),
      (0, f.jsxs)(`span`, {
        className: `video-meta`,
        children: [
          (0, f.jsxs)(`span`, {
            children: [
              (0, f.jsx)(g, { name: `calendar`, size: 14 }),
              ` `,
              e.date,
            ],
          }),
          (0, f.jsxs)(`span`, {
            children: [(0, f.jsx)(g, { name: `eye`, size: 14 }), ` `, e.views],
          }),
          (0, f.jsxs)(`span`, {
            children: [
              (0, f.jsx)(g, { name: `comment`, size: 14 }),
              ` `,
              e.comments,
            ],
          }),
        ],
      }),
    ],
  });
}
function Sn({ className: e = `` }) {
  let { videos: t, uploadVideo: n, go: r, toast: i } = M(),
    [a, ...o] = t,
    s = (e) => i(`Now playing`, e.title, { icon: `play` });
  return (0, f.jsxs)(`section`, {
    className: `card mediaf ${e}`,
    "data-reveal": !0,
    children: [
      (0, f.jsxs)(j, {
        title: `Latest media`,
        sub: `${t.length} videos in the library`,
        children: [
          (0, f.jsx)(`button`, {
            type: `button`,
            className: `icon-btn`,
            "aria-label": `Upload a video`,
            onClick: n,
            children: (0, f.jsx)(g, { name: `upload`, size: 17 }),
          }),
          (0, f.jsx)(`button`, {
            type: `button`,
            className: `icon-btn`,
            "aria-label": `Open the media library`,
            onClick: () => r(`media`),
            children: (0, f.jsx)(g, {
              name: `arrowRight`,
              size: 17,
              stroke: 2,
            }),
          }),
        ],
      }),
      (0, f.jsxs)(`div`, {
        className: `mf-grid`,
        children: [
          (0, f.jsxs)(
            `button`,
            {
              type: `button`,
              className: `mf-main ${a.fresh ? `fresh` : ``}`,
              onClick: () => s(a),
              children: [
                (0, f.jsx)(`img`, {
                  src: bn(a),
                  alt: ``,
                  loading: `lazy`,
                  decoding: `async`,
                }),
                (0, f.jsx)(`span`, {
                  className: `video-play`,
                  children: (0, f.jsx)(g, {
                    name: `play`,
                    size: 18,
                    stroke: 2,
                  }),
                }),
                (0, f.jsxs)(`span`, {
                  className: `mf-info`,
                  children: [
                    (0, f.jsxs)(`em`, {
                      children: [a.mins, ` min · `, a.date],
                    }),
                    (0, f.jsx)(`strong`, { children: a.title }),
                  ],
                }),
              ],
            },
            a.id
          ),
          (0, f.jsx)(`ul`, {
            className: `mf-list`,
            children: o
              .slice(0, 4)
              .map((e, t) =>
                (0, f.jsx)(
                  `li`,
                  {
                    style: { "--i": t },
                    children: (0, f.jsxs)(`button`, {
                      type: `button`,
                      onClick: () => s(e),
                      children: [
                        (0, f.jsxs)(`span`, {
                          className: `mf-thumb`,
                          children: [
                            (0, f.jsx)(`img`, {
                              src: bn(e),
                              alt: ``,
                              loading: `lazy`,
                              decoding: `async`,
                            }),
                            (0, f.jsxs)(`em`, { children: [e.mins, `m`] }),
                          ],
                        }),
                        (0, f.jsxs)(`span`, {
                          className: `mf-txt`,
                          children: [
                            (0, f.jsx)(`strong`, { children: e.title }),
                            (0, f.jsxs)(`small`, {
                              children: [
                                (0, f.jsx)(g, { name: `eye`, size: 13 }),
                                ` `,
                                e.views,
                                ` · `,
                                (0, f.jsx)(g, { name: `comment`, size: 13 }),
                                ` `,
                                e.comments,
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                  },
                  e.id
                )
              ),
          }),
        ],
      }),
    ],
  });
}
var Cn = {
    Invite: `calendar`,
    Comment: `chat`,
    Viewing: `eye`,
    Shared: `link`,
  },
  wn = [
    { v: `all`, label: `All` },
    { v: `comments`, label: `Mentions` },
    { v: `shared`, label: `Files` },
  ];
function Tn({ className: e = ``, limit: t = 5 }) {
  let { notes: n, setNotes: r, muted: i, setMuted: a } = M(),
    [o, s] = (0, l.useState)(`all`),
    c = (0, l.useRef)(null),
    u = n.filter((e) => o === `all` || e.tab === o),
    d = n.filter((e) => e.unread).length;
  ee(c, u.map((e) => e.id).join());
  let p = (e) =>
    r((t) => t.map((t) => (t.id === e ? { ...t, unread: !1 } : t)));
  return (0, f.jsxs)(`section`, {
    className: `card notes ${e}`,
    "data-reveal": !0,
    children: [
      (0, f.jsx)(j, {
        title: `Notifications`,
        sub: d ? `${d} unread` : `All caught up`,
        children: (0, f.jsx)(`button`, {
          type: `button`,
          className: `icon-btn ${i ? `` : `solid`}`,
          "aria-pressed": !i,
          "aria-label": i ? `Unmute notifications` : `Mute notifications`,
          onClick: () => a(!i),
          children: (0, f.jsx)(g, { name: i ? `bellOff` : `bell`, size: 17 }),
        }),
      }),
      (0, f.jsx)(re, {
        items: wn,
        value: o,
        onChange: s,
        label: `Filter notifications`,
        className: `note-filter`,
      }),
      (0, f.jsxs)(
        `div`,
        {
          className: `note-list`,
          ref: c,
          children: [
            u
              .slice(0, t)
              .map((e, t) =>
                (0, f.jsxs)(
                  `div`,
                  {
                    "data-flip": e.id,
                    className: `note ${e.unread ? `unread` : ``} ${
                      e.fresh ? `fresh` : ``
                    }`,
                    style: { "--i": t },
                    children: [
                      (0, f.jsxs)(`span`, {
                        className: `note-av`,
                        children: [
                          (0, f.jsx)(D, {
                            src: e.photo,
                            name: e.name,
                            size: 40,
                          }),
                          (0, f.jsx)(`i`, {
                            className: `note-kind-ic`,
                            children: (0, f.jsx)(g, {
                              name: Cn[e.kind] || `bell`,
                              size: 11,
                              stroke: 2.4,
                            }),
                          }),
                        ],
                      }),
                      (0, f.jsxs)(`p`, {
                        children: [
                          (0, f.jsx)(`strong`, { children: e.name }),
                          ` `,
                          e.text,
                          (0, f.jsxs)(`small`, {
                            children: [e.kind, ` · `, e.time],
                          }),
                        ],
                      }),
                      e.unread
                        ? (0, f.jsx)(`button`, {
                            type: `button`,
                            className: `note-read`,
                            "aria-label": `Mark as read`,
                            onClick: () => p(e.id),
                            children: (0, f.jsx)(g, {
                              name: `check`,
                              size: 14,
                              stroke: 2.4,
                            }),
                          })
                        : null,
                    ],
                  },
                  e.id
                )
              ),
            u.length === 0
              ? (0, f.jsx)(`p`, {
                  className: `note-empty`,
                  children: `Nothing here yet.`,
                })
              : null,
          ],
        },
        o
      ),
    ],
  });
}
function En({ className: e = `` }) {
  let { sv: t } = M(),
    n = (0, l.useRef)(null),
    [r, i] = C(150),
    a = Math.max(1, t.leaders[0]?.tasks30 ?? 1);
  return (
    ee(n, t.leaders.map((e) => e.id).join()),
    (0, f.jsxs)(`section`, {
      className: `card leaders ${e}`,
      "data-reveal": !0,
      children: [
        (0, f.jsx)(j, {
          title: `Top performers`,
          sub: `Tasks finished in the last 30 days`,
        }),
        (0, f.jsx)(`ol`, {
          className: `leader-list`,
          ref: (e) => {
            (r.current = e), (n.current = e);
          },
          children: t.leaders.map((e, t) =>
            (0, f.jsxs)(
              `li`,
              {
                "data-flip": e.id,
                style: { "--i": t },
                children: [
                  (0, f.jsx)(`span`, {
                    className: `rank r${t + 1}`,
                    children: t + 1,
                  }),
                  (0, f.jsx)(D, {
                    src: e.photo,
                    name: `${e.first} ${e.last}`,
                    size: 38,
                  }),
                  (0, f.jsxs)(`span`, {
                    className: `leader-who`,
                    children: [
                      (0, f.jsxs)(`strong`, {
                        children: [e.first, ` `, e.last],
                      }),
                      (0, f.jsxs)(`small`, {
                        children: [e.role, ` · `, e.hoursWeek, `h this week`],
                      }),
                    ],
                  }),
                  (0, f.jsx)(`span`, {
                    className: `track`,
                    children: (0, f.jsx)(`span`, {
                      className: `fill`,
                      style: { width: i ? `${(e.tasks30 / a) * 100}%` : 0 },
                    }),
                  }),
                  (0, f.jsx)(`b`, {
                    children: (0, f.jsx)(ne, {
                      value: e.tasks30,
                      delay: t * 80,
                    }),
                  }),
                ],
              },
              e.id
            )
          ),
        }),
      ],
    })
  );
}
function Dn({ className: e = ``, limit: t = 6, title: n = `Live activity` }) {
  let { feed: r, go: i, sv: a } = M(),
    o = (0, l.useRef)(null),
    s = r.slice(0, t);
  return (
    ee(o, s.map((e) => e.id).join()),
    (0, f.jsxs)(`section`, {
      className: `card feed ${e}`,
      "data-reveal": !0,
      children: [
        (0, f.jsxs)(j, {
          title: n,
          sub: `The latest across the workspace`,
          children: [
            (0, f.jsxs)(`span`, {
              className: `live-dot`,
              children: [(0, f.jsx)(`i`, {}), ` Live`],
            }),
            t < 20
              ? (0, f.jsx)(`button`, {
                  type: `button`,
                  className: `icon-btn`,
                  "aria-label": `Open activity`,
                  onClick: () => i(`activity`),
                  children: (0, f.jsx)(g, {
                    name: `arrowRight`,
                    size: 17,
                    stroke: 2,
                  }),
                })
              : null,
          ],
        }),
        (0, f.jsx)(`ul`, {
          className: `feed-list`,
          ref: o,
          children: s.map((e, t) =>
            (0, f.jsxs)(
              `li`,
              {
                "data-flip": e.id,
                className: e.fresh ? `fresh` : ``,
                style: { "--i": t },
                children: [
                  (0, f.jsx)(`span`, {
                    className: `feed-ic ${e.tone}`,
                    children: (0, f.jsx)(g, {
                      name: e.icon,
                      size: 16,
                      stroke: 1.9,
                    }),
                  }),
                  (0, f.jsxs)(`p`, {
                    children: [
                      (0, f.jsx)(`strong`, { children: e.who }),
                      ` `,
                      e.what,
                    ],
                  }),
                  (0, f.jsx)(`small`, {
                    children: e.at ? Je(e.at, a.now) : e.ago,
                  }),
                ],
              },
              e.id
            )
          ),
        }),
      ],
    })
  );
}
var On = (e) => Qe.find((t) => t.id === e);
function kn({ className: e = `` }) {
  let { sv: t, members: n, studio: r, go: i, openSheet: a, openModal: o } = M(),
    [s, c] = (0, l.useState)(`due`),
    [u, d] = C(120),
    p = (0, l.useMemo)(() => {
      let e = [...t.active];
      return (
        s === `due`
          ? e.sort((e, t) => (e.due < t.due ? -1 : 1))
          : e.sort((e, t) => dt(t) - dt(e)),
        e.slice(0, 6)
      );
    }, [t.active, s]);
  return (0, f.jsxs)(`section`, {
    className: `card inflight ${e}`,
    "data-reveal": !0,
    children: [
      (0, f.jsxs)(j, {
        title: `Projects in flight`,
        sub: `${t.active.length} live · ${t.sprint.pct}% of their tasks done · ${t.sprint.dueSoon} due this week`,
        children: [
          (0, f.jsx)(re, {
            items: [
              { v: `due`, label: `Due first` },
              { v: `progress`, label: `Furthest along` },
            ],
            value: s,
            onChange: c,
            label: `Sort`,
          }),
          (0, f.jsx)(`button`, {
            type: `button`,
            className: `icon-btn`,
            "aria-label": `New project`,
            onClick: () => o(`project`),
            children: (0, f.jsx)(g, { name: `plus`, size: 18, stroke: 2.2 }),
          }),
          (0, f.jsx)(`button`, {
            type: `button`,
            className: `icon-btn`,
            "aria-label": `Open the board`,
            onClick: () => i(`projects`),
            children: (0, f.jsx)(g, {
              name: `arrowRight`,
              size: 17,
              stroke: 2,
            }),
          }),
        ],
      }),
      (0, f.jsxs)(`ul`, {
        className: `flight`,
        ref: u,
        children: [
          p.map((e, i) => {
            let o = t.clientById[e.clientId],
              s = dt(e),
              c = Ue(e.due),
              l = e.team.map((e) => n.find((t) => t.id === e)).filter(Boolean);
            return (0, f.jsx)(
              `li`,
              {
                style: { "--i": i },
                children: (0, f.jsxs)(`button`, {
                  type: `button`,
                  onClick: () => a(`project`, e.id),
                  children: [
                    (0, f.jsx)(ce, { client: o, size: 38 }),
                    (0, f.jsxs)(`span`, {
                      className: `fl-name`,
                      children: [
                        (0, f.jsx)(`strong`, { children: e.name }),
                        (0, f.jsxs)(`small`, {
                          children: [
                            o?.name,
                            ` · `,
                            (0, f.jsx)(`em`, {
                              className: `stage-chip ${e.stage}`,
                              children: On(e.stage).label,
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, f.jsxs)(`span`, {
                      className: `fl-progress`,
                      children: [
                        (0, f.jsx)(`span`, {
                          className: `track`,
                          children: (0, f.jsx)(`span`, {
                            className: `fill`,
                            style: { width: d ? `${s * 100}%` : 0 },
                          }),
                        }),
                        (0, f.jsxs)(`small`, {
                          children: [
                            e.tasks.filter((e) => e.done).length,
                            `/`,
                            e.tasks.length,
                            ` tasks · `,
                            Math.round(s * 100),
                            `%`,
                          ],
                        }),
                      ],
                    }),
                    (0, f.jsx)(le, { people: l, size: 26, max: 3 }),
                    (0, f.jsx)(`em`, {
                      className: `due-chip ${
                        c < 0 ? `late` : c <= 3 ? `soon` : ``
                      }`,
                      children: qe(e.due),
                    }),
                    r.timer?.projectId === e.id
                      ? (0, f.jsx)(`i`, {
                          className: `fl-live`,
                          "aria-label": `Timer running`,
                        })
                      : null,
                  ],
                }),
              },
              e.id
            );
          }),
          p.length === 0
            ? (0, f.jsx)(`li`, {
                className: `note-empty`,
                children: `Nothing in flight. Start a project from the backlog.`,
              })
            : null,
        ],
      }),
    ],
  });
}
var An = (e) => {
  let t = Math.floor(e / 1e3),
    n = (e) => String(e).padStart(2, `0`);
  return `${n(Math.floor(t / 3600))}:${n(Math.floor((t % 3600) / 60))}:${n(
    t % 60
  )}`;
};
function jn({ className: e = `` }) {
  let { studio: t, sv: n, user: r, members: i } = M(),
    a = t.timer,
    [o, s] = (0, l.useState)(() => n.active[0]?.id ?? ``),
    [c, u] = (0, l.useState)(() => Date.now());
  (0, l.useEffect)(() => {
    if (!a) return;
    let e = window.setInterval(() => u(Date.now()), 1e3);
    return () => window.clearInterval(e);
  }, [a]);
  let d = a ? a.projectId : o,
    p = Fe(new Date(n.now)).getTime(),
    m = t.data.time
      .filter((e) => e.start >= p)
      .sort((e, t) => t.start - e.start)
      .slice(0, 4),
    h = n.focus[0].total,
    _ = (e) => (e === `me` ? r.first : i.find((t) => t.id === e)?.first ?? ``),
    v = (e) => (e === `me` ? r : i.find((t) => t.id === e));
  return (0, f.jsxs)(`section`, {
    className: `card tracker ${a ? `running` : ``} ${e}`,
    "data-reveal": !0,
    children: [
      (0, f.jsx)(j, {
        title: `Time tracker`,
        sub: `${h}h tracked by the team today`,
      }),
      (0, f.jsxs)(`div`, {
        className: `tr-clock`,
        "aria-live": `off`,
        children: [
          (0, f.jsx)(`i`, { className: `tr-dot`, "aria-hidden": `true` }),
          (0, f.jsx)(`b`, {
            children: a ? An(Math.max(0, c - a.start)) : `00:00:00`,
          }),
        ],
      }),
      (0, f.jsxs)(`label`, {
        className: `tr-pick`,
        children: [
          (0, f.jsx)(`span`, { className: `sr`, children: `Project` }),
          (0, f.jsx)(`select`, {
            value: d ?? ``,
            disabled: !!a,
            onChange: (e) => s(e.target.value),
            children: n.active.map((e) =>
              (0, f.jsx)(`option`, { value: e.id, children: e.name }, e.id)
            ),
          }),
          (0, f.jsx)(g, { name: `chevDown`, size: 15 }),
        ],
      }),
      (0, f.jsxs)(`button`, {
        type: `button`,
        className: `btn ${a ? `dark` : `coral`} tr-go`,
        disabled: !a && !d,
        onClick: (e) => {
          a ? (t.stopTimer(), Mt(e, { count: 18 })) : t.startTimer(d);
        },
        children: [
          (0, f.jsx)(g, { name: a ? `close` : `play`, size: 16, stroke: 2.2 }),
          ` `,
          a ? `Stop and log it` : `Start the timer`,
        ],
      }),
      (0, f.jsxs)(`ul`, {
        className: `tr-log`,
        children: [
          m.map((e, t) => {
            let r = n.projectById[e.projectId],
              i = v(e.who);
            return (0, f.jsxs)(
              `li`,
              {
                style: { "--i": t },
                children: [
                  (0, f.jsx)(D, {
                    src: i?.photo,
                    name: i ? `${i.first} ${i.last ?? ``}` : ``,
                    size: 26,
                  }),
                  (0, f.jsxs)(`span`, {
                    children: [
                      (0, f.jsx)(`strong`, {
                        children: r?.name ?? `Studio admin`,
                      }),
                      (0, f.jsxs)(`small`, {
                        children: [_(e.who), ` · `, Ye(e.start)],
                      }),
                    ],
                  }),
                  (0, f.jsx)(`b`, { children: Xe(e.mins) }),
                ],
              },
              e.id
            );
          }),
          m.length === 0
            ? (0, f.jsx)(`li`, {
                className: `tr-empty`,
                children: `Nothing logged yet today.`,
              })
            : null,
        ],
      }),
    ],
  });
}
function Mn({ className: e = `` }) {
  let { studio: t, sv: n, user: r, go: i, openSheet: a, openModal: o } = M(),
    s = (0, l.useRef)(null),
    c = (0, l.useMemo)(
      () =>
        t.data.invoices
          .filter((e) => !e.paidAt)
          .sort((e, t) => (e.due < t.due ? -1 : 1)),
      [t.data.invoices]
    ),
    u = c.slice(0, 4);
  ee(s, u.map((e) => e.id).join());
  let d = n.outstanding || 1;
  return (0, f.jsxs)(`section`, {
    className: `card due ${e}`,
    "data-reveal": !0,
    children: [
      (0, f.jsxs)(j, {
        title: `Waiting on payment`,
        sub: `${c.length} open invoices · ${n.overdue.length} overdue`,
        children: [
          (0, f.jsx)(`button`, {
            type: `button`,
            className: `icon-btn`,
            "aria-label": `New invoice`,
            onClick: () => o(`invoice`),
            children: (0, f.jsx)(g, { name: `plus`, size: 18, stroke: 2.2 }),
          }),
          (0, f.jsx)(`button`, {
            type: `button`,
            className: `icon-btn`,
            "aria-label": `Open invoices`,
            onClick: () => i(`invoices`),
            children: (0, f.jsx)(g, {
              name: `arrowRight`,
              size: 17,
              stroke: 2,
            }),
          }),
        ],
      }),
      (0, f.jsxs)(`div`, {
        className: `due-top`,
        children: [
          (0, f.jsx)(`b`, {
            children: (0, f.jsx)(ne, { value: n.outstanding, prefix: `$` }),
          }),
          (0, f.jsx)(`span`, { children: `outstanding` }),
        ],
      }),
      (0, f.jsx)(`div`, {
        className: `aging-bar`,
        role: `img`,
        "aria-label": n.aging.map((e) => `${e.label} ${P(e.value)}`).join(`, `),
        children: n.aging.map((e, t) =>
          e.value
            ? (0, f.jsx)(
                `i`,
                {
                  style: { "--w": e.value / d, background: e.tone, "--i": t },
                  title: `${e.label}: ${P(e.value)}`,
                },
                e.id
              )
            : null
        ),
      }),
      (0, f.jsx)(`ul`, {
        className: `aging-legend`,
        children: n.aging.map((e) =>
          (0, f.jsxs)(
            `li`,
            {
              children: [
                (0, f.jsx)(`i`, { style: { background: e.tone } }),
                ` `,
                e.label,
                ` `,
                (0, f.jsx)(`b`, { children: ve(e.value) }),
              ],
            },
            e.id
          )
        ),
      }),
      (0, f.jsxs)(`ul`, {
        className: `due-list`,
        ref: s,
        children: [
          u.map((e, i) => {
            let o = n.clientById[e.clientId],
              s = ut(e, n.todayStr);
            return (0, f.jsxs)(
              `li`,
              {
                "data-flip": e.id,
                className: e.fresh ? `fresh` : ``,
                style: { "--i": i },
                children: [
                  (0, f.jsxs)(`button`, {
                    type: `button`,
                    className: `due-open`,
                    onClick: () => a(`invoice`, e.id),
                    children: [
                      (0, f.jsx)(ce, { client: o, size: 34 }),
                      (0, f.jsxs)(`span`, {
                        children: [
                          (0, f.jsx)(`strong`, { children: o?.name }),
                          (0, f.jsxs)(`small`, {
                            children: [
                              e.number,
                              ` · `,
                              s === `overdue`
                                ? `${-Ue(e.due)} days late`
                                : `due ${qe(e.due).toLowerCase()}`,
                            ],
                          }),
                        ],
                      }),
                      (0, f.jsx)(`b`, { children: P(e.amount) }),
                    ],
                  }),
                  (0, f.jsx)(`button`, {
                    type: `button`,
                    className: `icon-btn sm`,
                    "aria-label": `Mark ${e.number} as paid`,
                    title: `Mark as paid`,
                    onClick: (n) => {
                      t.markPaid(e.id, r.first), Mt(n, { count: 26 });
                    },
                    children: (0, f.jsx)(g, {
                      name: `check`,
                      size: 15,
                      stroke: 2.6,
                    }),
                  }),
                ],
              },
              e.id
            );
          }),
          u.length === 0
            ? (0, f.jsx)(`li`, {
                className: `note-empty`,
                children: `Everything is paid. 🎉`,
              })
            : null,
        ],
      }),
    ],
  });
}
var Nn = [`var(--c1)`, `var(--c2)`, `var(--c4)`];
function Pn({ className: e = `` }) {
  let { sv: t } = M(),
    [n, r] = C(150);
  return (0, f.jsxs)(`section`, {
    className: `card growth ${e}`,
    "data-reveal": !0,
    children: [
      (0, f.jsx)(j, {
        title: `Studio health`,
        sub: `From your tasks, invoices and hours`,
      }),
      (0, f.jsx)(`div`, {
        className: `growth-rings`,
        ref: n,
        children: t.health.map((e, t) =>
          (0, f.jsxs)(
            `div`,
            {
              className: `g-ring`,
              style: { "--i": t },
              title: e.hint,
              children: [
                (0, f.jsxs)(`span`, {
                  className: `g-ring-art`,
                  children: [
                    (0, f.jsxs)(`svg`, {
                      viewBox: `0 0 64 64`,
                      "aria-hidden": `true`,
                      children: [
                        (0, f.jsx)(`circle`, {
                          className: `g-track`,
                          cx: `32`,
                          cy: `32`,
                          r: `26`,
                          pathLength: `100`,
                        }),
                        (0, f.jsx)(`circle`, {
                          className: `g-arc`,
                          cx: `32`,
                          cy: `32`,
                          r: `26`,
                          pathLength: `100`,
                          transform: `rotate(-90 32 32)`,
                          style: {
                            stroke: Nn[t],
                            strokeDasharray: `${r ? e.value : 0} 100`,
                          },
                        }),
                      ],
                    }),
                    (0, f.jsxs)(`b`, { children: [e.value, `%`] }),
                  ],
                }),
                (0, f.jsx)(`span`, { className: `g-label`, children: e.label }),
                (0, f.jsx)(ie, { value: e.delta, suffix: ` pts` }),
              ],
            },
            e.label
          )
        ),
      }),
    ],
  });
}
function Fn({ className: e = ``, months: t = 6 }) {
  let { sv: n, openSheet: r } = M(),
    [i, a] = C(120),
    o = new Date(n.now);
  o.setMonth(o.getMonth() - (t - 1), 1), o.setHours(0, 0, 0, 0);
  let s = n.clients
      .map((e) => ({
        c: e,
        v: e.invoices
          .filter((e) => e.paidAt && e.paidAt >= o.getTime())
          .reduce((e, t) => e + t.amount, 0),
      }))
      .filter((e) => e.v > 0)
      .sort((e, t) => t.v - e.v),
    c = Math.max(1, ...s.map((e) => e.v));
  return (0, f.jsxs)(`section`, {
    className: `card cbars ${e}`,
    "data-reveal": !0,
    children: [
      (0, f.jsx)(j, {
        title: `Billed by client`,
        sub: `Paid in the last ${t} months · ${P(
          s.reduce((e, t) => e + t.v, 0)
        )} in all`,
      }),
      (0, f.jsx)(`ul`, {
        className: `hbars`,
        ref: i,
        children: s.map(({ c: e, v: t }, n) =>
          (0, f.jsx)(
            `li`,
            {
              style: { "--i": n },
              children: (0, f.jsxs)(`button`, {
                type: `button`,
                onClick: () => r(`client`, e.id),
                children: [
                  (0, f.jsxs)(`span`, {
                    className: `hb-name`,
                    children: [(0, f.jsx)(ce, { client: e, size: 26 }), e.name],
                  }),
                  (0, f.jsx)(`span`, {
                    className: `hb-track`,
                    children: (0, f.jsx)(`span`, {
                      className: `hb-fill`,
                      style: {
                        width: a ? `${(t / c) * 100}%` : 0,
                        background: e.color,
                      },
                    }),
                  }),
                  (0, f.jsx)(`b`, { children: ve(t) }),
                ],
              }),
            },
            e.id
          )
        ),
      }),
    ],
  });
}
function In({ className: e = `` }) {
  let { sv: t } = M(),
    [n, r] = C(120),
    i = Math.max(1, ...t.aging.map((e) => e.value));
  return (0, f.jsxs)(`section`, {
    className: `card agingc ${e}`,
    "data-reveal": !0,
    children: [
      (0, f.jsx)(j, {
        title: `What is owed, by age`,
        sub: `${P(t.outstanding)} unpaid, grouped by how late it is`,
      }),
      (0, f.jsx)(`div`, {
        className: `age-cols`,
        ref: n,
        children: t.aging.map((e, t) =>
          (0, f.jsxs)(
            `div`,
            {
              className: `age-col`,
              style: { "--i": t },
              children: [
                (0, f.jsx)(`b`, { children: ve(e.value) }),
                (0, f.jsx)(`span`, {
                  className: `age-bar`,
                  children: (0, f.jsx)(`i`, {
                    style: {
                      height: r ? `${Math.max(4, (e.value / i) * 100)}%` : 0,
                      background: e.tone,
                    },
                  }),
                }),
                (0, f.jsx)(`small`, { children: e.label }),
              ],
            },
            e.id
          )
        ),
      }),
      (0, f.jsxs)(`div`, {
        className: `mini-stats`,
        children: [
          (0, f.jsxs)(`div`, {
            children: [
              (0, f.jsxs)(`b`, { children: [t.avgDaysToPay, ` days`] }),
              (0, f.jsx)(`small`, { children: `Average time to pay` }),
            ],
          }),
          (0, f.jsxs)(`div`, {
            children: [
              (0, f.jsxs)(`b`, { children: [t.collection, `%`] }),
              (0, f.jsx)(`small`, { children: `Paid on time` }),
            ],
          }),
          (0, f.jsxs)(`div`, {
            children: [
              (0, f.jsx)(`b`, { children: P(t.overdueTotal) }),
              (0, f.jsx)(`small`, { children: `Overdue` }),
            ],
          }),
        ],
      }),
    ],
  });
}
function Ln() {
  let { user: e, go: t, addMember: n, notes: r, sv: i } = M(),
    a = r.filter((e) => e.unread).length,
    o = new Date(i.now).toLocaleDateString(`en-US`, {
      weekday: `long`,
      month: `long`,
      day: `numeric`,
    }),
    s = i.overdue.length + i.sprint.dueToday + a;
  return (0, f.jsxs)(f.Fragment, {
    children: [
      (0, f.jsxs)(Zt, {
        title: `${T(new Date(i.now))}, ${e.first}`,
        sub: `${o} · ${s} thing${s === 1 ? `` : `s`} need${
          s === 1 ? `s` : ``
        } your attention`,
        children: [
          (0, f.jsxs)(`button`, {
            type: `button`,
            className: `btn glass`,
            onClick: () => t(`activity`),
            children: [
              (0, f.jsx)(g, { name: `clock`, size: 17 }),
              ` Activity log`,
            ],
          }),
          (0, f.jsxs)(`button`, {
            type: `button`,
            className: `btn dark`,
            onClick: (e) => {
              n(), Mt(e, { kind: `confetti`, count: 40 });
            },
            children: [
              (0, f.jsx)(g, { name: `plus`, size: 17, stroke: 2.2 }),
              ` Invite a member`,
            ],
          }),
        ],
      }),
      (0, f.jsxs)(`div`, {
        className: `bento`,
        children: [
          (0, f.jsx)(en, { className: `s8` }),
          (0, f.jsx)(tn, { className: `s4` }),
          (0, f.jsx)(`div`, {
            className: `kpis s12`,
            children: (0, f.jsx)(nn, {}),
          }),
          (0, f.jsx)(`div`, { className: `s12`, children: (0, f.jsx)(rn, {}) }),
          (0, f.jsx)(on, { className: `s8` }),
          (0, f.jsx)(sn, { className: `s4` }),
          (0, f.jsx)(kn, { className: `s8` }),
          (0, f.jsx)(jn, { className: `s4` }),
          (0, f.jsx)(dn, { className: `s4` }),
          (0, f.jsx)(pn, { className: `s4` }),
          (0, f.jsx)(Pn, { className: `s4` }),
          (0, f.jsx)(hn, { className: `s5` }),
          (0, f.jsxs)(`div`, {
            className: `stack s4`,
            children: [(0, f.jsx)(_n, {}), (0, f.jsx)(yn, {})],
          }),
          (0, f.jsx)(cn, { className: `s3` }),
          (0, f.jsx)(Mn, { className: `s7` }),
          (0, f.jsx)(Tn, { className: `s5`, limit: 4 }),
          (0, f.jsx)(Sn, { className: `s8` }),
          (0, f.jsx)(Dn, { className: `s4`, limit: 5 }),
          (0, f.jsx)(ln, { className: `s6` }),
          (0, f.jsx)(En, { className: `s6` }),
        ],
      }),
    ],
  });
}
function Rn() {
  let { toast: e, sv: t } = M();
  return (0, f.jsxs)(f.Fragment, {
    children: [
      (0, f.jsx)(Zt, {
        title: `Analytics`,
        sub: `Revenue, clients, delivery and time, worked out from your projects and invoices`,
        children: (0, f.jsxs)(`button`, {
          type: `button`,
          className: `btn dark`,
          onClick: () => {
            let n = [
                [`Month`, `Paid ($K)`, `Costs ($K)`, `Profit ($K)`],
                ...t.months.map((e) => [
                  e.m,
                  Math.round(e.total * 10) / 10,
                  e.cost,
                  e.profit,
                ]),
              ],
              r = `revenue-report-${t.todayStr}.csv`;
            ht(r, mt(n)),
              e(`Report ready`, `${r} was saved to Downloads.`, {
                icon: `download`,
              });
          },
          children: [
            (0, f.jsx)(g, { name: `download`, size: 17 }),
            ` Download report`,
          ],
        }),
      }),
      (0, f.jsxs)(`div`, {
        className: `bento`,
        children: [
          (0, f.jsx)(`div`, {
            className: `kpis s12`,
            children: (0, f.jsx)(nn, {}),
          }),
          (0, f.jsx)(on, { className: `s12`, height: 300 }),
          (0, f.jsx)(Fn, { className: `s8`, months: 12 }),
          (0, f.jsx)(sn, { className: `s4` }),
          (0, f.jsx)(ln, { className: `s4` }),
          (0, f.jsx)(cn, { className: `s4` }),
          (0, f.jsx)(Pn, { className: `s4` }),
          (0, f.jsx)(En, { className: `s5` }),
          (0, f.jsx)(hn, { className: `s4` }),
          (0, f.jsx)(pn, { className: `s3` }),
          (0, f.jsx)(In, { className: `s12` }),
        ],
      }),
    ],
  });
}
var zn = [
  { v: `all`, label: `All` },
  { v: `soon`, label: `Due soon` },
  { v: `late`, label: `Running late` },
];
function Bn({ p: e, lifted: t, landed: n, onPointerDown: r, onOpen: i }) {
  let { sv: a, members: o, studio: s } = M(),
    c = a.clientById[e.clientId],
    l = dt(e),
    u = Ue(e.due),
    d = e.team.map((e) => o.find((t) => t.id === e)).filter(Boolean),
    p = e.tasks.filter((e) => e.done).length;
  return (0, f.jsxs)(`button`, {
    type: `button`,
    className: `pcard ${t ? `lifted` : ``} ${n ? `landed` : ``} ${
      e.fresh ? `fresh` : ``
    }`,
    "data-project": e.id,
    onPointerDown: r,
    onClick: i,
    "aria-label": `${e.name}, ${c?.name}, ${Math.round(
      l * 100
    )}% done. Open details`,
    children: [
      (0, f.jsxs)(`span`, {
        className: `pc-top`,
        children: [
          (0, f.jsx)(`em`, {
            className: `tag-chip t-${e.tag.toLowerCase()}`,
            children: e.tag,
          }),
          s.timer?.projectId === e.id
            ? (0, f.jsx)(`i`, { className: `fl-live`, "aria-hidden": `true` })
            : null,
          (0, f.jsx)(`small`, { children: ve(e.budget) }),
        ],
      }),
      (0, f.jsx)(`strong`, { className: `pc-name`, children: e.name }),
      (0, f.jsxs)(`span`, {
        className: `pc-client`,
        children: [
          (0, f.jsx)(ce, { client: c, size: 20 }),
          c?.name ?? `No client`,
        ],
      }),
      (0, f.jsxs)(`span`, {
        className: `pc-progress`,
        children: [
          (0, f.jsx)(`span`, {
            className: `track`,
            children: (0, f.jsx)(`span`, {
              className: `fill`,
              style: { width: `${l * 100}%` },
            }),
          }),
          (0, f.jsxs)(`small`, { children: [p, `/`, e.tasks.length] }),
        ],
      }),
      (0, f.jsxs)(`span`, {
        className: `pc-foot`,
        children: [
          (0, f.jsx)(le, { people: d, size: 24, max: 3 }),
          (0, f.jsx)(`em`, {
            className: `due-chip ${
              e.stage === `shipped`
                ? `done`
                : u < 0
                ? `late`
                : u <= 3
                ? `soon`
                : ``
            }`,
            children: e.stage === `shipped` ? `Shipped` : qe(e.due),
          }),
        ],
      }),
    ],
  });
}
function Vn() {
  let { sv: e, studio: t, openSheet: n, openModal: r } = M(),
    [i, a] = (0, l.useState)(`all`),
    [o, s] = (0, l.useState)(null),
    [c, u] = (0, l.useState)(null),
    d = (0, l.useRef)(null),
    p = (0, l.useRef)(null),
    m = (0, l.useRef)(!1),
    h = (e) => {
      if (i === `all`) return !0;
      let t = Ue(e.due);
      return e.stage === `shipped` || e.stage === `backlog`
        ? i === `all`
        : i === `soon`
        ? t >= 0 && t <= 7
        : t < 0 || e.tasks.some((e) => !e.done && Ue(e.due) < 0);
    },
    _ = Re(new Date(e.now)).getTime(),
    v = e.byStage.shipped.filter((e) => e.shippedAt >= _).length,
    b = (0, l.useCallback)(
      (e) => (t) => {
        if (t.button !== 0 || t.pointerType === `touch`) return;
        let n = t.currentTarget.getBoundingClientRect();
        p.current = {
          p: e,
          x: t.clientX,
          y: t.clientY,
          dx: t.clientX - n.left,
          dy: t.clientY - n.top,
          w: n.width,
          started: !1,
        };
      },
      []
    );
  (0, l.useEffect)(() => {
    let e = (e) => {
        let t = p.current;
        if (!t) return;
        if (!t.started) {
          if (Math.hypot(e.clientX - t.x, e.clientY - t.y) < 6) return;
          (t.started = !0), s({ id: t.p.id, over: t.p.stage, w: t.w });
        }
        (t.lx = e.clientX), (t.ly = e.clientY);
        let n = d.current;
        n &&
          (n.style.transform = `translate(${e.clientX - t.dx}px, ${
            e.clientY - t.dy
          }px) rotate(${Math.max(
            -4,
            Math.min(4, (e.movementX || 0) * 0.4)
          )}deg)`);
        let r =
          document
            .elementFromPoint(e.clientX, e.clientY)
            ?.closest(`[data-stage]`)?.dataset.stage ?? null;
        s((e) => (e && e.over !== r ? { ...e, over: r } : e));
      },
      n = (e) => {
        let n = p.current;
        if (((p.current = null), !n?.started)) return;
        (m.current = !0), window.setTimeout(() => (m.current = !1), 0);
        let r = document
          .elementFromPoint(e.clientX, e.clientY)
          ?.closest(`[data-stage]`)?.dataset.stage;
        s(null),
          r &&
            r !== n.p.stage &&
            (t.moveProject(n.p.id, r),
            u(n.p.id),
            r === `shipped` && !y() && Mt(e, { kind: `confetti`, count: 60 }),
            window.setTimeout(() => u(null), 900));
      };
    return (
      window.addEventListener(`pointermove`, e),
      window.addEventListener(`pointerup`, n),
      window.addEventListener(`pointercancel`, n),
      () => {
        window.removeEventListener(`pointermove`, e),
          window.removeEventListener(`pointerup`, n),
          window.removeEventListener(`pointercancel`, n);
      }
    );
  }, [t]);
  let x = o ? t.data.projects.find((e) => e.id === o.id) : null;
  return (0, f.jsxs)(f.Fragment, {
    children: [
      (0, f.jsxs)(Zt, {
        title: `Projects`,
        sub: `${e.active.length} active · ${e.byStage.review.length} in review · ${v} shipped this month`,
        children: [
          (0, f.jsx)(re, { items: zn, value: i, onChange: a, label: `Show` }),
          (0, f.jsxs)(`button`, {
            type: `button`,
            className: `btn dark`,
            onClick: () => r(`project`),
            children: [
              (0, f.jsx)(g, { name: `plus`, size: 17, stroke: 2.2 }),
              ` New project`,
            ],
          }),
        ],
      }),
      (0, f.jsx)(`div`, {
        className: `board ${o ? `dragging` : ``}`,
        children: Qe.map((t, a) => {
          let s = e.byStage[t.id].filter(h),
            l = e.byStage[t.id].reduce((e, t) => e + t.budget, 0);
          return (0, f.jsxs)(
            `section`,
            {
              className: `card col ${o?.over === t.id ? `over` : ``}`,
              "data-stage": t.id,
              "data-reveal": !0,
              style: { "--i": a },
              children: [
                (0, f.jsxs)(`header`, {
                  className: `col-head`,
                  children: [
                    (0, f.jsx)(`i`, { style: { background: t.tone } }),
                    (0, f.jsx)(`strong`, { children: t.label }),
                    (0, f.jsx)(`span`, {
                      className: `count-dot`,
                      children: e.byStage[t.id].length,
                    }),
                    (0, f.jsx)(`small`, { children: P(l) }),
                  ],
                }),
                (0, f.jsxs)(`div`, {
                  className: `col-list`,
                  children: [
                    s.map((e) =>
                      (0, f.jsx)(
                        Bn,
                        {
                          p: e,
                          lifted: o?.id === e.id,
                          landed: c === e.id,
                          onPointerDown: b(e),
                          onOpen: () => {
                            m.current || n(`project`, e.id);
                          },
                        },
                        e.id
                      )
                    ),
                    s.length === 0
                      ? (0, f.jsx)(`p`, {
                          className: `col-empty`,
                          children: o
                            ? `Drop it here`
                            : i === `all`
                            ? `Nothing here`
                            : `None match this filter`,
                        })
                      : null,
                    t.id === `backlog`
                      ? (0, f.jsxs)(`button`, {
                          type: `button`,
                          className: `col-add`,
                          onClick: () => r(`project`),
                          children: [
                            (0, f.jsx)(g, {
                              name: `plus`,
                              size: 16,
                              stroke: 2.2,
                            }),
                            ` Add a project`,
                          ],
                        })
                      : null,
                  ],
                }),
              ],
            },
            t.id
          );
        }),
      }),
      (0, f.jsxs)(`p`, {
        className: `board-hint`,
        children: [
          (0, f.jsx)(g, { name: `sparkle`, size: 14 }),
          ` Drag a card to another column to move it. Shipped closes its open tasks. Click a card for its tasks, time and invoices.`,
        ],
      }),
      x
        ? (0, vt.createPortal)(
            (0, f.jsx)(`div`, {
              className: `pcard-ghost`,
              ref: (e) => {
                d.current = e;
                let t = p.current;
                e &&
                  t &&
                  (e.style.transform = `translate(${(t.lx ?? t.x) - t.dx}px, ${
                    (t.ly ?? t.y) - t.dy
                  }px)`);
              },
              style: { width: o.w },
              "aria-hidden": `true`,
              children: (0, f.jsx)(Bn, { p: x }),
            }),
            document.body
          )
        : null,
    ],
  });
}
var Hn = {
  active: [`Live work`, `on`],
  late: [`Overdue`, `late`],
  quiet: [`Quiet`, `away`],
};
function Un() {
  let { sv: e, openSheet: t, openModal: n } = M(),
    [r, i] = (0, l.useState)(`all`),
    [a, o] = (0, l.useState)(``),
    s = e.clients
      .filter((e) => r === `all` || (r === `active` ? e.live > 0 : e.owed > 0))
      .filter(
        (e) =>
          !a.trim() ||
          `${e.name} ${e.contact} ${e.industry} ${e.city}`
            .toLowerCase()
            .includes(a.trim().toLowerCase())
      )
      .sort((e, t) => t.lifetime - e.lifetime),
    c = e.clients.filter((e) => e.live > 0).length;
  return (0, f.jsxs)(f.Fragment, {
    children: [
      (0, f.jsxs)(Zt, {
        title: `Clients`,
        sub: `${e.clients.length} clients · ${c} with live work · ${P(
          e.outstanding
        )} outstanding`,
        children: [
          (0, f.jsx)(re, {
            items: [
              { v: `all`, label: `All` },
              { v: `active`, label: `Live work` },
              { v: `owes`, label: `Owes you` },
            ],
            value: r,
            onChange: i,
            label: `Show`,
          }),
          (0, f.jsxs)(`button`, {
            type: `button`,
            className: `btn dark`,
            onClick: () => n(`client`),
            children: [
              (0, f.jsx)(g, { name: `plus`, size: 17, stroke: 2.2 }),
              ` Add client`,
            ],
          }),
        ],
      }),
      (0, f.jsxs)(`div`, {
        className: `bento`,
        children: [
          (0, f.jsx)(Fn, { className: `s8`, months: 12 }),
          (0, f.jsxs)(`section`, {
            className: `card channels s4`,
            "data-reveal": !0,
            children: [
              (0, f.jsx)(`div`, {
                className: `head`,
                children: (0, f.jsxs)(`div`, {
                  children: [
                    (0, f.jsx)(`h3`, { children: `Share of revenue` }),
                    (0, f.jsx)(`p`, {
                      children: `Last 6 months · point at a slice`,
                    }),
                  ],
                }),
              }),
              (0, f.jsx)(xt, { items: e.clientMix, unit: `paid` }),
            ],
          }),
        ],
      }),
      (0, f.jsx)(`div`, {
        className: `client-tools`,
        "data-reveal": !0,
        children: (0, f.jsxs)(`label`, {
          className: `search-field`,
          children: [
            (0, f.jsx)(g, { name: `search`, size: 16 }),
            (0, f.jsx)(`input`, {
              value: a,
              onChange: (e) => o(e.target.value),
              placeholder: `Search clients, contacts, cities…`,
              "aria-label": `Search clients`,
            }),
          ],
        }),
      }),
      (0, f.jsxs)(
        `div`,
        {
          className: `clients`,
          children: [
            s.map((n, r) => {
              let [i, a] = Hn[n.health];
              return (0, f.jsxs)(
                `button`,
                {
                  type: `button`,
                  className: `card client tilt ${n.fresh ? `fresh` : ``}`,
                  "data-reveal": !0,
                  style: { "--i": r },
                  onClick: () => t(`client`, n.id),
                  children: [
                    (0, f.jsxs)(`span`, {
                      className: `cl-top`,
                      children: [
                        (0, f.jsx)(ce, { client: n, size: 48 }),
                        (0, f.jsx)(`em`, {
                          className: `status ${a}`,
                          children: i,
                        }),
                      ],
                    }),
                    (0, f.jsx)(`strong`, {
                      className: `cl-name`,
                      children: n.name,
                    }),
                    (0, f.jsxs)(`small`, {
                      className: `cl-meta`,
                      children: [n.industry, ` · `, n.city],
                    }),
                    (0, f.jsxs)(`span`, {
                      className: `cl-stats`,
                      children: [
                        (0, f.jsxs)(`span`, {
                          children: [
                            (0, f.jsx)(`b`, {
                              children: (0, f.jsx)(ne, {
                                value: n.lifetime,
                                prefix: `$`,
                                delay: r * 60,
                              }),
                            }),
                            (0, f.jsx)(`small`, { children: `Billed` }),
                          ],
                        }),
                        (0, f.jsxs)(`span`, {
                          children: [
                            (0, f.jsx)(`b`, {
                              className: n.late ? `late` : ``,
                              children: P(n.owed),
                            }),
                            (0, f.jsx)(`small`, { children: `Outstanding` }),
                          ],
                        }),
                        (0, f.jsxs)(`span`, {
                          children: [
                            (0, f.jsx)(`b`, { children: n.live }),
                            (0, f.jsx)(`small`, { children: `Live` }),
                          ],
                        }),
                      ],
                    }),
                    (0, f.jsxs)(`span`, {
                      className: `cl-foot`,
                      children: [
                        (0, f.jsxs)(`span`, {
                          children: [
                            (0, f.jsx)(g, { name: `user`, size: 14 }),
                            ` `,
                            n.contact,
                          ],
                        }),
                        (0, f.jsx)(`small`, {
                          children: n.lastPaid
                            ? `Last paid ${Je(n.lastPaid, e.now)}`
                            : `No payments yet`,
                        }),
                      ],
                    }),
                  ],
                },
                n.id
              );
            }),
            s.length === 0
              ? (0, f.jsx)(`p`, {
                  className: `empty`,
                  children: `No clients match.`,
                })
              : null,
          ],
        },
        r
      ),
    ],
  });
}
var Wn = 12;
function Gn() {
  let { sv: e, studio: t, user: n, toast: r, openSheet: i, openModal: a } = M(),
    [o, s] = (0, l.useState)(`open`),
    [c, u] = (0, l.useState)(``),
    [d, p] = (0, l.useState)(Wn),
    m = e.todayStr,
    h = (0, l.useMemo)(() => {
      let e = { all: 0, open: 0, overdue: 0, paid: 0 };
      return (
        t.data.invoices.forEach((t) => {
          let n = ut(t, m);
          e.all++,
            n === `paid` ? e.paid++ : e.open++,
            n === `overdue` && e.overdue++;
        }),
        e
      );
    }, [t.data.invoices, m]),
    _ = (0, l.useMemo)(() => {
      let n = c.trim().toLowerCase();
      return t.data.invoices
        .filter((t) => {
          let r = ut(t, m);
          if (
            (o === `open` && r === `paid`) ||
            (o === `overdue` && r !== `overdue`) ||
            (o === `paid` && r !== `paid`)
          )
            return !1;
          if (!n) return !0;
          let i = e.clientById[t.clientId],
            a = e.projectById[t.projectId];
          return `${t.number} ${i?.name} ${a?.name ?? ``} ${t.amount}`
            .toLowerCase()
            .includes(n);
        })
        .sort((e, t) =>
          o === `open` || o === `overdue`
            ? e.due < t.due
              ? -1
              : 1
            : t.issued < e.issued
            ? -1
            : +(t.issued > e.issued)
        );
    }, [t.data.invoices, o, c, m, e.clientById, e.projectById]),
    v = Re(new Date(e.now)).getTime(),
    y = t.data.invoices.filter((e) => e.paidAt && e.paidAt >= v),
    b = [
      {
        id: `paid`,
        icon: `dollar`,
        label: `Paid this month`,
        value: e.monthRevenue,
        prefix: `$`,
        sub: `${y.length} payments`,
      },
      {
        id: `open`,
        icon: `clock`,
        label: `Outstanding`,
        value: e.outstanding,
        prefix: `$`,
        sub: `${h.open} open invoices`,
      },
      {
        id: `late`,
        icon: `alert`,
        label: `Overdue`,
        value: e.overdueTotal,
        prefix: `$`,
        sub: `${h.overdue} invoices past due`,
      },
      {
        id: `days`,
        icon: `calendar`,
        label: `Average time to pay`,
        value: e.avgDaysToPay,
        suffix: `\xA0days`,
        sub: `${e.collection}% paid on time`,
      },
    ];
  return (0, f.jsxs)(f.Fragment, {
    children: [
      (0, f.jsxs)(Zt, {
        title: `Invoices`,
        sub: `${h.all} invoices · ${P(e.outstanding)} outstanding · ${
          h.overdue
        } overdue`,
        children: [
          (0, f.jsxs)(`button`, {
            type: `button`,
            className: `btn glass`,
            onClick: () => gt(t.data, r),
            children: [
              (0, f.jsx)(g, { name: `download`, size: 17 }),
              ` Export CSV`,
            ],
          }),
          (0, f.jsxs)(`button`, {
            type: `button`,
            className: `btn dark`,
            onClick: () => a(`invoice`),
            children: [
              (0, f.jsx)(g, { name: `plus`, size: 17, stroke: 2.2 }),
              ` New invoice`,
            ],
          }),
        ],
      }),
      (0, f.jsxs)(`div`, {
        className: `bento`,
        children: [
          (0, f.jsx)(`div`, {
            className: `inv-tiles s12`,
            children: b.map((e, t) =>
              (0, f.jsxs)(
                `section`,
                {
                  className: `card inv-tile ${e.id}`,
                  "data-reveal": !0,
                  style: { "--i": t },
                  children: [
                    (0, f.jsx)(`span`, {
                      className: `kpi-ic`,
                      children: (0, f.jsx)(g, {
                        name: e.icon,
                        size: 18,
                        stroke: 1.9,
                      }),
                    }),
                    (0, f.jsxs)(`span`, {
                      children: [
                        (0, f.jsx)(`b`, {
                          children: (0, f.jsx)(ne, {
                            value: e.value,
                            prefix: e.prefix,
                            suffix: e.suffix,
                            delay: t * 90,
                          }),
                        }),
                        (0, f.jsx)(`strong`, { children: e.label }),
                        (0, f.jsx)(`small`, { children: e.sub }),
                      ],
                    }),
                  ],
                },
                e.id
              )
            ),
          }),
          (0, f.jsx)(In, { className: `s7` }),
          (0, f.jsx)(cn, { className: `s5` }),
          (0, f.jsxs)(`section`, {
            className: `card inv-table s12`,
            "data-reveal": !0,
            children: [
              (0, f.jsxs)(`div`, {
                className: `inv-tools`,
                children: [
                  (0, f.jsx)(re, {
                    items: [
                      { v: `open`, label: `Open · ${h.open}` },
                      { v: `overdue`, label: `Overdue · ${h.overdue}` },
                      { v: `paid`, label: `Paid · ${h.paid}` },
                      { v: `all`, label: `All` },
                    ],
                    value: o,
                    onChange: (e) => {
                      s(e), p(Wn);
                    },
                    label: `Status`,
                  }),
                  (0, f.jsxs)(`label`, {
                    className: `search-field`,
                    children: [
                      (0, f.jsx)(g, { name: `search`, size: 16 }),
                      (0, f.jsx)(`input`, {
                        value: c,
                        onChange: (e) => u(e.target.value),
                        placeholder: `Number, client, project…`,
                        "aria-label": `Search invoices`,
                      }),
                    ],
                  }),
                ],
              }),
              (0, f.jsxs)(`div`, {
                className: `inv-scroll`,
                children: [
                  (0, f.jsxs)(`table`, {
                    children: [
                      (0, f.jsx)(`thead`, {
                        children: (0, f.jsxs)(`tr`, {
                          children: [
                            (0, f.jsx)(`th`, { children: `Invoice` }),
                            (0, f.jsx)(`th`, { children: `Client` }),
                            (0, f.jsx)(`th`, {
                              className: `hide-sm`,
                              children: `Issued`,
                            }),
                            (0, f.jsx)(`th`, { children: `Due` }),
                            (0, f.jsx)(`th`, {
                              className: `num`,
                              children: `Amount`,
                            }),
                            (0, f.jsx)(`th`, { children: `Status` }),
                            (0, f.jsx)(`th`, { "aria-label": `Actions` }),
                          ],
                        }),
                      }),
                      (0, f.jsx)(
                        `tbody`,
                        {
                          children: _.slice(0, d).map((r, a) => {
                            let o = e.clientById[r.clientId],
                              s = e.projectById[r.projectId],
                              c = ut(r, m);
                            return (0, f.jsxs)(
                              `tr`,
                              {
                                className: r.fresh ? `fresh` : ``,
                                style: { "--i": Math.min(a, 14) },
                                onClick: () => i(`invoice`, r.id),
                                children: [
                                  (0, f.jsxs)(`td`, {
                                    children: [
                                      (0, f.jsx)(`strong`, {
                                        children: r.number,
                                      }),
                                      (0, f.jsx)(`small`, {
                                        children: s?.name ?? `General`,
                                      }),
                                    ],
                                  }),
                                  (0, f.jsx)(`td`, {
                                    children: (0, f.jsxs)(`span`, {
                                      className: `td-client`,
                                      children: [
                                        (0, f.jsx)(ce, { client: o, size: 28 }),
                                        o?.name,
                                      ],
                                    }),
                                  }),
                                  (0, f.jsx)(`td`, {
                                    className: `hide-sm`,
                                    children: Ge(r.issued),
                                  }),
                                  (0, f.jsx)(`td`, {
                                    children: r.paidAt
                                      ? (0, f.jsxs)(`span`, {
                                          className: `muted`,
                                          children: [`Paid `, Ge(r.paidAt)],
                                        })
                                      : (0, f.jsx)(`span`, {
                                          className:
                                            c === `overdue` ? `late` : ``,
                                          title: Ke(r.due),
                                          children:
                                            c === `overdue`
                                              ? `${-Ue(r.due)} days late`
                                              : Ge(r.due),
                                        }),
                                  }),
                                  (0, f.jsx)(`td`, {
                                    className: `num`,
                                    children: (0, f.jsx)(`b`, {
                                      children: P(r.amount),
                                    }),
                                  }),
                                  (0, f.jsx)(`td`, {
                                    children: (0, f.jsx)(de, { status: c }),
                                  }),
                                  (0, f.jsx)(`td`, {
                                    className: `td-actions`,
                                    onClick: (e) => e.stopPropagation(),
                                    children: r.paidAt
                                      ? (0, f.jsx)(g, {
                                          name: `check`,
                                          size: 15,
                                          stroke: 2.4,
                                          className: `paid-tick`,
                                        })
                                      : (0, f.jsxs)(f.Fragment, {
                                          children: [
                                            (0, f.jsx)(`button`, {
                                              type: `button`,
                                              className: `icon-btn sm`,
                                              "aria-label": `Send a reminder for ${r.number}`,
                                              title: `Send a reminder`,
                                              onClick: () => t.remind(r.id),
                                              children: (0, f.jsx)(g, {
                                                name: `mail`,
                                                size: 15,
                                              }),
                                            }),
                                            (0, f.jsx)(`button`, {
                                              type: `button`,
                                              className: `icon-btn sm solid`,
                                              "aria-label": `Mark ${r.number} as paid`,
                                              title: `Mark as paid`,
                                              onClick: (e) => {
                                                t.markPaid(r.id, n.first),
                                                  Mt(e, { count: 26 });
                                              },
                                              children: (0, f.jsx)(g, {
                                                name: `check`,
                                                size: 15,
                                                stroke: 2.6,
                                              }),
                                            }),
                                          ],
                                        }),
                                  }),
                                ],
                              },
                              r.id
                            );
                          }),
                        },
                        o
                      ),
                    ],
                  }),
                  _.length === 0
                    ? (0, f.jsx)(`p`, {
                        className: `empty`,
                        children:
                          o === `overdue`
                            ? `Nothing is overdue. 🎉`
                            : `No invoices match.`,
                      })
                    : null,
                ],
              }),
              _.length > d
                ? (0, f.jsxs)(`button`, {
                    type: `button`,
                    className: `pulse-all`,
                    onClick: () => p((e) => e + Wn),
                    children: [
                      `Show `,
                      Math.min(Wn, _.length - d),
                      ` more of `,
                      _.length - d,
                      ` `,
                      (0, f.jsx)(g, { name: `chevDown`, size: 15 }),
                    ],
                  })
                : null,
            ],
          }),
        ],
      }),
    ],
  });
}
function Kn() {
  let { members: e, addMember: t, go: n, toast: r, sv: i } = M(),
    [a, o] = (0, l.useState)(`all`),
    s = e.filter((e) => e.online).length,
    c = e.filter((e) => a === `all` || (a === `online` ? e.online : !e.online));
  return (0, f.jsxs)(f.Fragment, {
    children: [
      (0, f.jsxs)(Zt, {
        title: `Your team`,
        sub: `${e.length} people · ${s} online right now`,
        children: [
          (0, f.jsx)(re, {
            items: [
              { v: `all`, label: `All` },
              { v: `online`, label: `Online` },
              { v: `away`, label: `Away` },
            ],
            value: a,
            onChange: o,
            label: `Show`,
          }),
          (0, f.jsxs)(`button`, {
            type: `button`,
            className: `btn dark`,
            onClick: (e) => {
              t(), Mt(e, { kind: `confetti`, count: 40 });
            },
            children: [
              (0, f.jsx)(g, { name: `plus`, size: 17, stroke: 2.2 }),
              ` Invite`,
            ],
          }),
        ],
      }),
      (0, f.jsxs)(
        `div`,
        {
          className: `people`,
          children: [
            c.map((e, t) =>
              (0, f.jsxs)(
                `article`,
                {
                  className: `card person tilt ${e.fresh ? `fresh` : ``}`,
                  "data-reveal": !0,
                  style: { "--i": t },
                  children: [
                    (0, f.jsx)(`div`, {
                      className: `person-cover`,
                      "aria-hidden": `true`,
                    }),
                    (0, f.jsx)(D, {
                      src: e.photo,
                      name: `${e.first} ${e.last}`,
                      size: 82,
                      online: e.online,
                      ring: !0,
                    }),
                    (0, f.jsxs)(`h3`, { children: [e.first, ` `, e.last] }),
                    (0, f.jsx)(`p`, { children: e.role }),
                    (0, f.jsxs)(`span`, {
                      className: `person-meta`,
                      children: [
                        (0, f.jsx)(g, { name: `mapPin`, size: 14 }),
                        ` `,
                        e.city,
                        (0, f.jsx)(`i`, {}),
                        e.online ? `Online` : `Away`,
                      ],
                    }),
                    (0, f.jsxs)(`dl`, {
                      className: `person-stats`,
                      children: [
                        (0, f.jsxs)(`div`, {
                          children: [
                            (0, f.jsx)(`dt`, { children: `Done · 30d` }),
                            (0, f.jsx)(`dd`, {
                              children: i.perMember[e.id]?.tasks30 ?? 0,
                            }),
                          ],
                        }),
                        (0, f.jsxs)(`div`, {
                          children: [
                            (0, f.jsx)(`dt`, { children: `This week` }),
                            (0, f.jsxs)(`dd`, {
                              children: [
                                i.perMember[e.id]?.hoursWeek ?? 0,
                                `h`,
                              ],
                            }),
                          ],
                        }),
                        (0, f.jsxs)(`div`, {
                          children: [
                            (0, f.jsx)(`dt`, { children: `Open tasks` }),
                            (0, f.jsx)(`dd`, {
                              children: i.perMember[e.id]?.open ?? 0,
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, f.jsxs)(`div`, {
                      className: `person-actions`,
                      children: [
                        (0, f.jsxs)(`button`, {
                          type: `button`,
                          className: `btn glass sm`,
                          onClick: () => n(`inbox`),
                          children: [
                            (0, f.jsx)(g, { name: `chat`, size: 16 }),
                            ` Message`,
                          ],
                        }),
                        (0, f.jsxs)(`button`, {
                          type: `button`,
                          className: `btn glass sm`,
                          onClick: () =>
                            r(`Calling…`, `Ringing ${e.first} ${e.last}`, {
                              icon: `headset`,
                            }),
                          children: [
                            (0, f.jsx)(g, { name: `headset`, size: 16 }),
                            ` Call`,
                          ],
                        }),
                      ],
                    }),
                  ],
                },
                e.id
              )
            ),
            c.length === 0
              ? (0, f.jsx)(`p`, {
                  className: `empty`,
                  children: `Nobody here right now.`,
                })
              : null,
          ],
        },
        a
      ),
    ],
  });
}
var qn = [`Mon`, `Tue`, `Wed`, `Thu`, `Fri`, `Sat`, `Sun`],
  Jn = (e) => {
    let t = Ue(e);
    return t === 0
      ? `Today`
      : t === 1
      ? `Tomorrow`
      : t > 1 && t < 7
      ? Ve(e).toLocaleDateString(`en-US`, { weekday: `long` })
      : Ge(e);
  };
function Yn() {
  let { studio: e, sv: t, openModal: n, openSheet: r } = M(),
    i = t.todayStr,
    [a, o] = (0, l.useState)(() => Re(new Date(t.now))),
    [s, c] = (0, l.useState)(i),
    u = (0, l.useRef)(null);
  w(u, `${L(a)}|${s}`);
  let d = e.data.events,
    p = (a.getDay() + 6) % 7,
    m = ze(a),
    h = L(a).slice(0, 7),
    _ = d.filter((e) => e.date.startsWith(h)),
    v = d
      .filter((e) => e.date === s)
      .sort((e, t) => e.time.localeCompare(t.time)),
    y = new Date(t.now).toTimeString().slice(0, 5),
    b = d
      .filter((e) => e.date > i || (e.date === i && e.time >= y))
      .sort((e, t) => (e.date + e.time).localeCompare(t.date + t.time))
      .slice(0, 6),
    x = (e) => {
      let t = Le(a, e);
      o(t), c(L(t).slice(0, 7) === i.slice(0, 7) ? i : L(t));
    },
    S = (e) => {
      o(Re(Ve(e))), c(e);
    },
    C = Ve(s);
  return (0, f.jsxs)(f.Fragment, {
    children: [
      (0, f.jsxs)(Zt, {
        title: `Schedule`,
        sub: `${Ne[a.getMonth()]} ${a.getFullYear()} · ${_.length} event${
          _.length === 1 ? `` : `s`
        }`,
        children: [
          (0, f.jsxs)(`button`, {
            type: `button`,
            className: `btn glass`,
            onClick: () => S(i),
            disabled: s === i,
            children: [(0, f.jsx)(g, { name: `calendar`, size: 17 }), ` Today`],
          }),
          (0, f.jsxs)(`button`, {
            type: `button`,
            className: `btn dark`,
            onClick: () => n(`event`, { date: s < i ? i : s }),
            children: [
              (0, f.jsx)(g, { name: `plus`, size: 17, stroke: 2.2 }),
              ` New event`,
            ],
          }),
        ],
      }),
      (0, f.jsxs)(`div`, {
        className: `bento`,
        children: [
          (0, f.jsxs)(`section`, {
            className: `card month s8`,
            "data-reveal": !0,
            children: [
              (0, f.jsx)(j, {
                title: Ne[a.getMonth()],
                sub: `${a.getFullYear()} · pick a day to see what’s on`,
                children: (0, f.jsxs)(`span`, {
                  className: `month-nav`,
                  children: [
                    (0, f.jsx)(`button`, {
                      type: `button`,
                      className: `icon-btn`,
                      "aria-label": `Previous month`,
                      onClick: () => x(-1),
                      children: (0, f.jsx)(g, {
                        name: `chevLeft`,
                        size: 17,
                        stroke: 2,
                      }),
                    }),
                    (0, f.jsx)(`button`, {
                      type: `button`,
                      className: `icon-btn`,
                      "aria-label": `Next month`,
                      onClick: () => x(1),
                      children: (0, f.jsx)(g, {
                        name: `chevRight`,
                        size: 17,
                        stroke: 2,
                      }),
                    }),
                  ],
                }),
              }),
              (0, f.jsx)(`div`, {
                className: `month-week`,
                children: qn.map((e) => (0, f.jsx)(`span`, { children: e }, e)),
              }),
              (0, f.jsxs)(
                `div`,
                {
                  className: `month-grid`,
                  ref: u,
                  children: [
                    (0, f.jsx)(`span`, {
                      className: `pill`,
                      "aria-hidden": `true`,
                    }),
                    Array.from({ length: p }, (e, t) =>
                      (0, f.jsx)(`span`, { className: `blank` }, `b${t}`)
                    ),
                    Array.from({ length: m }, (e, t) => {
                      let r = `${h}-${String(t + 1).padStart(2, `0`)}`,
                        a = _.filter((e) => e.date === r);
                      return (0, f.jsxs)(
                        `button`,
                        {
                          type: `button`,
                          className: `mday ${r === i ? `today` : ``} ${
                            r < i ? `past` : ``
                          }`,
                          "aria-pressed": r === s,
                          "aria-label": `${Ge(r)}, ${a.length} event${
                            a.length === 1 ? `` : `s`
                          }`,
                          onClick: () => c(r),
                          onDoubleClick: () =>
                            n(`event`, { date: r < i ? i : r }),
                          style: { "--d": t },
                          children: [
                            (0, f.jsx)(`b`, { children: t + 1 }),
                            (0, f.jsx)(`span`, {
                              className: `dots`,
                              children: a
                                .slice(0, 3)
                                .map((e) =>
                                  (0, f.jsx)(`i`, { className: e.tone }, e.id)
                                ),
                            }),
                          ],
                        },
                        r
                      );
                    }),
                  ],
                },
                h
              ),
            ],
          }),
          (0, f.jsxs)(`section`, {
            className: `card agenda-card s4`,
            "data-reveal": !0,
            children: [
              (0, f.jsx)(j, {
                title: `${Ne[C.getMonth()]} ${C.getDate()}`,
                sub: `${Jn(s)} · ${
                  v.length
                    ? `${v.length} event${v.length > 1 ? `s` : ``}`
                    : `nothing planned`
                }`,
              }),
              (0, f.jsxs)(
                `ol`,
                {
                  className: `timeline`,
                  children: [
                    v.map((e, n) => {
                      let a = t.clientById[e.clientId],
                        o = e.date < i || (e.date === i && e.time < y);
                      return (0, f.jsxs)(
                        `li`,
                        {
                          className: `${e.tone} ${e.fresh ? `fresh` : ``} ${
                            o ? `past` : ``
                          }`,
                          style: { "--i": n },
                          children: [
                            (0, f.jsx)(`span`, {
                              className: `tl-time`,
                              children: e.time,
                            }),
                            (0, f.jsx)(`span`, { className: `tl-dot` }),
                            (0, f.jsxs)(`span`, {
                              className: `tl-card`,
                              children: [
                                (0, f.jsx)(`strong`, { children: e.title }),
                                (0, f.jsxs)(`small`, {
                                  children: [
                                    (0, f.jsx)(g, { name: `mapPin`, size: 13 }),
                                    ` `,
                                    e.place,
                                  ],
                                }),
                                a
                                  ? (0, f.jsxs)(`button`, {
                                      type: `button`,
                                      className: `tl-client`,
                                      onClick: () => r(`client`, a.id),
                                      children: [
                                        (0, f.jsx)(ce, { client: a, size: 20 }),
                                        ` `,
                                        a.name,
                                      ],
                                    })
                                  : null,
                              ],
                            }),
                          ],
                        },
                        e.id
                      );
                    }),
                    v.length === 0
                      ? (0, f.jsxs)(`li`, {
                          className: `tl-empty`,
                          children: [
                            (0, f.jsx)(g, { name: `sparkle`, size: 22 }),
                            (0, f.jsx)(`span`, {
                              children:
                                s < i
                                  ? `Nothing happened this day.`
                                  : `A clear day. Add some focus time?`,
                            }),
                            s >= i
                              ? (0, f.jsxs)(`button`, {
                                  type: `button`,
                                  className: `btn glass sm`,
                                  onClick: () => n(`event`, { date: s }),
                                  children: [
                                    (0, f.jsx)(g, { name: `plus`, size: 15 }),
                                    ` Add`,
                                  ],
                                })
                              : null,
                          ],
                        })
                      : null,
                  ],
                },
                s
              ),
            ],
          }),
          (0, f.jsxs)(`section`, {
            className: `card coming s12`,
            "data-reveal": !0,
            children: [
              (0, f.jsx)(j, {
                title: `Coming up`,
                sub: `The next six things on the calendar`,
              }),
              (0, f.jsx)(`ul`, {
                className: `coming-list`,
                children: b.map((e, n) => {
                  let r = t.clientById[e.clientId];
                  return (0, f.jsx)(
                    `li`,
                    {
                      className: e.tone,
                      style: { "--i": n },
                      children: (0, f.jsxs)(`button`, {
                        type: `button`,
                        onClick: () => S(e.date),
                        children: [
                          (0, f.jsxs)(`span`, {
                            className: `cm-when`,
                            children: [
                              (0, f.jsx)(`b`, { children: Jn(e.date) }),
                              (0, f.jsx)(`small`, { children: e.time }),
                            ],
                          }),
                          (0, f.jsxs)(`span`, {
                            className: `cm-what`,
                            children: [
                              (0, f.jsx)(`strong`, { children: e.title }),
                              (0, f.jsx)(`small`, {
                                children: r
                                  ? `${r.name} · ${e.place}`
                                  : e.place,
                              }),
                            ],
                          }),
                        ],
                      }),
                    },
                    e.id
                  );
                }),
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function Xn() {
  let { videos: e, uploadVideo: t } = M(),
    [n, r] = (0, l.useState)(`recent`),
    i = n === `popular` ? [...e].sort((e, t) => t.views - e.views) : e;
  return (0, f.jsxs)(f.Fragment, {
    children: [
      (0, f.jsxs)(Zt, {
        title: `Media library`,
        sub: `${e.length} videos · ${e.reduce(
          (e, t) => e + t.mins,
          0
        )} minutes of footage`,
        children: [
          (0, f.jsx)(re, {
            items: [
              { v: `recent`, label: `Recent` },
              { v: `popular`, label: `Popular` },
            ],
            value: n,
            onChange: r,
            label: `Sort`,
          }),
          (0, f.jsxs)(`button`, {
            type: `button`,
            className: `btn dark`,
            onClick: t,
            children: [(0, f.jsx)(g, { name: `upload`, size: 17 }), ` Upload`],
          }),
        ],
      }),
      (0, f.jsx)(
        `section`,
        {
          className: `card media-grid`,
          "data-reveal": !0,
          children: i.map((e, t) => (0, f.jsx)(xn, { v: e, i: t }, e.id)),
        },
        n
      ),
    ],
  });
}
var Zn = (e, t) => `https://randomuser.me/api/portraits/${e}/${t}.jpg`,
  Qn = {
    first: `Code XR`,
    name: `Code XR`,
    role: `Owner`,
    email: `info@swatlap.com`,
    photo: Zn(`men`, 52),
  },
  $n = [
    {
      id: `sophia`,
      first: `Sophia`,
      last: `Brown`,
      role: `Product designer`,
      photo: Zn(`women`, 44),
      online: !0,
      city: `Lisbon`,
    },
    {
      id: `alex`,
      first: `Alex`,
      last: `Johnson`,
      role: `Engineering lead`,
      photo: Zn(`men`, 32),
      online: !0,
      city: `Berlin`,
    },
    {
      id: `daniel`,
      first: `Daniel`,
      last: `Turner`,
      role: `Frontend engineer`,
      photo: Zn(`men`, 46),
      city: `London`,
    },
    {
      id: `mia`,
      first: `Mia`,
      last: `Collins`,
      role: `Motion designer`,
      photo: Zn(`women`, 21),
      online: !0,
      city: `Toronto`,
    },
    {
      id: `noah`,
      first: `Noah`,
      last: `Parker`,
      role: `Data analyst`,
      photo: Zn(`men`, 75),
      city: `Austin`,
    },
    {
      id: `ava`,
      first: `Ava`,
      last: `Mitchell`,
      role: `Customer success`,
      photo: Zn(`women`, 68),
      online: !0,
      city: `Dubai`,
    },
  ],
  er = [
    {
      id: `liam`,
      first: `Liam`,
      last: `Carter`,
      role: `Backend engineer`,
      photo: Zn(`men`, 11),
      online: !0,
      city: `Oslo`,
    },
    {
      id: `emma`,
      first: `Emma`,
      last: `Wilson`,
      role: `Brand designer`,
      photo: Zn(`women`, 57),
      online: !0,
      city: `Sydney`,
    },
    {
      id: `ethan`,
      first: `Ethan`,
      last: `Reed`,
      role: `QA engineer`,
      photo: Zn(`men`, 22),
      city: `Dublin`,
    },
    {
      id: `olivia`,
      first: `Olivia`,
      last: `Hayes`,
      role: `Marketing lead`,
      photo: Zn(`women`, 79),
      city: `Madrid`,
    },
  ],
  tr = [
    {
      id: `v1`,
      title: `Designing glass interfaces that breathe`,
      mins: 4,
      date: `Nov 2`,
      views: 312,
      comments: 15,
      thumb: `p14`,
    },
    {
      id: `v2`,
      title: `Q4 roadmap walkthrough with the product team`,
      mins: 8,
      date: `Oct 30`,
      views: 205,
      comments: 12,
      thumb: `p20`,
    },
    {
      id: `v3`,
      title: `Motion principles for calm dashboards`,
      mins: 6,
      date: `Oct 24`,
      views: 488,
      comments: 21,
      thumb: `p21`,
    },
    {
      id: `v4`,
      title: `Onboarding: your first week at Code XR`,
      mins: 12,
      date: `Oct 12`,
      views: 141,
      comments: 9,
      thumb: `p03`,
    },
    {
      id: `v5`,
      title: `Building the live activity feed, end to end`,
      mins: 9,
      date: `Oct 3`,
      views: 96,
      comments: 4,
      thumb: `p09`,
    },
  ],
  nr = [
    {
      id: `n1`,
      photo: Zn(`women`, 26),
      name: `Jennifer Campbell`,
      text: `invited you to a call: ‘Personal Development Strategies’`,
      kind: `Invite`,
      tab: `shared`,
      time: `30 min ago`,
      unread: !0,
    },
    {
      id: `n2`,
      photo: Zn(`women`, 33),
      name: `Sarah Thompson`,
      text: `left a comment on your video ‘Motion principles for calm dashboards’`,
      kind: `Comment`,
      tab: `comments`,
      time: `1 hour ago`,
      unread: !0,
    },
    {
      id: `n3`,
      photo: Zn(`men`, 46),
      name: `Daniel Turner`,
      text: `watched your video ‘Designing glass interfaces that breathe’`,
      kind: `Viewing`,
      tab: `all`,
      time: `1 day ago`,
    },
    {
      id: `n4`,
      photo: Zn(`men`, 32),
      name: `Alex Johnson`,
      text: `shared a folder with you: ‘Q4 Brand Assets’`,
      kind: `Shared`,
      tab: `shared`,
      time: `2 days ago`,
    },
    {
      id: `n5`,
      photo: Zn(`women`, 57),
      name: `Emma Wilson`,
      text: `replied to your comment on ‘Q4 roadmap walkthrough’`,
      kind: `Comment`,
      tab: `comments`,
      time: `3 days ago`,
    },
  ],
  rr = [
    {
      icon: `chat`,
      tone: `blue`,
      who: `Emma Wilson`,
      what: `replied in #launch-room`,
    },
    {
      icon: `star`,
      tone: `amber`,
      who: `Ava Mitchell`,
      what: `got a 5★ review from Aurora Hotels`,
    },
    {
      icon: `upload`,
      tone: `blue`,
      who: `Sophia Brown`,
      what: `uploaded 14 new screens to the Lumen file`,
    },
    {
      icon: `chat`,
      tone: `blue`,
      who: `Daniel Turner`,
      what: `left feedback on the Kestrel booking flow`,
    },
    {
      icon: `alert`,
      tone: `red`,
      who: `Monitoring`,
      what: `API latency spiked to 410 ms, then recovered`,
    },
    {
      icon: `link`,
      tone: `amber`,
      who: `Mia Collins`,
      what: `shared the Northwind moodboard with the client`,
    },
  ],
  ir = [
    {
      id: `t1`,
      who: `Sophia Brown`,
      photo: Zn(`women`, 44),
      online: !0,
      unread: 2,
      msgs: [
        {
          me: !1,
          text: `Morning! The new glass cards are in the kit 🎉`,
          at: `09:12`,
        },
        {
          me: !0,
          text: `Saw them — the light sweep on hover is unreal.`,
          at: `09:14`,
        },
        {
          me: !1,
          text: `Wait till you see the dock in the sidebar. It feels like a Mac.`,
          at: `09:15`,
        },
        { me: !1, text: `Can you review before 3pm?`, at: `09:15` },
      ],
    },
    {
      id: `t2`,
      who: `Alex Johnson`,
      photo: Zn(`men`, 32),
      online: !0,
      unread: 0,
      msgs: [
        {
          me: !1,
          text: `Deploy is green. Uptime back to 99.96%.`,
          at: `Yesterday`,
        },
        { me: !0, text: `Legend. Ship it.`, at: `Yesterday` },
      ],
    },
    {
      id: `t3`,
      who: `Mia Collins`,
      photo: Zn(`women`, 21),
      online: !0,
      unread: 1,
      msgs: [
        {
          me: !1,
          text: `Uploaded the motion principles video — 6 min, worth it.`,
          at: `Mon`,
        },
      ],
    },
    {
      id: `t4`,
      who: `Noah Parker`,
      photo: Zn(`men`, 75),
      unread: 0,
      msgs: [
        { me: !0, text: `Can you send me the Q4 revenue numbers?`, at: `Sun` },
        { me: !1, text: `Done — it’s in Reports.`, at: `Sun` },
      ],
    },
  ],
  ar = [
    `Love it — on it now.`,
    `Perfect, thanks! 🙌`,
    `Give me 10 minutes and I’ll get back to you.`,
    `That looks amazing. Ship it.`,
    `Noted. Adding it to the board.`,
  ],
  or = () =>
    new Date().toLocaleTimeString(`en-US`, {
      hour: `2-digit`,
      minute: `2-digit`,
      hour12: !1,
    });
function sr() {
  let { threads: e, setThreads: t } = M(),
    [n, r] = (0, l.useState)(e[0].id),
    [i, a] = (0, l.useState)(``),
    [o, s] = (0, l.useState)(null),
    c = (0, l.useRef)(null),
    u = e.find((e) => e.id === n);
  return (
    (0, l.useEffect)(() => {
      t((e) =>
        e.map((e) => (e.id === n && e.unread ? { ...e, unread: 0 } : e))
      );
    }, [n, t]),
    (0, l.useEffect)(() => {
      let e = c.current;
      e && e.scrollTo({ top: e.scrollHeight, behavior: `smooth` });
    }, [u.msgs.length, o, n]),
    (0, f.jsxs)(f.Fragment, {
      children: [
        (0, f.jsx)(Zt, {
          title: `Inbox`,
          sub: `${e.length} conversations · ${
            e.filter((e) => e.online).length
          } people online`,
        }),
        (0, f.jsxs)(`section`, {
          className: `card inbox`,
          "data-reveal": !0,
          children: [
            (0, f.jsx)(`aside`, {
              className: `threads`,
              children: e.map((e, t) => {
                let i = e.msgs[e.msgs.length - 1];
                return (0, f.jsxs)(
                  `button`,
                  {
                    type: `button`,
                    className: `thread ${e.id === n ? `on` : ``}`,
                    style: { "--i": t },
                    onClick: () => r(e.id),
                    children: [
                      (0, f.jsx)(D, {
                        src: e.photo,
                        name: e.who,
                        size: 44,
                        online: e.online,
                      }),
                      (0, f.jsxs)(`span`, {
                        className: `thread-txt`,
                        children: [
                          (0, f.jsx)(`strong`, { children: e.who }),
                          (0, f.jsx)(`small`, {
                            children:
                              o === e.id
                                ? `typing…`
                                : `${i.me ? `You: ` : ``}${i.text}`,
                          }),
                        ],
                      }),
                      (0, f.jsxs)(`span`, {
                        className: `thread-side`,
                        children: [
                          (0, f.jsx)(`small`, { children: i.at }),
                          e.unread
                            ? (0, f.jsx)(`em`, { children: e.unread })
                            : null,
                        ],
                      }),
                    ],
                  },
                  e.id
                );
              }),
            }),
            (0, f.jsxs)(`div`, {
              className: `convo`,
              children: [
                (0, f.jsxs)(`header`, {
                  className: `convo-head`,
                  children: [
                    (0, f.jsx)(D, {
                      src: u.photo,
                      name: u.who,
                      size: 42,
                      online: u.online,
                    }),
                    (0, f.jsxs)(`div`, {
                      children: [
                        (0, f.jsx)(`strong`, { children: u.who }),
                        (0, f.jsx)(`small`, {
                          children:
                            o === u.id
                              ? `typing…`
                              : u.online
                              ? `Online`
                              : `Last seen recently`,
                        }),
                      ],
                    }),
                  ],
                }),
                (0, f.jsxs)(
                  `div`,
                  {
                    className: `bubbles`,
                    ref: c,
                    children: [
                      u.msgs.map((e, t) =>
                        (0, f.jsxs)(
                          `div`,
                          {
                            className: `bubble-row ${e.me ? `me` : ``} ${
                              e.fresh ? `fresh` : ``
                            }`,
                            style: { "--i": t },
                            children: [
                              (0, f.jsx)(`p`, {
                                className: `msg`,
                                children: e.text,
                              }),
                              (0, f.jsx)(`small`, { children: e.at }),
                            ],
                          },
                          t
                        )
                      ),
                      o === u.id
                        ? (0, f.jsx)(`div`, {
                            className: `bubble-row`,
                            children: (0, f.jsxs)(`p`, {
                              className: `msg typing`,
                              "aria-label": `typing`,
                              children: [
                                (0, f.jsx)(`i`, {}),
                                (0, f.jsx)(`i`, {}),
                                (0, f.jsx)(`i`, {}),
                              ],
                            }),
                          })
                        : null,
                    ],
                  },
                  n
                ),
                (0, f.jsxs)(`form`, {
                  className: `composer`,
                  onSubmit: (e) => {
                    e.preventDefault();
                    let r = i.trim();
                    if (!r) return;
                    let o = n;
                    t((e) =>
                      e.map((e) =>
                        e.id === o
                          ? {
                              ...e,
                              msgs: [
                                ...e.msgs,
                                { me: !0, text: r, at: or(), fresh: !0 },
                              ],
                            }
                          : e
                      )
                    ),
                      a(``),
                      window.setTimeout(() => s(o), 650),
                      window.setTimeout(() => {
                        s(null);
                        let e = ar[Math.floor(Math.random() * ar.length)];
                        t((t) =>
                          t.map((t) =>
                            t.id === o
                              ? {
                                  ...t,
                                  msgs: [
                                    ...t.msgs,
                                    { me: !1, text: e, at: or(), fresh: !0 },
                                  ],
                                }
                              : t
                          )
                        );
                      }, 2300);
                  },
                  children: [
                    (0, f.jsx)(`input`, {
                      value: i,
                      onChange: (e) => a(e.target.value),
                      placeholder: `Message ${u.who.split(` `)[0]}…`,
                      "aria-label": `Message`,
                    }),
                    (0, f.jsx)(`button`, {
                      type: `submit`,
                      className: `btn dark send`,
                      disabled: !i.trim(),
                      "aria-label": `Send`,
                      children: (0, f.jsx)(g, { name: `send`, size: 18 }),
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      ],
    })
  );
}
function cr() {
  return (0, f.jsxs)(f.Fragment, {
    children: [
      (0, f.jsx)(Zt, {
        title: `Activity`,
        sub: `Everything that happens in the workspace, as it happens`,
      }),
      (0, f.jsxs)(`div`, {
        className: `bento`,
        children: [
          (0, f.jsx)(Dn, {
            className: `s7 self-start`,
            limit: 40,
            title: `All activity`,
          }),
          (0, f.jsxs)(`div`, {
            className: `stack s5`,
            children: [
              (0, f.jsx)(_n, {}),
              (0, f.jsx)(Tn, {}),
              (0, f.jsx)(Mn, {}),
              (0, f.jsx)(ln, {}),
            ],
          }),
        ],
      }),
    ],
  });
}
var lr = [`burgundy`, `coral`, `teal`, `ocean`, `amber`, `violet`];
function ur({ on: e, onChange: t, label: n }) {
  return (0, f.jsx)(`button`, {
    type: `button`,
    role: `switch`,
    "aria-checked": e,
    "aria-label": n,
    className: `switch ${e ? `on` : ``}`,
    onClick: () => t(!e),
    children: (0, f.jsx)(`i`, {}),
  });
}
function dr() {
  let {
    accent: e,
    setAccent: t,
    reduceMotion: n,
    setReduceMotion: r,
    railOpen: i,
    toggleRail: a,
    glass: o,
    setGlass: s,
    user: c,
    setUser: l,
    replayIntro: u,
  } = M();
  return (0, f.jsxs)(f.Fragment, {
    children: [
      (0, f.jsx)(Zt, {
        title: `Settings`,
        sub: `Make the glass yours. Every change is live.`,
      }),
      (0, f.jsxs)(`div`, {
        className: `bento`,
        children: [
          (0, f.jsxs)(`section`, {
            className: `card s6 set`,
            "data-reveal": !0,
            children: [
              (0, f.jsx)(j, { title: `Appearance`, sub: `Colour and glass` }),
              (0, f.jsxs)(`div`, {
                className: `set-row`,
                children: [
                  (0, f.jsxs)(`div`, {
                    children: [
                      (0, f.jsx)(`strong`, { children: `Accent colour` }),
                      (0, f.jsx)(`small`, {
                        children: `Used for charts, highlights and the logo`,
                      }),
                    ],
                  }),
                  (0, f.jsx)(`div`, {
                    className: `swatches`,
                    role: `radiogroup`,
                    "aria-label": `Accent colour`,
                    children: lr.map((n) =>
                      (0, f.jsx)(
                        `button`,
                        {
                          type: `button`,
                          role: `radio`,
                          "aria-checked": e === n,
                          "aria-label": n,
                          className: `swatch-btn ${e === n ? `on` : ``}`,
                          onClick: () => t(n),
                          children: (0, f.jsx)(`i`, {
                            className: `swatch`,
                            "data-accent-swatch": n,
                          }),
                        },
                        n
                      )
                    ),
                  }),
                ],
              }),
              (0, f.jsxs)(`div`, {
                className: `set-row col`,
                children: [
                  (0, f.jsxs)(`div`, {
                    children: [
                      (0, f.jsx)(`strong`, { children: `Glass frost` }),
                      (0, f.jsxs)(`small`, {
                        children: [
                          `How much the room blurs behind the panels — `,
                          o,
                          `%`,
                        ],
                      }),
                    ],
                  }),
                  (0, f.jsx)(`input`, {
                    type: `range`,
                    min: `20`,
                    max: `160`,
                    value: o,
                    onChange: (e) => s(Number(e.target.value)),
                    className: `range`,
                    style: { "--v": `${((o - 20) / 140) * 100}%` },
                    "aria-label": `Glass frost`,
                  }),
                ],
              }),
            ],
          }),
          (0, f.jsxs)(`section`, {
            className: `card s6 set`,
            "data-reveal": !0,
            children: [
              (0, f.jsx)(j, { title: `Motion`, sub: `Animation and depth` }),
              (0, f.jsxs)(`div`, {
                className: `set-row`,
                children: [
                  (0, f.jsxs)(`div`, {
                    children: [
                      (0, f.jsx)(`strong`, { children: `Reduce motion` }),
                      (0, f.jsx)(`small`, {
                        children: `Turns the animations off. Your system setting is respected too.`,
                      }),
                    ],
                  }),
                  (0, f.jsx)(ur, {
                    on: n,
                    onChange: r,
                    label: `Reduce motion`,
                  }),
                ],
              }),
              (0, f.jsxs)(`div`, {
                className: `set-row`,
                children: [
                  (0, f.jsxs)(`div`, {
                    children: [
                      (0, f.jsx)(`strong`, { children: `Sidebar` }),
                      (0, f.jsx)(`small`, {
                        children: `Open with labels, or fold it into a dock. Shortcut: [`,
                      }),
                    ],
                  }),
                  (0, f.jsx)(re, {
                    items: [
                      { v: `open`, label: `Open` },
                      { v: `dock`, label: `Dock` },
                    ],
                    value: i ? `open` : `dock`,
                    onChange: (e) => (e === `open`) !== i && a(),
                    label: `Sidebar`,
                  }),
                ],
              }),
              (0, f.jsxs)(`div`, {
                className: `set-row`,
                children: [
                  (0, f.jsxs)(`div`, {
                    children: [
                      (0, f.jsx)(`strong`, { children: `Intro animation` }),
                      (0, f.jsx)(`small`, {
                        children: `Watch the board assemble itself again`,
                      }),
                    ],
                  }),
                  (0, f.jsxs)(`button`, {
                    type: `button`,
                    className: `btn glass`,
                    onClick: u,
                    children: [
                      (0, f.jsx)(g, { name: `refresh`, size: 16 }),
                      ` Replay`,
                    ],
                  }),
                ],
              }),
            ],
          }),
          (0, f.jsxs)(`section`, {
            className: `card s12 set profile`,
            "data-reveal": !0,
            children: [
              (0, f.jsx)(j, {
                title: `Profile`,
                sub: `How you appear across the workspace`,
              }),
              (0, f.jsxs)(`div`, {
                className: `profile-row`,
                children: [
                  (0, f.jsx)(D, {
                    src: c.photo,
                    name: c.name,
                    size: 72,
                    ring: !0,
                  }),
                  (0, f.jsxs)(`label`, {
                    className: `field`,
                    children: [
                      (0, f.jsx)(`span`, { children: `Display name` }),
                      (0, f.jsx)(`input`, {
                        value: c.first,
                        maxLength: 24,
                        onChange: (e) =>
                          l((t) => ({
                            ...t,
                            first: e.target.value || ` `,
                            name: e.target.value,
                          })),
                      }),
                    ],
                  }),
                  (0, f.jsxs)(`label`, {
                    className: `field`,
                    children: [
                      (0, f.jsx)(`span`, { children: `Email` }),
                      (0, f.jsx)(`input`, { value: c.email, readOnly: !0 }),
                    ],
                  }),
                  (0, f.jsxs)(`label`, {
                    className: `field`,
                    children: [
                      (0, f.jsx)(`span`, { children: `Role` }),
                      (0, f.jsx)(`input`, { value: c.role, readOnly: !0 }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
var fr = `.kpi, .video, .chip-action, .tilt`,
  pr = `.btn, .icon-btn`,
  mr = `.btn, .icon-btn, .chip-action, .day, .seg button, .tab`,
  hr = 6;
function gr() {
  (0, l.useEffect)(() => {
    let e = document.documentElement,
      t = (e) => {
        let t = e.target.closest?.(mr);
        if (!t || t.disabled || y()) return;
        let n = t.getBoundingClientRect(),
          r = Math.max(n.width, n.height) * 2.4,
          i = document.createElement(`span`);
        (i.className = `ripple`),
          (i.style.cssText = `width:${r}px;height:${r}px;left:${
            e.clientX - n.left - r / 2
          }px;top:${e.clientY - n.top - r / 2}px`),
          t.appendChild(i),
          (i.animate(
            [
              { transform: `scale(0)`, opacity: 0.3 },
              { transform: `scale(1)`, opacity: 0 },
            ],
            { duration: 620, easing: `cubic-bezier(.22,1,.36,1)` }
          ).onfinish = () => i.remove());
      };
    if (
      (document.addEventListener(`pointerdown`, t),
      !window.matchMedia(`(hover: hover) and (pointer: fine)`).matches)
    )
      return () => document.removeEventListener(`pointerdown`, t);
    let n = 0,
      r = 0,
      i = null,
      a = !1,
      o = null,
      s = new Map(),
      c = 0,
      l = () => {
        c = 0;
        for (let [e, t] of s)
          (t.x += (t.tx - t.x) * 0.15),
            (t.y += (t.ty - t.y) * 0.15),
            (t.z += (t.tz - t.z) * 0.15),
            Math.abs(t.x - t.tx) < 0.01 &&
            Math.abs(t.y - t.ty) < 0.01 &&
            Math.abs(t.z - t.tz) < 0.01 &&
            t.tx === 0 &&
            t.ty === 0 &&
            t.tz === 0
              ? (e.style.removeProperty(`transform`),
                e.style.removeProperty(`will-change`),
                s.delete(e))
              : (e.style.transform = `perspective(900px) rotateX(${t.x.toFixed(
                  2
                )}deg) rotateY(${t.y.toFixed(2)}deg) translateZ(${t.z.toFixed(
                  1
                )}px)`);
        s.size && !c && (c = requestAnimationFrame(l));
      },
      u = () => {
        o &&=
          (o.style.removeProperty(`--mg-x`),
          o.style.removeProperty(`--mg-y`),
          null);
      },
      d = () => {
        if (((a = !1), y())) return;
        let e = i?.closest?.(fr) ?? null;
        for (let [t, n] of s) t !== e && ((n.tx = 0), (n.ty = 0), (n.tz = 0));
        if (
          e &&
          (!e.hasAttribute(`data-reveal`) || e.classList.contains(`shown`))
        ) {
          let t = e.getBoundingClientRect(),
            i = s.get(e);
          i ||
            ((i = { x: 0, y: 0, z: 0, tx: 0, ty: 0, tz: 0 }),
            (e.style.willChange = `transform`)),
            (i.tx = ((r - t.top) / t.height - 0.5) * -2 * hr),
            (i.ty = ((n - t.left) / t.width - 0.5) * 2 * hr),
            (i.tz = 10),
            s.set(e, i);
        }
        s.size && !c && (c = requestAnimationFrame(l));
        let t = i?.closest?.(pr) ?? null;
        if ((t !== o && u(), t && !t.disabled)) {
          let e = t.getBoundingClientRect(),
            i =
              e.left +
              e.width / 2 -
              (parseFloat(t.style.getPropertyValue(`--mg-x`)) || 0),
            a =
              e.top +
              e.height / 2 -
              (parseFloat(t.style.getPropertyValue(`--mg-y`)) || 0);
          t.style.setProperty(`--mg-x`, `${((n - i) * 0.2).toFixed(1)}px`),
            t.style.setProperty(`--mg-y`, `${((r - a) * 0.26).toFixed(1)}px`),
            (o = t);
        }
      },
      f = () => {
        a || ((a = !0), requestAnimationFrame(d));
      },
      p = (e) => {
        e.pointerType === `mouse` &&
          ((n = e.clientX), (r = e.clientY), (i = e.target), f());
      },
      m = () => {
        (i = null), f();
      };
    return (
      window.addEventListener(`pointermove`, p, { passive: !0 }),
      e.addEventListener(`pointerleave`, m),
      () => {
        document.removeEventListener(`pointerdown`, t),
          window.removeEventListener(`pointermove`, p),
          e.removeEventListener(`pointerleave`, m),
          cancelAnimationFrame(c);
      }
    );
  }, []);
}
var _r = {
  dashboard: Ln,
  analytics: Rn,
  projects: Vn,
  clients: Un,
  invoices: Gn,
  team: Kn,
  schedule: Yn,
  media: Xn,
  inbox: sr,
  activity: cr,
  settings: dr,
};
function vr(e, t, n) {
  let r = (e) => {
      let n = t.find((t) => t.id === e);
      return n ? `${n.first} ${n.last}` : `A teammate`;
    },
    i = e.projects
      .flatMap((e) =>
        e.tasks.filter((e) => e.done && e.doneAt).map((t) => ({ p: e, t }))
      )
      .sort((e, t) => t.t.doneAt - e.t.doneAt)
      .slice(0, 4)
      .map(({ p: e, t }) => ({
        icon: `check`,
        tone: `green`,
        who: r(t.who),
        what: `completed “${t.title}” · ${e.name}`,
        at: t.doneAt,
      })),
    a = (t) => e.clients.find((e) => e.id === t)?.name ?? `A client`,
    o = e.invoices
      .filter((e) => e.paidAt)
      .sort((e, t) => t.paidAt - e.paidAt)
      .slice(0, 2)
      .map((e) => ({
        icon: `dollar`,
        tone: `accent`,
        who: a(e.clientId),
        what: `paid ${e.number} · $${e.amount.toLocaleString(`en-US`)}`,
        at: e.paidAt,
      })),
    s = [
      {
        icon: `alert`,
        tone: `red`,
        who: `Security`,
        what: `3 failed sign-in attempts were blocked`,
        at: n - 108e4,
      },
      {
        icon: `server`,
        tone: `green`,
        who: `System`,
        what: `backup completed · 112 GB`,
        at: n - 384e4,
      },
    ];
  return [...i, ...o, ...s]
    .sort((e, t) => t.at - e.at)
    .map((e, t) => ({ ...e, id: `f${t}` }));
}
var yr = () => {
    let e = window.location.hash.replace(`#/`, ``).replace(`#`, ``);
    return e in _r ? e : `dashboard`;
  },
  br = (0, l.memo)(function ({ view: e, leaving: t }) {
    let n = (0, l.useRef)(null);
    S(n);
    let r = _r[e];
    return (0,
    f.jsx)(`main`, { className: `main ${t ? `leaving` : ``}`, "data-view": e, ref: n, children: (0, f.jsx)(r, {}) });
  }),
  xr = (e) =>
    e &&
    (e.tagName === `INPUT` || e.tagName === `TEXTAREA` || e.isContentEditable),
  Sr = (e) => e[Math.floor(Math.random() * e.length)];
function Cr() {
  let [e, t] = (0, l.useState)(() => _e(`d63-accent`, `burgundy`)),
    [n, r] = (0, l.useState)(() => _e(`d63-motion`, `full`) === `reduced`),
    [i, a] = (0, l.useState)(() => Number(_e(`d63-glass`, `100`))),
    [o, s] = (0, l.useState)(() => _e(`d63-rail`, `open`) === `open`),
    c = (0, l.useCallback)(() => s((e) => !e), []);
  (0, l.useEffect)(() => {
    N(`d63-rail`, o ? `open` : `collapsed`);
  }, [o]),
    (0, l.useLayoutEffect)(() => {
      let t = document.documentElement;
      (t.dataset.accent = e), N(`d63-accent`, e);
    }, [e]),
    (0, l.useLayoutEffect)(() => {
      (document.documentElement.dataset.motion = n ? `reduced` : `full`),
        N(`d63-motion`, n ? `reduced` : `full`);
    }, [n]),
    (0, l.useLayoutEffect)(() => {
      let e = document.getElementById(`d63-frost`);
      e ||
        ((e = document.createElement(`style`)),
        (e.id = `d63-frost`),
        document.head.appendChild(e));
      let t = (e) => {
        let t = `blur(${Math.round((e * i) / 100)}px) saturate(1.5)`;
        return `-webkit-backdrop-filter:${t};backdrop-filter:${t}`;
      };
      (e.textContent = `.g-rail-pill::before{${t(30)}}.g-panel::before{${t(
        44
      )}}`),
        N(`d63-glass`, String(i));
    }, [i]);
  let [u, d] = (0, l.useState)(0),
    [p, h] = (0, l.useState)(() => !y());
  (0, l.useLayoutEffect)(() => {
    document.documentElement.dataset.booting = p ? `1` : `0`;
  }, [p]),
    (0, l.useEffect)(() => {
      if (!p) return;
      let e = window.setTimeout(() => h(!1), v);
      return () => window.clearTimeout(e);
    }, [p, u]);
  let [g, b] = (0, l.useState)(yr),
    [x, S] = (0, l.useState)(!1),
    C = (0, l.useRef)(g),
    ee = (0, l.useCallback)((e) => {
      if (e === C.current) return;
      (C.current = e), h(!1);
      let t = () => {
        b(e), S(!1), window.scrollTo({ top: 0 });
      };
      if (y()) return t();
      S(!0), window.setTimeout(t, 230);
    }, []);
  (0, l.useEffect)(() => {
    let e = () => ee(yr());
    return (
      window.addEventListener(`popstate`, e),
      () => window.removeEventListener(`popstate`, e)
    );
  }, [ee]);
  let w = (0, l.useCallback)(
      (e) => {
        ee(e);
        if (window.location.hash !== `#/${e}`) {
            try {
              window.history.pushState(null, ``, `#/${e}`);
            } catch {
              window.location.hash = `#/${e}`;
            }
          }
      },
      [ee]
    ),
    T = (0, l.useCallback)(() => {
      y() || (window.scrollTo(0, 0), h(!0), d((e) => e + 1));
    }, []),
    [E] = (0, l.useState)(() => at(new Date(), $n)),
    [D, O] = (0, l.useState)(Qn),
    [k, ne] = (0, l.useState)($n),
    [re, ie] = (0, l.useState)(nr),
    [A, j] = (0, l.useState)(!1),
    [oe, se] = (0, l.useState)(() => vr(E, $n, Date.now())),
    [ce, le] = (0, l.useState)(tr),
    [ue, de] = (0, l.useState)(ir),
    [fe, M] = (0, l.useState)(!1),
    he = (0, l.useCallback)((e) => {
      se((t) =>
        [
          { ...e, id: ge(), at: Date.now(), fresh: !0 },
          ...t.map((e) => (e.fresh ? { ...e, fresh: !1 } : e)),
        ].slice(0, 40)
      );
    }, []),
    P = (0, l.useRef)(A);
  (0, l.useEffect)(() => {
    P.current = A;
  }, [A]);
  let ve = (0, l.useCallback)((e) => {
      P.current ||
        ie((t) =>
          [
            { id: ge(), time: `Just now`, unread: !0, fresh: !0, ...e },
            ...t.map((e) => ({ ...e, fresh: !1 })),
          ].slice(0, 12)
        );
    }, []),
    [ye, be] = (0, l.useState)(null),
    xe = (0, l.useCallback)((e, t) => be({ kind: e, id: t }), []),
    Se = (0, l.useCallback)(() => be(null), []),
    [F, Ce] = (0, l.useState)(null),
    we = (0, l.useCallback)((e, t = {}) => Ce({ kind: e, preset: t }), []),
    Te = (0, l.useCallback)(() => Ce(null), []),
    [Ee, De] = (0, l.useState)([]),
    Oe = (0, l.useCallback)((e) => {
      De((t) => t.map((t) => (t.id === e ? { ...t, leaving: !0 } : t))),
        window.setTimeout(() => De((t) => t.filter((t) => t.id !== e)), 320);
    }, []),
    ke = (0, l.useCallback)(
      (e, t, n = {}) => {
        let r = ge();
        De((i) => [...i.slice(-2), { id: r, title: e, body: t, ...n }]),
          window.setTimeout(() => Oe(r), n.ms ?? 3400);
      },
      [Oe]
    ),
    I = (0, l.useCallback)(
      (e) => {
        t(e),
          ke(`Accent changed`, `Everything is ${e} now.`, {
            icon: `palette`,
            ms: 2200,
          });
      },
      [ke]
    ),
    Me = (0, l.useCallback)(() => {
      let e = er.find((e) => !k.some((t) => t.id === e.id));
      e
        ? (ne((t) => [...t, { ...e, fresh: !0 }]),
          he({
            icon: `users`,
            tone: `accent`,
            who: `${e.first} ${e.last}`,
            what: `joined the workspace`,
          }),
          ke(`Member added`, `${e.first} ${e.last} joined as ${e.role}.`, {
            icon: `users`,
          }))
        : ke(
            `Everyone’s here`,
            `All your teammates are already on the board.`,
            { icon: `users` }
          );
    }, [k, he, ke]),
    Ne = (0, l.useCallback)(() => {
      let e = [
          `Glass UI kit — behind the scenes`,
          `Sprint demo: live activity feed`,
          `How we built the odometer numbers`,
          `Weekly retro highlights`,
        ],
        t = [`p01`, `p04`, `p16`, `p06`];
      le((n) => [
        {
          id: ge(),
          title: Sr(e),
          mins: 2 + Math.floor(Math.random() * 9),
          date: `Today`,
          views: 0,
          comments: 0,
          thumb: Sr(t),
          fresh: !0,
        },
        ...n,
      ]),
        ke(`Upload complete`, `Your video is live in the library.`, {
          icon: `upload`,
        });
    }, [ke]),
    Pe = (0, l.useCallback)(() => {
      M(!0),
        ke(
          `Welcome to Pro ✨`,
          `Unlimited team, 1 TB storage and 4K videos are unlocked.`,
          { icon: `sparkle`, ms: 4200 }
        );
    }, [ke]),
    [Fe, Ie] = (0, l.useState)(!1),
    Le = (0, l.useCallback)(() => Ie(!0), []),
    Re = (0, l.useCallback)(() => {
      Ie(!1), T(), w(`dashboard`);
    }, [w, T]),
    ze = pt({
      first: E,
      members: k,
      user: D,
      toast: ke,
      pushFeed: he,
      pushNote: ve,
      live: !p && !Fe,
    });
  (0, l.useEffect)(() => {
    if (p || Fe) return;
    let e = 0,
      t = window.setInterval(() => {
        document.hidden || he({ ...rr[e++ % rr.length] });
      }, 26e3);
    return () => window.clearInterval(t);
  }, [p, Fe, he]),
    (0, l.useEffect)(() => {
      if (p || Fe || A) return;
      let e = [
          [
            `commented on ‘Designing glass interfaces that breathe’`,
            `Comment`,
            `comments`,
          ],
          [`shared a folder with you: ‘Glass UI assets’`, `Shared`, `shared`],
          [`invited you to ‘Design critique’ on Friday`, `Invite`, `shared`],
          [`replied to your comment in #launch-room`, `Comment`, `comments`],
        ],
        t = 0,
        n = window.setInterval(() => {
          if (document.hidden) return;
          let n = k[(t + 2) % k.length],
            [r, i, a] = e[t++ % e.length];
          ie((e) =>
            [
              {
                id: ge(),
                photo: n.photo,
                name: `${n.first} ${n.last}`,
                text: r,
                kind: i,
                tab: a,
                time: `Just now`,
                unread: !0,
                fresh: !0,
              },
              ...e.map((e) => ({ ...e, fresh: !1 })),
            ].slice(0, 12)
          );
        }, 19e3);
      return () => window.clearInterval(n);
    }, [p, Fe, A, k]);
  let [Be, L] = (0, l.useState)(!1),
    Ve = (0, l.useCallback)(() => L(!0), []),
    He = (0, l.useCallback)(() => L(!1), []);
  (0, l.useEffect)(() => {
    let e = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === `k`) {
        e.preventDefault(), L((e) => !e);
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey || xr(e.target) || Be || F || ye)
        return;
      let t = Number(e.key);
      t >= 1 && t <= je.length ? w(je[t - 1].id) : e.key === `[` && c();
    };
    return (
      window.addEventListener(`keydown`, e),
      () => window.removeEventListener(`keydown`, e)
    );
  }, [w, Be, c, F, ye]),
    gr();
  let Ue = ue.reduce((e, t) => e + (t.unread || 0), 0),
    We = (0, l.useMemo)(
      () => ({
        view: g,
        go: w,
        booting: p,
        replayIntro: T,
        accent: e,
        setAccent: I,
        reduceMotion: n,
        setReduceMotion: r,
        glass: i,
        setGlass: a,
        railOpen: o,
        toggleRail: c,
        user: D,
        setUser: O,
        members: k,
        addMember: Me,
        notes: re,
        setNotes: ie,
        muted: A,
        setMuted: j,
        feed: oe,
        videos: ce,
        uploadVideo: Ne,
        threads: ue,
        setThreads: de,
        inboxUnread: Ue,
        pro: fe,
        upgrade: Pe,
        toast: ke,
        paletteOpen: Be,
        openPalette: Ve,
        closePalette: He,
        signOut: Le,
        studio: ze,
        sv: ze.view,
        sheet: ye,
        openSheet: xe,
        closeSheet: Se,
        modal: F,
        openModal: we,
        closeModal: Te,
      }),
      [
        g,
        w,
        p,
        T,
        e,
        I,
        n,
        i,
        o,
        c,
        D,
        k,
        Me,
        re,
        A,
        oe,
        ce,
        Ne,
        ue,
        Ue,
        fe,
        Pe,
        ke,
        Be,
        Ve,
        He,
        Le,
        ze,
        ye,
        xe,
        Se,
        F,
        we,
        Te,
      ]
    );
  return Fe
    ? (0, f.jsxs)(f.Fragment, {
        children: [
          (0, f.jsx)(m, {}),
          (0, f.jsx)(`div`, {
            className: `signed-out`,
            children: (0, f.jsxs)(`div`, {
              className: `so-card`,
              children: [
                (0, f.jsx)(te, { size: 64 }),
                (0, f.jsx)(`h2`, { children: `You’re signed out` }),
                (0, f.jsxs)(`p`, {
                  children: [
                    `Thanks for stopping by, `,
                    D.first,
                    `. Your session ended safely and the room will be here when you’re back.`,
                  ],
                }),
                (0, f.jsx)(`button`, {
                  type: `button`,
                  className: `btn dark lg`,
                  onClick: Re,
                  children: `Sign back in`,
                }),
              ],
            }),
          }),
        ],
      })
    : (0, f.jsxs)(me.Provider, {
        value: We,
        children: [
          (0, f.jsx)(m, {}, `room${u}`),
          p ? (0, f.jsx)(pe, {}, `boot${u}`) : null,
          (0, f.jsx)(
            `div`,
            {
              className: `shell ${p ? `booting` : ``} ${o ? `rail-open` : ``}`,
              style: { "--base": p ? `${_}ms` : `0ms` },
              children: (0, f.jsxs)(`div`, {
                className: `frame`,
                children: [
                  (0, f.jsx)(Ae, {}),
                  (0, f.jsx)(`div`, {
                    className: `g-panel`,
                    children: (0, f.jsx)(br, { view: g, leaving: x }, g),
                  }),
                ],
              }),
            },
            u
          ),
          (0, f.jsx)(_t, {}),
          (0, f.jsx)(Nt, {}),
          (0, f.jsx)(Ht, {}),
          (0, f.jsx)(Xt, {}),
          (0, f.jsx)(ae, { items: Ee, onDismiss: Oe }),
        ],
      });
}
(0, u.createRoot)(document.getElementById(`root`)).render(
  (0, f.jsx)(l.StrictMode, { children: (0, f.jsx)(Cr, {}) })
);
})();
