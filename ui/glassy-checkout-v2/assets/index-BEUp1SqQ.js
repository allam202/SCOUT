/*! (c) 2026 swatlap UI. licensed  The source code is sold at swatlap UI. */
var e = Object.create,
  t = Object.defineProperty,
  n = Object.getOwnPropertyDescriptor,
  r = Object.getOwnPropertyNames,
  i = Object.getPrototypeOf,
  a = Object.prototype.hasOwnProperty,
  o = (e, t) => () => (
    t || (e((t = { exports: {} }).exports, t, t.exports), (e = null)), t.exports
  ),
  s = (e, i, o, s) => {
    if ((i && typeof i == `object`) || typeof i == `function`)
      for (var c = r(i), l = 0, u = c.length, d; l < u; l++)
        (d = c[l]),
          !a.call(e, d) &&
            d !== o &&
            t(e, d, {
              get: ((e) => i[e]).bind(null, d),
              enumerable: !(s = n(i, d)) || s.enumerable,
            });
    return e;
  },
  c = (n, r, o) => (
    (o = n == null ? {} : e(i(n))),
    s(
      r || !n || !n.__esModule || !a.call(n, `default`)
        ? t(o, `default`, { value: n, enumerable: !0 })
        : o,
      n
    )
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
var l = o((e) => {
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
    var ee = Array.isArray;
    function te() {}
    var C = { H: null, A: null, T: null, S: null },
      ne = Object.prototype.hasOwnProperty;
    function w(e, n, r) {
      var i = r.ref;
      return {
        $$typeof: t,
        type: e,
        key: n,
        ref: i === void 0 ? null : i,
        props: r,
      };
    }
    function re(e, t) {
      return w(e.type, t, e.props);
    }
    function ie(e) {
      return typeof e == `object` && !!e && e.$$typeof === t;
    }
    function ae(e) {
      var t = { "=": `=0`, ":": `=2` };
      return (
        `$` +
        e.replace(/[=:]/g, function (e) {
          return t[e];
        })
      );
    }
    var oe = /\/+/g;
    function se(e, t) {
      return typeof e == `object` && e && e.key != null
        ? ae(`` + e.key)
        : t.toString(36);
    }
    function ce(e) {
      switch (e.status) {
        case `fulfilled`:
          return e.value;
        case `rejected`:
          throw e.reason;
        default:
          switch (
            (typeof e.status == `string`
              ? e.then(te, te)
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
    function le(e, r, i, a, o) {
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
                return (c = e._init), le(c(e._payload), r, i, a, o);
            }
        }
      if (c)
        return (
          (o = o(e)),
          (c = a === `` ? `.` + se(e, 0) : a),
          ee(o)
            ? ((i = ``),
              c != null && (i = c.replace(oe, `$&/`) + `/`),
              le(o, r, i, ``, function (e) {
                return e;
              }))
            : o != null &&
              (ie(o) &&
                (o = re(
                  o,
                  i +
                    (o.key == null || (e && e.key === o.key)
                      ? ``
                      : (`` + o.key).replace(oe, `$&/`) + `/`) +
                    c
                )),
              r.push(o)),
          1
        );
      c = 0;
      var l = a === `` ? `.` : a + `:`;
      if (ee(e))
        for (var u = 0; u < e.length; u++)
          (a = e[u]), (s = l + se(a, u)), (c += le(a, r, i, s, o));
      else if (((u = h(e)), typeof u == `function`))
        for (e = u.call(e), u = 0; !(a = e.next()).done; )
          (a = a.value), (s = l + se(a, u++)), (c += le(a, r, i, s, o));
      else if (s === `object`) {
        if (typeof e.then == `function`) return le(ce(e), r, i, a, o);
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
    function T(e, t, n) {
      if (e == null) return e;
      var r = [],
        i = 0;
      return (
        le(e, r, ``, ``, function (e) {
          return t.call(n, e, i++);
        }),
        r
      );
    }
    function ue(e) {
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
    var de =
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
    function fe(e) {
      var t = C.T,
        n = {};
      (n.types = t === null ? null : t.types), (C.T = n);
      try {
        var r = e(),
          i = C.S;
        i !== null && i(n, r),
          typeof r == `object` &&
            r &&
            typeof r.then == `function` &&
            r.then(te, de);
      } catch (e) {
        de(e);
      } finally {
        t !== null && n.types !== null && (t.types = n.types), (C.T = t);
      }
    }
    function pe(e) {
      var t = C.T;
      if (t !== null) {
        var n = t.types;
        n === null ? (t.types = [e]) : n.indexOf(e) === -1 && n.push(e);
      } else fe(pe.bind(null, e));
    }
    var me = {
      map: T,
      forEach: function (e, t, n) {
        T(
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
          T(e, function () {
            t++;
          }),
          t
        );
      },
      toArray: function (e) {
        return (
          T(e, function (e) {
            return e;
          }) || []
        );
      },
      only: function (e) {
        if (!ie(e))
          throw Error(
            `React.Children.only expected to receive a single React element child.`
          );
        return e;
      },
    };
    (e.Activity = f),
      (e.Children = me),
      (e.Component = y),
      (e.Fragment = r),
      (e.Profiler = a),
      (e.PureComponent = x),
      (e.StrictMode = i),
      (e.Suspense = l),
      (e.ViewTransition = p),
      (e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = C),
      (e.__COMPILER_RUNTIME = {
        __proto__: null,
        c: function (e) {
          return C.H.useMemoCache(e);
        },
      }),
      (e.addTransitionType = pe),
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
            !ne.call(t, a) ||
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
        return w(e.type, i, r);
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
            ne.call(t, r) &&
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
        return w(e, a, i);
      }),
      (e.createRef = function () {
        return { current: null };
      }),
      (e.forwardRef = function (e) {
        return { $$typeof: c, render: e };
      }),
      (e.isValidElement = ie),
      (e.lazy = function (e) {
        return {
          $$typeof: d,
          _payload: { _status: -1, _result: e },
          _init: ue,
        };
      }),
      (e.memo = function (e, t) {
        return { $$typeof: u, type: e, compare: t === void 0 ? null : t };
      }),
      (e.startTransition = fe),
      (e.unstable_useCacheRefresh = function () {
        return C.H.useCacheRefresh();
      }),
      (e.use = function (e) {
        return C.H.use(e);
      }),
      (e.useActionState = function (e, t, n) {
        return C.H.useActionState(e, t, n);
      }),
      (e.useCallback = function (e, t) {
        return C.H.useCallback(e, t);
      }),
      (e.useContext = function (e) {
        return C.H.useContext(e);
      }),
      (e.useDebugValue = function () {}),
      (e.useDeferredValue = function (e, t) {
        return C.H.useDeferredValue(e, t);
      }),
      (e.useEffect = function (e, t) {
        return C.H.useEffect(e, t);
      }),
      (e.useEffectEvent = function (e) {
        return C.H.useEffectEvent(e);
      }),
      (e.useId = function () {
        return C.H.useId();
      }),
      (e.useImperativeHandle = function (e, t, n) {
        return C.H.useImperativeHandle(e, t, n);
      }),
      (e.useInsertionEffect = function (e, t) {
        return C.H.useInsertionEffect(e, t);
      }),
      (e.useLayoutEffect = function (e, t) {
        return C.H.useLayoutEffect(e, t);
      }),
      (e.useMemo = function (e, t) {
        return C.H.useMemo(e, t);
      }),
      (e.useOptimistic = function (e, t) {
        return C.H.useOptimistic(e, t);
      }),
      (e.useReducer = function (e, t, n) {
        return C.H.useReducer(e, t, n);
      }),
      (e.useRef = function (e) {
        return C.H.useRef(e);
      }),
      (e.useState = function (e) {
        return C.H.useState(e);
      }),
      (e.useSyncExternalStore = function (e, t, n) {
        return C.H.useSyncExternalStore(e, t, n);
      }),
      (e.useTransition = function () {
        return C.H.useTransition();
      }),
      (e.version = `19.3.1`);
  }),
  u = o((e, t) => {
    t.exports = l();
  }),
  d = o((e) => {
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
        if (n(c) !== null) (m = !0), S || ((S = !0), re());
        else {
          var t = n(l);
          t !== null && oe(x, t.startTime - e);
        }
      }
    }
    var S = !1,
      ee = -1,
      te = 5,
      C = -1;
    function ne() {
      return g ? !0 : !(e.unstable_now() - C < te);
    }
    function w() {
      if (((g = !1), S)) {
        var t = e.unstable_now();
        C = t;
        var i = !0;
        try {
          a: {
            (m = !1), h && ((h = !1), v(ee), (ee = -1)), (p = !0);
            var a = f;
            try {
              b: {
                for (
                  b(t), d = n(c);
                  d !== null && !(d.expirationTime > t && ne());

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
                  u !== null && oe(x, u.startTime - t), (i = !1);
                }
              }
              break a;
            } finally {
              (d = null), (f = a), (p = !1);
            }
            i = void 0;
          }
        } finally {
          i ? re() : (S = !1);
        }
      }
    }
    var re;
    if (typeof y == `function`)
      re = function () {
        y(w);
      };
    else if (typeof MessageChannel < `u`) {
      var ie = new MessageChannel(),
        ae = ie.port2;
      (ie.port1.onmessage = w),
        (re = function () {
          ae.postMessage(null);
        });
    } else
      re = function () {
        _(w, 0);
      };
    function oe(t, n) {
      ee = _(function () {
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
          : (te = 0 < e ? Math.floor(1e3 / e) : 5);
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
                (h ? (v(ee), (ee = -1)) : (h = !0), oe(x, a - o)))
            : ((r.sortIndex = s),
              t(c, r),
              m || p || ((m = !0), S || ((S = !0), re()))),
          r
        );
      }),
      (e.unstable_shouldYield = ne),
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
  f = o((e, t) => {
    t.exports = d();
  }),
  p = o((e) => {
    var t = u();
    function n(e) {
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
    function r() {}
    var i = {
        d: {
          f: r,
          r: function () {
            throw Error(n(522));
          },
          D: r,
          C: r,
          L: r,
          m: r,
          X: r,
          S: r,
          M: r,
        },
        p: 0,
        findDOMNode: null,
      },
      a = Symbol.for(`react.portal`),
      o = Symbol.for(`react.recoverable`),
      s = Symbol.for(`react.optimistic_key`);
    function c(e, t, n) {
      var r =
        3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      return {
        $$typeof: a,
        key: r == null ? null : r === s ? s : `` + r,
        children: e,
        containerInfo: t,
        implementation: n,
      };
    }
    var l = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function d(e, t) {
      if (e === `font`) return ``;
      if (typeof t == `string`) return t === `use-credentials` ? t : ``;
    }
    (e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = i),
      (e.browser = function (e) {
        return { $$typeof: o, _reason: e };
      }),
      (e.createPortal = function (e, t) {
        var r =
          2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
        if (!t || (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11))
          throw Error(n(299));
        return c(e, t, null, r);
      }),
      (e.flushSync = function (e) {
        var t = l.T,
          n = i.p;
        try {
          if (((l.T = null), (i.p = 2), e)) return e();
        } finally {
          (l.T = t), (i.p = n), i.d.f();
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
          i.d.C(e, t));
      }),
      (e.prefetchDNS = function (e) {
        typeof e == `string` && i.d.D(e);
      }),
      (e.preinit = function (e, t) {
        if (typeof e == `string` && t && typeof t.as == `string`) {
          var n = t.as,
            r = d(n, t.crossOrigin),
            a = typeof t.integrity == `string` ? t.integrity : void 0,
            o = typeof t.fetchPriority == `string` ? t.fetchPriority : void 0;
          n === `style`
            ? i.d.S(
                e,
                typeof t.precedence == `string` ? t.precedence : void 0,
                { crossOrigin: r, integrity: a, fetchPriority: o }
              )
            : n === `script` &&
              i.d.X(e, {
                crossOrigin: r,
                integrity: a,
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
              i.d.M(e, {
                crossOrigin: n,
                integrity:
                  typeof t.integrity == `string` ? t.integrity : void 0,
                nonce: typeof t.nonce == `string` ? t.nonce : void 0,
                fetchPriority:
                  typeof t.fetchPriority == `string` ? t.fetchPriority : void 0,
              });
            }
          } else t ?? i.d.M(e);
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
          i.d.L(e, n, {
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
            i.d.m(e, {
              as: typeof t.as == `string` && t.as !== `script` ? t.as : void 0,
              crossOrigin: n,
              integrity: typeof t.integrity == `string` ? t.integrity : void 0,
              nonce: typeof t.nonce == `string` ? t.nonce : void 0,
              fetchPriority:
                typeof t.fetchPriority == `string` ? t.fetchPriority : void 0,
            });
          } else i.d.m(e);
        }
      }),
      (e.requestFormReset = function (e) {
        i.d.r(e);
      }),
      (e.unstable_batchedUpdates = function (e, t) {
        return e(t);
      }),
      (e.useFormState = function (e, t, n) {
        return l.H.useFormState(e, t, n);
      }),
      (e.useFormStatus = function () {
        return l.H.useHostTransitionStatus();
      }),
      (e.version = `19.3.1`);
  }),
  m = o((e, t) => {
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
    n(), (t.exports = p());
  }),
  h = o((e) => {
    var t = f(),
      n = u(),
      r = m();
    function i(e) {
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
    function a(e) {
      return !(
        !e ||
        (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
      );
    }
    function o(e) {
      for (var t = e, n = t; n && !n.alternate; )
        (t = n), t.flags & 4098 && (e = t.return), (n = t.return);
      for (; t.return; ) t = t.return;
      return t.tag === 3 ? e : null;
    }
    function s(e) {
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
    function c(e) {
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
    function l(e) {
      if (o(e) !== e) throw Error(i(188));
    }
    function d(e) {
      var t = e.alternate;
      if (!t) {
        if (((t = o(e)), t === null)) throw Error(i(188));
        return t === e ? e : null;
      }
      for (var n = e, r = t; ; ) {
        var a = n.return;
        if (a === null) break;
        var s = a.alternate;
        if (s === null) {
          if (((r = a.return), r !== null)) {
            n = r;
            continue;
          }
          break;
        }
        if (a.child === s.child) {
          for (s = a.child; s; ) {
            if (s === n) return l(a), e;
            if (s === r) return l(a), t;
            s = s.sibling;
          }
          throw Error(i(188));
        }
        if (n.return !== r.return) (n = a), (r = s);
        else {
          for (var c = !1, u = a.child; u; ) {
            if (u === n) {
              (c = !0), (n = a), (r = s);
              break;
            }
            if (u === r) {
              (c = !0), (r = a), (n = s);
              break;
            }
            u = u.sibling;
          }
          if (!c) {
            for (u = s.child; u; ) {
              if (u === n) {
                (c = !0), (n = s), (r = a);
                break;
              }
              if (u === r) {
                (c = !0), (r = s), (n = a);
                break;
              }
              u = u.sibling;
            }
            if (!c) throw Error(i(189));
          }
        }
        if (n.alternate !== r) throw Error(i(190));
      }
      if (n.tag !== 3) throw Error(i(188));
      return n.stateNode.current === n ? e : t;
    }
    function p(e) {
      var t = e.tag;
      if (t === 5 || t === 26 || t === 27 || t === 6) return e;
      for (e = e.child; e !== null; ) {
        if (((t = p(e)), t !== null)) return t;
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
          throw Error(i(559));
      }
    }
    var x = null,
      S = null;
    function ee(e, t, n) {
      return e === n || (e === t && ((x = e), !0));
    }
    function te(e, t, n) {
      return e === n ? ((S = e), !1) : e === t && (S !== null && (x = e), !0);
    }
    function C(e) {
      if (e === null) return null;
      do e = e === null ? null : e.return;
      while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
      return e || null;
    }
    function ne(e, t, n) {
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
    var w = Object.assign,
      re = Symbol.for(`react.element`),
      ie = Symbol.for(`react.transitional.element`),
      ae = Symbol.for(`react.portal`),
      oe = Symbol.for(`react.fragment`),
      se = Symbol.for(`react.strict_mode`),
      ce = Symbol.for(`react.profiler`),
      le = Symbol.for(`react.consumer`),
      T = Symbol.for(`react.context`),
      ue = Symbol.for(`react.forward_ref`),
      de = Symbol.for(`react.suspense`),
      fe = Symbol.for(`react.suspense_list`),
      pe = Symbol.for(`react.memo`),
      me = Symbol.for(`react.lazy`),
      he = Symbol.for(`react.activity`),
      ge = Symbol.for(`react.legacy_hidden`),
      _e = Symbol.for(`react.memo_cache_sentinel`),
      ve = Symbol.for(`react.view_transition`),
      ye = Symbol.for(`react.recoverable`),
      be = Symbol.iterator;
    function xe(e) {
      return typeof e != `object` || !e
        ? null
        : ((e = (be && e[be]) || e[`@@iterator`]),
          typeof e == `function` ? e : null);
    }
    var Se = Symbol.for(`react.client.reference`);
    function Ce(e) {
      if (e == null) return null;
      if (typeof e == `function`)
        return e.$$typeof === Se ? null : e.displayName || e.name || null;
      if (typeof e == `string`) return e;
      switch (e) {
        case oe:
          return `Fragment`;
        case ce:
          return `Profiler`;
        case se:
          return `StrictMode`;
        case de:
          return `Suspense`;
        case fe:
          return `SuspenseList`;
        case he:
          return `Activity`;
        case ve:
          return `ViewTransition`;
      }
      if (typeof e == `object`)
        switch (e.$$typeof) {
          case ae:
            return `Portal`;
          case T:
            return e.displayName || `Context`;
          case le:
            return (e._context.displayName || `Context`) + `.Consumer`;
          case ue:
            var t = e.render;
            return (
              (e = e.displayName),
              (e ||=
                ((e = t.displayName || t.name || ``),
                e === `` ? `ForwardRef` : `ForwardRef(` + e + `)`)),
              e
            );
          case pe:
            return (
              (t = e.displayName || null), t === null ? Ce(e.type) || `Memo` : t
            );
          case me:
            (t = e._payload), (e = e._init);
            try {
              return Ce(e(t));
            } catch {}
        }
      return null;
    }
    var we = Array.isArray,
      E = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      D = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      Te = { pending: !1, data: null, method: null, action: null },
      Ee = [],
      De = -1;
    function Oe(e) {
      return { current: e };
    }
    function ke(e) {
      0 > De || ((e.current = Ee[De]), (Ee[De] = null), De--);
    }
    function O(e, t) {
      De++, (Ee[De] = e.current), (e.current = t);
    }
    var k = Oe(null),
      Ae = Oe(null),
      je = Oe(null),
      A = Oe(null);
    function Me(e, t) {
      switch ((O(je, t), O(Ae, e), O(k, null), t.nodeType)) {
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
      ke(k), O(k, e);
    }
    function Ne() {
      ke(k), ke(Ae), ke(je);
    }
    function Pe(e) {
      var t = e.memoizedState;
      t !== null && ((sh._currentValue = t.memoizedState), O(A, e)),
        (t = k.current);
      var n = dp(t, e.type);
      t !== n && (O(Ae, e), O(k, n));
    }
    function Fe(e) {
      Ae.current === e && (ke(k), ke(Ae)),
        A.current === e && (ke(A), (sh._currentValue = Te));
    }
    var Ie, Le;
    function Re(e) {
      if (Ie === void 0)
        try {
          throw Error();
        } catch (e) {
          var t = e.stack.trim().match(/\n( *(at )?)/);
          (Ie = (t && t[1]) || ``),
            (Le =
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
        Ie +
        e +
        Le
      );
    }
    var ze = !1;
    function Be(e, t) {
      if (!e || ze) return ``;
      ze = !0;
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
        (ze = !1), (Error.prepareStackTrace = n);
      }
      return (n = e ? e.displayName || e.name : ``) ? Re(n) : ``;
    }
    function Ve(e, t) {
      switch (e.tag) {
        case 26:
        case 27:
        case 5:
          return Re(e.type);
        case 16:
          return Re(`Lazy`);
        case 13:
          return e.child !== t && t !== null
            ? Re(`Suspense Fallback`)
            : Re(`Suspense`);
        case 19:
          return Re(`SuspenseList`);
        case 0:
        case 15:
          return Be(e.type, !1);
        case 11:
          return Be(e.type.render, !1);
        case 1:
          return Be(e.type, !0);
        case 31:
          return Re(`Activity`);
        case 30:
          return Re(`ViewTransition`);
        default:
          return ``;
      }
    }
    function He(e) {
      try {
        var t = ``,
          n = null;
        do (t += Ve(e, n)), (n = e), (e = e.return);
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
    var Ue = Object.prototype.hasOwnProperty,
      We = t.unstable_scheduleCallback,
      Ge = t.unstable_cancelCallback,
      Ke = t.unstable_shouldYield,
      qe = t.unstable_requestPaint,
      Je = t.unstable_now,
      Ye = t.unstable_getCurrentPriorityLevel,
      Xe = t.unstable_ImmediatePriority,
      Ze = t.unstable_UserBlockingPriority,
      Qe = t.unstable_NormalPriority,
      $e = t.unstable_LowPriority,
      et = t.unstable_IdlePriority,
      tt = t.log,
      nt = t.unstable_setDisableYieldValue,
      rt = null,
      j = null;
    function it(e) {
      if (
        (typeof tt == `function` && nt(e),
        j && typeof j.setStrictMode == `function`)
      )
        try {
          j.setStrictMode(rt, e);
        } catch {}
    }
    var at = Math.clz32 ? Math.clz32 : ct,
      ot = Math.log,
      st = Math.LN2;
    function ct(e) {
      return (e >>>= 0), e === 0 ? 32 : (31 - ((ot(e) / st) | 0)) | 0;
    }
    var lt = 256,
      ut = 262144,
      dt = 4194304;
    function ft(e) {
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
    function pt(e, t, n) {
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
                ? n || ((n = r & ~e), n !== 0 && (i = ft(n)))
                : (i = ft(o))
              : (i = ft(s)))
          : ((r = s & ~a),
            r === 0
              ? ((o &= s),
                o === 0
                  ? n || ((n = s & ~e), n !== 0 && (i = ft(n)))
                  : (i = ft(o)))
              : (i = ft(r))),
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
    function mt(e, t) {
      return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
    }
    function ht(e, t) {
      t & 8 && (t |= t & 32);
      var n = e.entangledLanes;
      if (n !== 0)
        for (e = e.entanglements, n &= t; 0 < n; ) {
          var r = 31 - at(n),
            i = 1 << r;
          (t |= e[r]), (n &= ~i);
        }
      return t;
    }
    function gt(e, t) {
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
    function _t() {
      var e = dt;
      return (dt <<= 1), !(dt & 62914560) && (dt = 4194304), e;
    }
    function vt(e) {
      for (var t = [], n = 0; 31 > n; n++) t.push(e);
      return t;
    }
    function yt(e, t) {
      (e.pendingLanes |= t),
        t !== 268435456 &&
          ((e.suspendedLanes = 0), (e.pingedLanes = 0), (e.warmLanes = 0));
    }
    function bt(e, t, n, r, i, a) {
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
        var u = 31 - at(n),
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
      r !== 0 && xt(e, r, 0),
        a !== 0 &&
          i === 0 &&
          e.tag !== 0 &&
          (e.suspendedLanes |= a & ~(o & ~t));
    }
    function xt(e, t, n) {
      (e.pendingLanes |= t), (e.suspendedLanes &= ~t);
      var r = 31 - at(t);
      (e.entangledLanes |= t),
        (e.entanglements[r] = e.entanglements[r] | 1073741824 | (n & 261930));
    }
    function St(e, t) {
      var n = (e.entangledLanes |= t);
      for (e = e.entanglements; n; ) {
        var r = 31 - at(n),
          i = 1 << r;
        (i & t) | (e[r] & t) && (e[r] |= t), (n &= ~i);
      }
    }
    function Ct(e, t) {
      var n = t & -t;
      return (
        (n = n & 42 ? 1 : wt(n)), (n & (e.suspendedLanes | t)) === 0 ? n : 0
      );
    }
    function wt(e) {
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
    function Tt(e) {
      return (
        (e &= -e), 2 < e ? (8 < e ? (e & 134217727 ? 32 : 268435456) : 8) : 2
      );
    }
    function Et() {
      var e = D.p;
      return e === 0 ? ((e = window.event), e === void 0 ? 32 : Ch(e.type)) : e;
    }
    function Dt(e, t) {
      var n = D.p;
      try {
        return (D.p = e), t();
      } finally {
        D.p = n;
      }
    }
    var Ot = Math.random().toString(36).slice(2),
      kt = `__reactFiber$` + Ot,
      At = `__reactProps$` + Ot,
      M = `__reactContainer$` + Ot,
      jt = `__reactEvents$` + Ot,
      Mt = `__reactListeners$` + Ot,
      Nt = `__reactHandles$` + Ot,
      Pt = `__reactResources$` + Ot,
      Ft = `__reactMarker$` + Ot,
      It = `__reactLoad$` + Ot;
    function Lt(e) {
      delete e[kt], delete e[At], delete e[Mt], delete e[Nt];
    }
    function Rt(e) {
      var t;
      if ((t = e[kt])) return t;
      for (var n = e.parentNode; n; ) {
        if ((t = n[M] || n[kt])) {
          if (
            ((n = t.alternate),
            t.child !== null || (n !== null && n.child !== null))
          )
            for (e = fm(e); e !== null; ) {
              if ((n = e[kt])) return n;
              e = fm(e);
            }
          return t;
        }
        (e = n), (n = e.parentNode);
      }
      return null;
    }
    function zt(e) {
      if ((e = e[kt] || e[M])) {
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
    function Bt(e) {
      var t = e.tag;
      if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
      throw Error(i(33));
    }
    function Vt(e) {
      var t = e[Pt];
      return (
        (t ||= e[Pt] =
          { hoistableStyles: new Map(), hoistableScripts: new Map() }),
        t
      );
    }
    function Ht(e) {
      e[Ft] = !0;
    }
    function Ut(e) {
      e[It] = void 0;
    }
    var Wt = new Set(),
      Gt = {};
    function Kt(e, t) {
      qt(e, t), qt(e + `Capture`, t);
    }
    function qt(e, t) {
      for (Gt[e] = t, e = 0; e < t.length; e++) Wt.add(t[e]);
    }
    var Jt = RegExp(
        `^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`
      ),
      Yt = {},
      Xt = {};
    function N(e) {
      return Ue.call(Xt, e)
        ? !0
        : Ue.call(Yt, e)
        ? !1
        : Jt.test(e)
        ? (Xt[e] = !0)
        : ((Yt[e] = !0), !1);
    }
    var P = !1;
    function Zt() {
      var e = P;
      return (P = !1), e;
    }
    function Qt(e, t, n) {
      if (N(t)) {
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
    function $t(e, t, n) {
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
    function en(e, t, n, r) {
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
    function tn(e) {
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
    function nn(e) {
      var t = e.type;
      return (
        (e = e.nodeName) &&
        e.toLowerCase() === `input` &&
        (t === `checkbox` || t === `radio`)
      );
    }
    function rn(e, t, n) {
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
    function an(e) {
      if (!e._valueTracker) {
        var t = nn(e) ? `checked` : `value`;
        e._valueTracker = rn(e, t, `` + e[t]);
      }
    }
    function on(e) {
      if (!e) return !1;
      var t = e._valueTracker;
      if (!t) return !0;
      var n = t.getValue(),
        r = ``;
      return (
        e && (r = nn(e) ? (e.checked ? `true` : `false`) : e.value),
        (e = r),
        e !== n && (t.setValue(e), !0)
      );
    }
    var sn = /[\n"\\]/g;
    function cn(e) {
      return e.replace(sn, function (e) {
        return `\\` + e.charCodeAt(0).toString(16) + ` `;
      });
    }
    function ln(e, t, n, r, i, a, o, s) {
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
            (e.value = `` + tn(t))
          : e.value !== `` + tn(t) && (e.value = `` + tn(t)),
        t == null
          ? n == null
            ? r != null && e.removeAttribute(`value`)
            : dn(e, tn(n))
          : o === `number` && e.value == t
          ? dn(e, tn(e.value))
          : dn(e, tn(t)),
        i == null && a != null && (e.defaultChecked = !!a),
        i != null &&
          (e.checked = i && typeof i != `function` && typeof i != `symbol`),
        s != null &&
        typeof s != `function` &&
        typeof s != `symbol` &&
        typeof s != `boolean`
          ? (e.name = `` + tn(s))
          : e.removeAttribute(`name`);
    }
    function un(e, t, n, r, i, a, o, s) {
      if (
        (a != null &&
          typeof a != `function` &&
          typeof a != `symbol` &&
          typeof a != `boolean` &&
          (e.type = a),
        t != null || n != null)
      ) {
        if (!((a !== `submit` && a !== `reset`) || t != null)) {
          an(e);
          return;
        }
        (n = n == null ? `` : `` + tn(n)),
          (t = t == null ? n : `` + tn(t)),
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
        an(e);
    }
    function dn(e, t) {
      e.defaultValue !== `` + t && (e.defaultValue = `` + t);
    }
    function fn(e, t, n, r) {
      if (((e = e.options), t)) {
        t = {};
        for (var i = 0; i < n.length; i++) t[`$` + n[i]] = !0;
        for (n = 0; n < e.length; n++)
          (i = t.hasOwnProperty(`$` + e[n].value)),
            e[n].selected !== i && (e[n].selected = i),
            i && r && (e[n].defaultSelected = !0);
      } else {
        for (n = `` + tn(n), t = null, i = 0; i < e.length; i++) {
          if (e[i].value === n) {
            (e[i].selected = !0), r && (e[i].defaultSelected = !0);
            return;
          }
          t !== null || e[i].disabled || (t = e[i]);
        }
        t !== null && (t.selected = !0);
      }
    }
    function pn(e, t, n) {
      t != null && ((t = `` + tn(t)), t !== e.value && (e.value = t), n == null)
        ? e.defaultValue !== t && (e.defaultValue = t)
        : (e.defaultValue = n == null ? `` : `` + tn(n));
    }
    function mn(e, t, n, r) {
      if (t == null) {
        if (r != null) {
          if (n != null) throw Error(i(92));
          if (we(r)) {
            if (1 < r.length) throw Error(i(93));
            r = r[0];
          }
          n = r;
        }
        (n ??= ``), (t = n);
      }
      (n = tn(t)),
        (e.defaultValue = n),
        (r = e.textContent),
        r === n && r !== `` && r !== null && (e.value = r),
        an(e);
    }
    function hn(e, t) {
      if (t) {
        var n = e.firstChild;
        if (n && n === e.lastChild && n.nodeType === 3) {
          n.nodeValue = t;
          return;
        }
      }
      e.textContent = t;
    }
    var gn = new Set(
      `animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(
        ` `
      )
    );
    function _n(e, t, n) {
      var r = t.indexOf(`--`) === 0;
      n == null || typeof n == `boolean` || n === ``
        ? r
          ? e.setProperty(t, ``)
          : t === `float`
          ? (e.cssFloat = ``)
          : (e[t] = ``)
        : r
        ? e.setProperty(t, n)
        : typeof n != `number` || n === 0 || gn.has(t)
        ? t === `float`
          ? (e.cssFloat = n)
          : (e[t] = (`` + n).trim())
        : (e[t] = n + `px`);
    }
    function vn(e, t, n) {
      if (t != null && typeof t != `object`) throw Error(i(62));
      if (((e = e.style), n != null)) {
        for (var r in n)
          !n.hasOwnProperty(r) ||
            (t != null && t.hasOwnProperty(r)) ||
            (r.indexOf(`--`) === 0
              ? e.setProperty(r, ``)
              : r === `float`
              ? (e.cssFloat = ``)
              : (e[r] = ``),
            (P = !0));
        for (var a in t)
          (r = t[a]),
            t.hasOwnProperty(a) && n[a] !== r && (_n(e, a, r), (P = !0));
      } else for (var o in t) t.hasOwnProperty(o) && _n(e, o, t[o]);
    }
    function yn(e) {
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
    var bn = new Map([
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
      xn =
        /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function Sn(e) {
      return xn.test(`` + e)
        ? `javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`
        : e;
    }
    function Cn() {}
    var wn = null;
    function Tn(e) {
      return (
        (e = e.target || e.srcElement || window),
        e.correspondingUseElement && (e = e.correspondingUseElement),
        e.nodeType === 3 ? e.parentNode : e
      );
    }
    var En = null,
      Dn = null;
    function On(e) {
      var t = zt(e);
      if (t && (e = t.stateNode)) {
        var n = e[At] || null;
        a: switch (((e = t.stateNode), t.type)) {
          case `input`:
            if (
              (ln(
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
                  `input[name="` + cn(`` + t) + `"][type="radio"]`
                ),
                  t = 0;
                t < n.length;
                t++
              ) {
                var r = n[t];
                if (r !== e && r.form === e.form) {
                  var a = r[At] || null;
                  if (!a) throw Error(i(90));
                  ln(
                    r,
                    a.value,
                    a.defaultValue,
                    a.defaultValue,
                    a.checked,
                    a.defaultChecked,
                    a.type,
                    a.name
                  );
                }
              }
              for (t = 0; t < n.length; t++)
                (r = n[t]), r.form === e.form && on(r);
            }
            break a;
          case `textarea`:
            pn(e, n.value, n.defaultValue);
            break a;
          case `select`:
            (t = n.value), t != null && fn(e, !!n.multiple, t, !1);
        }
      }
    }
    var kn = !1;
    function An(e, t, n) {
      if (kn) return e(t, n);
      kn = !0;
      try {
        return e(t);
      } finally {
        if (
          ((kn = !1),
          (En !== null || Dn !== null) &&
            (zd(), En && ((t = En), (e = Dn), (Dn = En = null), On(t), e)))
        )
          for (t = 0; t < e.length; t++) On(e[t]);
      }
    }
    function jn(e, t) {
      var n = e.stateNode;
      if (n === null) return null;
      var r = n[At] || null;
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
      if (n && typeof n != `function`) throw Error(i(231, t, typeof n));
      return n;
    }
    var Mn =
        typeof window < `u` &&
        window.document !== void 0 &&
        window.document.createElement !== void 0,
      Nn = !1;
    if (Mn)
      try {
        var Pn = {};
        Object.defineProperty(Pn, "passive", {
          get: function () {
            Nn = !0;
          },
        }),
          window.addEventListener(`test`, Pn, Pn),
          window.removeEventListener(`test`, Pn, Pn);
      } catch {
        Nn = !1;
      }
    var Fn = null,
      In = null,
      Ln = null;
    function Rn() {
      if (Ln) return Ln;
      var e,
        t = In,
        n = t.length,
        r,
        i = `value` in Fn ? Fn.value : Fn.textContent,
        a = i.length;
      for (e = 0; e < n && t[e] === i[e]; e++);
      var o = n - e;
      for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
      return (Ln = i.slice(e, 1 < r ? 1 - r : void 0));
    }
    function zn(e) {
      var t = e.keyCode;
      return (
        `charCode` in e
          ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
          : (e = t),
        e === 10 && (e = 13),
        32 <= e || e === 13 ? e : 0
      );
    }
    function Bn() {
      return !0;
    }
    function Vn() {
      return !1;
    }
    function Hn(e) {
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
            ? Bn
            : Vn),
          (this.isPropagationStopped = Vn),
          this
        );
      }
      return (
        w(t.prototype, {
          preventDefault: function () {
            this.defaultPrevented = !0;
            var e = this.nativeEvent;
            e &&
              (e.preventDefault
                ? e.preventDefault()
                : typeof e.returnValue != `unknown` && (e.returnValue = !1),
              (this.isDefaultPrevented = Bn));
          },
          stopPropagation: function () {
            var e = this.nativeEvent;
            e &&
              (e.stopPropagation
                ? e.stopPropagation()
                : typeof e.cancelBubble != `unknown` && (e.cancelBubble = !0),
              (this.isPropagationStopped = Bn));
          },
          persist: function () {},
          isPersistent: Bn,
        }),
        t
      );
    }
    var Un = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function (e) {
          return e.timeStamp || Date.now();
        },
        defaultPrevented: 0,
        isTrusted: 0,
      },
      Wn = Hn(Un),
      Gn = w({}, Un, { view: 0, detail: 0 }),
      Kn = Hn(Gn),
      qn,
      Jn,
      Yn,
      Xn = w({}, Gn, {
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
        getModifierState: sr,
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
            : (e !== Yn &&
                (Yn && e.type === `mousemove`
                  ? ((qn = e.screenX - Yn.screenX),
                    (Jn = e.screenY - Yn.screenY))
                  : (Jn = qn = 0),
                (Yn = e)),
              qn);
        },
        movementY: function (e) {
          return `movementY` in e ? e.movementY : Jn;
        },
      }),
      Zn = Hn(Xn),
      Qn = Hn(w({}, Xn, { dataTransfer: 0 })),
      $n = Hn(w({}, Gn, { relatedTarget: 0 })),
      er = Hn(
        w({}, Un, { animationName: 0, elapsedTime: 0, pseudoElement: 0 })
      ),
      tr = Hn(
        w({}, Un, {
          clipboardData: function (e) {
            return `clipboardData` in e
              ? e.clipboardData
              : window.clipboardData;
          },
        })
      ),
      nr = Hn(w({}, Un, { data: 0 })),
      rr = {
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
      ir = {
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
      ar = {
        Alt: `altKey`,
        Control: `ctrlKey`,
        Meta: `metaKey`,
        Shift: `shiftKey`,
      };
    function or(e) {
      var t = this.nativeEvent;
      return t.getModifierState
        ? t.getModifierState(e)
        : (e = ar[e])
        ? !!t[e]
        : !1;
    }
    function sr() {
      return or;
    }
    var cr = Hn(
        w({}, Gn, {
          key: function (e) {
            if (e.key) {
              var t = rr[e.key] || e.key;
              if (t !== `Unidentified`) return t;
            }
            return e.type === `keypress`
              ? ((e = zn(e)), e === 13 ? `Enter` : String.fromCharCode(e))
              : e.type === `keydown` || e.type === `keyup`
              ? ir[e.keyCode] || `Unidentified`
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
          getModifierState: sr,
          charCode: function (e) {
            return e.type === `keypress` ? zn(e) : 0;
          },
          keyCode: function (e) {
            return e.type === `keydown` || e.type === `keyup` ? e.keyCode : 0;
          },
          which: function (e) {
            return e.type === `keypress`
              ? zn(e)
              : e.type === `keydown` || e.type === `keyup`
              ? e.keyCode
              : 0;
          },
        })
      ),
      lr = Hn(
        w({}, Xn, {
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
      ur = Hn(w({}, Un, { submitter: 0 })),
      dr = Hn(
        w({}, Gn, {
          touches: 0,
          targetTouches: 0,
          changedTouches: 0,
          altKey: 0,
          metaKey: 0,
          ctrlKey: 0,
          shiftKey: 0,
          getModifierState: sr,
        })
      ),
      fr = Hn(w({}, Un, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 })),
      pr = Hn(
        w({}, Xn, {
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
      mr = Hn(w({}, Un, { newState: 0, oldState: 0, source: 0 })),
      hr = [9, 13, 27, 32],
      gr = Mn && `CompositionEvent` in window,
      _r = null;
    Mn && `documentMode` in document && (_r = document.documentMode);
    var vr = Mn && `TextEvent` in window && !_r,
      yr = Mn && (!gr || (_r && 8 < _r && 11 >= _r)),
      br = ` `,
      xr = !1;
    function Sr(e, t) {
      switch (e) {
        case `keyup`:
          return hr.indexOf(t.keyCode) !== -1;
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
    function Cr(e) {
      return (
        (e = e.detail), typeof e == `object` && `data` in e ? e.data : null
      );
    }
    var wr = !1;
    function Tr(e, t) {
      switch (e) {
        case `compositionend`:
          return Cr(t);
        case `keypress`:
          return t.which === 32 ? ((xr = !0), br) : null;
        case `textInput`:
          return (e = t.data), e === br && xr ? null : e;
        default:
          return null;
      }
    }
    function Er(e, t) {
      if (wr)
        return e === `compositionend` || (!gr && Sr(e, t))
          ? ((e = Rn()), (Ln = In = Fn = null), (wr = !1), e)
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
          return yr && t.locale !== `ko` ? null : t.data;
        default:
          return null;
      }
    }
    var Dr = {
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
    function Or(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return t === `input` ? !!Dr[e.type] : t === `textarea`;
    }
    function kr(e, t, n, r) {
      En ? (Dn ? Dn.push(r) : (Dn = [r])) : (En = r),
        (t = Jf(t, `onChange`)),
        0 < t.length &&
          ((n = new Wn(`onChange`, `change`, null, n, r)),
          e.push({ event: n, listeners: t }));
    }
    var Ar = null,
      jr = null;
    function Mr(e) {
      Vf(e, 0);
    }
    function Nr(e) {
      if (on(Bt(e))) return e;
    }
    function Pr(e, t) {
      if (e === `change`) return t;
    }
    var Fr = !1;
    if (Mn) {
      var Ir;
      if (Mn) {
        var Lr = `oninput` in document;
        if (!Lr) {
          var Rr = document.createElement(`div`);
          Rr.setAttribute(`oninput`, `return;`),
            (Lr = typeof Rr.oninput == `function`);
        }
        Ir = Lr;
      } else Ir = !1;
      Fr = Ir && (!document.documentMode || 9 < document.documentMode);
    }
    function zr() {
      Ar && (Ar.detachEvent(`onpropertychange`, Br), (jr = Ar = null));
    }
    function Br(e) {
      if (e.propertyName === `value` && Nr(jr)) {
        var t = [];
        kr(t, jr, e, Tn(e)), An(Mr, t);
      }
    }
    function Vr(e, t, n) {
      e === `focusin`
        ? (zr(), (Ar = t), (jr = n), Ar.attachEvent(`onpropertychange`, Br))
        : e === `focusout` && zr();
    }
    function Hr(e) {
      if (e === `selectionchange` || e === `keyup` || e === `keydown`)
        return Nr(jr);
    }
    function Ur(e, t) {
      if (e === `click`) return Nr(t);
    }
    function Wr(e, t) {
      if (e === `input` || e === `change`) return Nr(t);
    }
    function Gr(e, t) {
      return (e === t && (e !== 0 || 1 / e == 1 / t)) || (e !== e && t !== t);
    }
    var Kr = typeof Object.is == `function` ? Object.is : Gr;
    function qr(e, t) {
      if (Kr(e, t)) return !0;
      if (typeof e != `object` || !e || typeof t != `object` || !t) return !1;
      var n = Object.keys(e),
        r = Object.keys(t);
      if (n.length !== r.length) return !1;
      for (r = 0; r < n.length; r++) {
        var i = n[r];
        if (!Ue.call(t, i) || !Kr(e[i], t[i])) return !1;
      }
      return !0;
    }
    function Jr(e) {
      if (((e ||= typeof document < `u` ? document : void 0), e === void 0))
        return null;
      try {
        return e.activeElement || e.body;
      } catch {
        return e.body;
      }
    }
    function Yr(e) {
      for (; e && e.firstChild; ) e = e.firstChild;
      return e;
    }
    function Xr(e, t) {
      var n = Yr(e);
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
        n = Yr(n);
      }
    }
    function Zr(e, t) {
      return e && t
        ? e === t
          ? !0
          : e && e.nodeType === 3
          ? !1
          : t && t.nodeType === 3
          ? Zr(e, t.parentNode)
          : `contains` in e
          ? e.contains(t)
          : e.compareDocumentPosition
          ? !!(e.compareDocumentPosition(t) & 16)
          : !1
        : !1;
    }
    function Qr(e) {
      e =
        e != null &&
        e.ownerDocument != null &&
        e.ownerDocument.defaultView != null
          ? e.ownerDocument.defaultView
          : window;
      for (var t = Jr(e.document); t instanceof e.HTMLIFrameElement; ) {
        try {
          var n = typeof t.contentWindow.location.href == `string`;
        } catch {
          n = !1;
        }
        if (n) e = t.contentWindow;
        else break;
        t = Jr(e.document);
      }
      return t;
    }
    function $r(e) {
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
    var ei = Mn && `documentMode` in document && 11 >= document.documentMode,
      ti = null,
      ni = null,
      ri = null,
      ii = !1;
    function ai(e, t, n) {
      var r =
        n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
      ii ||
        ti == null ||
        ti !== Jr(r) ||
        ((r = ti),
        `selectionStart` in r && $r(r)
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
        (ri && qr(ri, r)) ||
          ((ri = r),
          (r = Jf(ni, `onSelect`)),
          0 < r.length &&
            ((t = new Wn(`onSelect`, `select`, null, t, n)),
            e.push({ event: t, listeners: r }),
            (t.target = ti))));
    }
    function oi(e, t) {
      var n = {};
      return (
        (n[e.toLowerCase()] = t.toLowerCase()),
        (n[`Webkit` + e] = `webkit` + t),
        (n[`Moz` + e] = `moz` + t),
        n
      );
    }
    var si = {
        animationend: oi(`Animation`, `AnimationEnd`),
        animationiteration: oi(`Animation`, `AnimationIteration`),
        animationstart: oi(`Animation`, `AnimationStart`),
        transitionrun: oi(`Transition`, `TransitionRun`),
        transitionstart: oi(`Transition`, `TransitionStart`),
        transitioncancel: oi(`Transition`, `TransitionCancel`),
        transitionend: oi(`Transition`, `TransitionEnd`),
      },
      ci = {},
      li = {};
    Mn &&
      ((li = document.createElement(`div`).style),
      `AnimationEvent` in window ||
        (delete si.animationend.animation,
        delete si.animationiteration.animation,
        delete si.animationstart.animation),
      `TransitionEvent` in window || delete si.transitionend.transition);
    function ui(e) {
      if (ci[e]) return ci[e];
      if (!si[e]) return e;
      var t = si[e],
        n;
      for (n in t) if (t.hasOwnProperty(n) && n in li) return (ci[e] = t[n]);
      return e;
    }
    var di = ui(`animationend`),
      fi = ui(`animationiteration`),
      pi = ui(`animationstart`),
      mi = ui(`transitionrun`),
      hi = ui(`transitionstart`),
      gi = ui(`transitioncancel`),
      _i = ui(`transitionend`),
      vi = new Map(),
      yi =
        `abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(
          ` `
        );
    yi.push(`scrollEnd`);
    function bi(e, t) {
      vi.set(e, t), Kt(t, [e]);
    }
    var xi = 0;
    function Si(e, t) {
      if (e.name != null && e.name !== `auto`) return e.name;
      if (t.autoName !== null) return t.autoName;
      e = bd.identifierPrefix;
      var n = xi++;
      return (e = `_` + e + `t_` + n.toString(32) + `_`), (t.autoName = e);
    }
    function Ci(e) {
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
    function wi(e, t) {
      return (
        (e = Ci(e)),
        (t = Ci(t)),
        t == null ? (e === `auto` ? null : e) : t === `auto` ? null : t
      );
    }
    var Ti =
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
      Ei = [],
      Di = 0,
      Oi = 0;
    function ki() {
      for (var e = Di, t = (Oi = Di = 0); t < e; ) {
        var n = Ei[t];
        Ei[t++] = null;
        var r = Ei[t];
        Ei[t++] = null;
        var i = Ei[t];
        Ei[t++] = null;
        var a = Ei[t];
        if (((Ei[t++] = null), r !== null && i !== null)) {
          var o = r.pending;
          o === null ? (i.next = i) : ((i.next = o.next), (o.next = i)),
            (r.pending = i);
        }
        a !== 0 && Ni(n, i, a);
      }
    }
    function Ai(e, t, n, r) {
      (Ei[Di++] = e),
        (Ei[Di++] = t),
        (Ei[Di++] = n),
        (Ei[Di++] = r),
        (Oi |= r),
        (e.lanes |= r),
        (e = e.alternate),
        e !== null && (e.lanes |= r);
    }
    function ji(e, t, n, r) {
      return Ai(e, t, n, r), Pi(e);
    }
    function Mi(e, t) {
      return Ai(e, null, null, t), Pi(e);
    }
    function Ni(e, t, n) {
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
            ((i = 31 - at(n)),
            (e = a.hiddenUpdates),
            (r = e[i]),
            r === null ? (e[i] = [t]) : r.push(t),
            (t.lane = n | 536870912)),
          a)
        : null;
    }
    function Pi(e) {
      if (50 < kd) throw ((kd = 0), (Ad = null), Error(i(185)));
      for (var t = e.return; t !== null; ) (e = t), (t = e.return);
      return e.tag === 3 ? e.stateNode : null;
    }
    var Fi = {};
    function Ii(e, t, n, r) {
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
    function Li(e, t, n, r) {
      return new Ii(e, t, n, r);
    }
    function Ri(e) {
      return (e = e.prototype), !(!e || !e.isReactComponent);
    }
    function zi(e, t) {
      var n = e.alternate;
      return (
        n === null
          ? ((n = Li(e.tag, t, e.key, e.mode)),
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
    function Bi(e, t) {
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
    function Vi(e, t, n, r, a, o) {
      var s = 0;
      if (((r = e), typeof r == `function`)) Ri(r) && (s = 1);
      else if (typeof r == `string`)
        s = qm(e, n, k.current)
          ? 26
          : e === `html` || e === `head` || e === `body`
          ? 27
          : 5;
      else
        a: switch (r) {
          case he:
            return (
              (e = Li(31, n, t, a)), (e.elementType = he), (e.lanes = o), e
            );
          case oe:
            return Hi(n.children, a, o, t);
          case se:
            (s = 8), (a |= 24);
            break;
          case ce:
            return (
              (e = Li(12, n, t, a | 2)), (e.elementType = ce), (e.lanes = o), e
            );
          case de:
            return (
              (e = Li(13, n, t, a)), (e.elementType = de), (e.lanes = o), e
            );
          case fe:
            return (
              (e = Li(19, n, t, a)), (e.elementType = fe), (e.lanes = o), e
            );
          case ge:
          case ve:
            return (
              (e = a | 32),
              (e = Li(30, n, t, e)),
              (e.elementType = ve),
              (e.lanes = o),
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
                case T:
                  s = 10;
                  break a;
                case le:
                  s = 9;
                  break a;
                case ue:
                  s = 11;
                  break a;
                case pe:
                  s = 14;
                  break a;
                case me:
                  (s = 16), (r = null);
                  break a;
              }
            (s = 29),
              (n = Error(i(130, e === null ? `null` : typeof e, ``))),
              (r = null);
        }
      return (
        (t = Li(s, n, t, a)),
        (t.elementType = e),
        (t.type = r),
        (t.lanes = o),
        t
      );
    }
    function Hi(e, t, n, r) {
      return (e = Li(7, e, r, t)), (e.lanes = n), e;
    }
    function Ui(e, t, n) {
      return (e = Li(6, e, null, t)), (e.lanes = n), e;
    }
    function Wi(e) {
      var t = Li(18, null, null, 0);
      return (t.stateNode = e), t;
    }
    function Gi(e, t, n) {
      return (
        (t = Li(4, e.children === null ? [] : e.children, e.key, t)),
        (t.lanes = n),
        (t.stateNode = {
          containerInfo: e.containerInfo,
          pendingChildren: null,
          implementation: e.implementation,
        }),
        t
      );
    }
    var Ki = new WeakMap();
    function qi(e, t) {
      if (typeof e == `object` && e) {
        var n = Ki.get(e);
        return n === void 0
          ? ((t = { value: e, source: t, stack: He(t) }), Ki.set(e, t), t)
          : n;
      }
      return { value: e, source: t, stack: He(t) };
    }
    var Ji = [],
      Yi = 0,
      Xi = null,
      Zi = 0,
      Qi = [],
      $i = 0,
      ea = null,
      ta = 1,
      na = ``;
    function ra(e, t) {
      (Ji[Yi++] = Zi), (Ji[Yi++] = Xi), (Xi = e), (Zi = t);
    }
    function ia(e, t, n) {
      (Qi[$i++] = ta), (Qi[$i++] = na), (Qi[$i++] = ea), (ea = e);
      var r = ta;
      e = na;
      var i = 32 - at(r) - 1;
      (r &= ~(1 << i)), (n += 1);
      var a = 32 - at(t) + i;
      if (30 < a) {
        var o = i - (i % 5);
        (a = (r & ((1 << o) - 1)).toString(32)),
          (r >>= o),
          (i -= o),
          (ta = (1 << (32 - at(t) + i)) | (n << i) | r),
          (na = a + e);
      } else (ta = (1 << a) | (n << i) | r), (na = e);
    }
    function aa(e) {
      e.return !== null && (ra(e, 1), ia(e, 1, 0));
    }
    function oa(e) {
      for (; e === Xi; )
        (Xi = Ji[--Yi]), (Ji[Yi] = null), (Zi = Ji[--Yi]), (Ji[Yi] = null);
      for (; e === ea; )
        (ea = Qi[--$i]),
          (Qi[$i] = null),
          (na = Qi[--$i]),
          (Qi[$i] = null),
          (ta = Qi[--$i]),
          (Qi[$i] = null);
    }
    function sa(e, t) {
      (Qi[$i++] = ta),
        (Qi[$i++] = na),
        (Qi[$i++] = ea),
        (ta = t.id),
        (na = t.overflow),
        (ea = e);
    }
    var ca = null,
      F = null,
      I = !1,
      la = null,
      ua = !1,
      da = Error(i(519));
    function fa(e) {
      throw (
        (va(
          qi(
            Error(
              i(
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
        da)
      );
    }
    function pa(e) {
      var t = e.stateNode,
        n = e.type,
        r = e.memoizedProps;
      switch (((t[kt] = e), (t[At] = r), n)) {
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
            un(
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
          Q(`invalid`, t), mn(t, r.value, r.defaultValue, r.children);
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
            r.onClick != null && (t.onclick = Cn),
            (t = !0))
          : (t = !1),
        t || fa(e, !0);
    }
    function ma(e) {
      for (ca = e.return; ca; )
        switch (ca.tag) {
          case 5:
          case 31:
          case 13:
            ua = !1;
            return;
          case 27:
          case 3:
            ua = !0;
            return;
          default:
            ca = ca.return;
        }
    }
    function ha(e) {
      if (e !== ca) return !1;
      if (!I) return ma(e), (I = !0), !1;
      var t = e.tag,
        n;
      if (
        ((n = t !== 3 && t !== 27) &&
          ((n = t === 5) &&
            ((n = e.type),
            (n =
              n === `form` || n === `button` || pp(e.type, e.memoizedProps))),
          (n = !n)),
        n && F && fa(e),
        ma(e),
        t === 13)
      ) {
        if (((e = e.memoizedState), (e = e === null ? null : e.dehydrated), !e))
          throw Error(i(317));
        F = dm(e);
      } else if (t === 31) {
        if (((e = e.memoizedState), (e = e === null ? null : e.dehydrated), !e))
          throw Error(i(317));
        F = dm(e);
      } else
        t === 27
          ? ((t = F), Sp(e.type) ? ((e = um), (um = null), (F = e)) : (F = t))
          : (F = ca ? lm(e.stateNode.nextSibling) : null);
      return !0;
    }
    function ga() {
      (F = ca = null), (I = !1);
    }
    function _a() {
      var e = la;
      return (
        e !== null &&
          (fd === null ? (fd = e) : fd.push.apply(fd, e), (la = null)),
        e
      );
    }
    function va(e) {
      la === null ? (la = [e]) : la.push(e);
    }
    var ya = Oe(null),
      ba = null,
      xa = null;
    function Sa(e, t, n) {
      O(ya, t._currentValue), (t._currentValue = n);
    }
    function Ca(e) {
      (e._currentValue = ya.current), ke(ya);
    }
    function wa(e, t, n) {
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
    function Ta(e, t, n, r) {
      var a = e.child;
      for (a !== null && (a.return = e); a !== null; ) {
        var o = a.dependencies;
        if (o !== null) {
          var s = a.child;
          o = o.firstContext;
          a: for (; o !== null; ) {
            var c = o;
            o = a;
            for (var l = 0; l < t.length; l++)
              if (c.context === t[l]) {
                (o.lanes |= n),
                  (c = o.alternate),
                  c !== null && (c.lanes |= n),
                  wa(o.return, n, e),
                  r || (s = null);
                break a;
              }
            o = c.next;
          }
        } else if (a.tag === 18) {
          if (((s = a.return), s === null)) throw Error(i(341));
          (s.lanes |= n),
            (o = s.alternate),
            o !== null && (o.lanes |= n),
            wa(s, n, e),
            (s = null);
        } else
          a.tag === 13 &&
          a.memoizedState !== null &&
          a.memoizedState.dehydrated === null
            ? ((a.lanes |= n),
              (s = a.alternate),
              s !== null && (s.lanes |= n),
              wa(a.return, n, e),
              (s = a.child),
              (s = s === null ? null : s.sibling))
            : (s = a.child);
        if (s !== null) s.return = a;
        else
          for (s = a; s !== null; ) {
            if (s === e) {
              s = null;
              break;
            }
            if (((a = s.sibling), a !== null)) {
              (a.return = s.return), (s = a);
              break;
            }
            s = s.return;
          }
        a = s;
      }
    }
    function Ea(e, t, n, r) {
      e = null;
      for (var a = t, o = !1; a !== null; ) {
        if (!o) {
          if (a.flags & 524288) o = !0;
          else if (a.flags & 262144) break;
        }
        if (a.tag === 10) {
          var s = a.alternate;
          if (s === null) throw Error(i(387));
          if (((s = s.memoizedProps), s !== null)) {
            var c = a.type;
            Kr(a.pendingProps.value, s.value) ||
              (e === null ? (e = [c]) : e.push(c));
          }
        } else if (a === A.current) {
          if (((s = a.alternate), s === null)) throw Error(i(387));
          s.memoizedState.memoizedState !== a.memoizedState.memoizedState &&
            (e === null ? (e = [sh]) : e.push(sh));
        }
        a = a.return;
      }
      return e !== null && Ta(t, e, n, r), (t.flags |= 262144), e !== null;
    }
    function Da(e) {
      for (e = e.firstContext; e !== null; ) {
        if (!Kr(e.context._currentValue, e.memoizedValue)) return !0;
        e = e.next;
      }
      return !1;
    }
    function Oa(e) {
      (ba = e),
        (xa = null),
        (e = e.dependencies),
        e !== null && (e.firstContext = null);
    }
    function L(e) {
      return Aa(ba, e);
    }
    function ka(e, t) {
      return ba === null && Oa(e), Aa(e, t);
    }
    function Aa(e, t) {
      var n = t._currentValue;
      if (((t = { context: t, memoizedValue: n, next: null }), xa === null)) {
        if (e === null) throw Error(i(308));
        (xa = t),
          (e.dependencies = { lanes: 0, firstContext: t }),
          (e.flags |= 524288);
      } else xa = xa.next = t;
      return n;
    }
    var ja =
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
      Ma = t.unstable_scheduleCallback,
      Na = t.unstable_NormalPriority,
      Pa = {
        $$typeof: T,
        Consumer: null,
        Provider: null,
        _currentValue: null,
        _currentValue2: null,
        _threadCount: 0,
      };
    function Fa() {
      return { controller: new ja(), data: new Map(), refCount: 0 };
    }
    function Ia(e) {
      e.refCount--,
        e.refCount === 0 &&
          Ma(Na, function () {
            e.controller.abort();
          });
    }
    function La(e, t) {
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
    var Ra = null;
    function za(e) {
      var t = e.transitionTypes;
      return (e.transitionTypes = null), t;
    }
    var Ba = null,
      Va = 0,
      Ha = 0,
      Ua = null;
    function Wa(e, t) {
      if (Ba === null) {
        var n = (Ba = []);
        (Va = 0),
          (Ha = Pf()),
          (Ua = {
            status: `pending`,
            value: void 0,
            then: function (e) {
              n.push(e);
            },
          });
      }
      return Va++, t.then(Ga, Ga), t;
    }
    function Ga() {
      if (--Va === 0 && ((Ra = null), Ba !== null)) {
        Ua !== null && (Ua.status = `fulfilled`);
        var e = Ba;
        (Ba = null), (Ha = 0), (Ua = null);
        for (var t = 0; t < e.length; t++) (0, e[t])();
      }
    }
    function Ka(e, t) {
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
    var qa = E.S;
    E.S = function (e, t) {
      if (
        ((hd = Je()),
        typeof t == `object` && t && typeof t.then == `function` && Wa(e, t),
        Ra !== null)
      )
        for (var n = bf; n !== null; ) La(n, Ra), (n = n.next);
      if (((n = e.types), n !== null)) {
        for (var r = bf; r !== null; ) La(r, n), (r = r.next);
        if (Ha !== 0) {
          (r = Ra), r === null && (r = Ra = []);
          for (var i = 0; i < n.length; i++) {
            var a = n[i];
            r.indexOf(a) === -1 && r.push(a);
          }
        }
      }
      qa !== null && qa(e, t);
    };
    var Ja = Oe(null);
    function Ya() {
      var e = Ja.current;
      return e === null ? q.pooledCache : e;
    }
    function Xa(e, t) {
      t === null ? O(Ja, Ja.current) : O(Ja, t.pool);
    }
    function Za() {
      var e = Ya();
      return e === null ? null : { parent: Pa._currentValue, pool: e };
    }
    var Qa = Error(i(460)),
      $a = Error(i(474)),
      eo = Error(i(542)),
      to = { then: function () {} };
    function no(e) {
      return (e = e.status), e === `fulfilled` || e === `rejected`;
    }
    function ro(e, t, n) {
      switch (
        ((n = e[n]),
        n === void 0 ? e.push(t) : n !== t && (t.then(Cn, Cn), (t = n)),
        t.status)
      ) {
        case `fulfilled`:
          return t.value;
        case `rejected`:
          throw (
            ((e = t.reason),
            so(e),
            e === void 0 && !(`reason` in t) ? Error(i(600)) : e)
          );
        default:
          if (typeof t.status == `string`) t.then(Cn, Cn);
          else {
            if (((e = q), e !== null && 100 < e.shellSuspendCounter))
              throw Error(i(482));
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
              throw ((e = t.reason), so(e), e);
          }
          throw ((ao = t), Qa);
      }
    }
    function io(e) {
      try {
        var t = e._init;
        return t(e._payload);
      } catch (e) {
        throw typeof e == `object` && e && typeof e.then == `function`
          ? ((ao = e), Qa)
          : e;
      }
    }
    var ao = null;
    function oo() {
      if (ao === null) throw Error(i(459));
      var e = ao;
      return (ao = null), e;
    }
    function so(e) {
      if (e === Qa || e === eo) throw Error(i(483));
    }
    var co = null,
      lo = 0;
    function uo(e) {
      var t = lo;
      return (lo += 1), co === null && (co = []), ro(co, e, t);
    }
    function fo(e, t) {
      (t = t.props.ref), (e.ref = t === void 0 ? null : t);
    }
    function po(e, t) {
      throw t.$$typeof === re
        ? Error(i(525))
        : ((e = Object.prototype.toString.call(t)),
          Error(
            i(
              31,
              e === `[object Object]`
                ? `object with keys {` + Object.keys(t).join(`, `) + `}`
                : e
            )
          ));
    }
    function mo(e) {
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
      function a(e, t) {
        return (e = zi(e, t)), (e.index = 0), (e.sibling = null), e;
      }
      function o(t, n, r) {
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
      function s(t) {
        return e && t.alternate === null && (t.flags |= 134217730), t;
      }
      function c(e, t, n, r) {
        return t === null || t.tag !== 6
          ? ((t = Ui(n, e.mode, r)), (t.return = e), t)
          : ((t = a(t, n)), (t.return = e), t);
      }
      function l(e, t, n, r) {
        var i = n.type;
        return i === oe
          ? ((e = d(e, t, n.props.children, r, n.key)), fo(e, n), e)
          : t !== null &&
            (t.elementType === i ||
              (typeof i == `object` &&
                i &&
                i.$$typeof === me &&
                io(i) === t.type))
          ? ((t = a(t, n.props)), fo(t, n), (t.return = e), t)
          : ((t = Vi(n.type, n.key, n.props, null, e.mode, r)),
            fo(t, n),
            (t.return = e),
            t);
      }
      function u(e, t, n, r) {
        return t === null ||
          t.tag !== 4 ||
          t.stateNode.containerInfo !== n.containerInfo ||
          t.stateNode.implementation !== n.implementation
          ? ((t = Gi(n, e.mode, r)), (t.return = e), t)
          : ((t = a(t, n.children || [])), (t.return = e), t);
      }
      function d(e, t, n, r, i) {
        return t === null || t.tag !== 7
          ? ((t = Hi(n, e.mode, r, i)), (t.return = e), t)
          : ((t = a(t, n)), (t.return = e), t);
      }
      function f(e, t, n) {
        if (
          (typeof t == `string` && t !== ``) ||
          typeof t == `number` ||
          typeof t == `bigint`
        )
          return (t = Ui(`` + t, e.mode, n)), (t.return = e), t;
        if (typeof t == `object` && t) {
          switch (t.$$typeof) {
            case ie:
              return (
                (n = Vi(t.type, t.key, t.props, null, e.mode, n)),
                fo(n, t),
                (n.return = e),
                n
              );
            case ae:
              return (t = Gi(t, e.mode, n)), (t.return = e), t;
            case me:
              return (t = io(t)), f(e, t, n);
          }
          if (we(t) || xe(t))
            return (t = Hi(t, e.mode, n, null)), (t.return = e), t;
          if (typeof t.then == `function`) return f(e, uo(t), n);
          if (t.$$typeof === T) return f(e, ka(e, t), n);
          po(e, t);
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
            case ie:
              return n.key === i ? l(e, t, n, r) : null;
            case ae:
              return n.key === i ? u(e, t, n, r) : null;
            case me:
              return (n = io(n)), p(e, t, n, r);
          }
          if (we(n) || xe(n)) return i === null ? d(e, t, n, r, null) : null;
          if (typeof n.then == `function`) return p(e, t, uo(n), r);
          if (n.$$typeof === T) return p(e, t, ka(e, n), r);
          po(e, n);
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
            case ie:
              return (
                (e = e.get(r.key === null ? n : r.key) || null), l(t, e, r, i)
              );
            case ae:
              return (
                (e = e.get(r.key === null ? n : r.key) || null), u(t, e, r, i)
              );
            case me:
              return (r = io(r)), m(e, t, n, r, i);
          }
          if (we(r) || xe(r))
            return (e = e.get(n) || null), d(t, e, r, i, null);
          if (typeof r.then == `function`) return m(e, t, n, uo(r), i);
          if (r.$$typeof === T) return m(e, t, n, ka(t, r), i);
          po(t, r);
        }
        return null;
      }
      function h(i, a, s, c) {
        for (
          var l = null, u = null, d = a, h = (a = 0), g = null;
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
            (a = o(_, a, h)),
            u === null ? (l = _) : (u.sibling = _),
            (u = _),
            (d = g);
        }
        if (h === s.length) return n(i, d), I && ra(i, h), l;
        if (d === null) {
          for (; h < s.length; h++)
            (d = f(i, s[h], c)),
              d !== null &&
                ((a = o(d, a, h)),
                u === null ? (l = d) : (u.sibling = d),
                (u = d));
          return I && ra(i, h), l;
        }
        for (d = r(d); h < s.length; h++)
          (g = m(d, i, h, s[h], c)),
            g !== null &&
              (e &&
                ((_ = g.alternate),
                _ !== null && d.delete(_.key === null ? h : _.key)),
              (a = o(g, a, h)),
              u === null ? (l = g) : (u.sibling = g),
              (u = g));
        return (
          e &&
            d.forEach(function (e) {
              return t(i, e);
            }),
          I && ra(i, h),
          l
        );
      }
      function g(a, s, c, l) {
        if (c == null) throw Error(i(151));
        for (
          var u = null, d = null, h = s, g = (s = 0), _ = null, v = c.next();
          h !== null && !v.done;
          g++, v = c.next()
        ) {
          h.index > g ? ((_ = h), (h = null)) : (_ = h.sibling);
          var y = p(a, h, v.value, l);
          if (y === null) {
            h === null && (h = _);
            break;
          }
          e && h && y.alternate === null && t(a, h),
            (s = o(y, s, g)),
            d === null ? (u = y) : (d.sibling = y),
            (d = y),
            (h = _);
        }
        if (v.done) return n(a, h), I && ra(a, g), u;
        if (h === null) {
          for (; !v.done; g++, v = c.next())
            (v = f(a, v.value, l)),
              v !== null &&
                ((s = o(v, s, g)),
                d === null ? (u = v) : (d.sibling = v),
                (d = v));
          return I && ra(a, g), u;
        }
        for (h = r(h); !v.done; g++, v = c.next())
          (v = m(h, a, g, v.value, l)),
            v !== null &&
              (e &&
                ((_ = v.alternate),
                _ !== null && h.delete(_.key === null ? g : _.key)),
              (s = o(v, s, g)),
              d === null ? (u = v) : (d.sibling = v),
              (d = v));
        return (
          e &&
            h.forEach(function (e) {
              return t(a, e);
            }),
          I && ra(a, g),
          u
        );
      }
      function _(e, r, o, c) {
        if (
          (typeof o == `object` &&
            o &&
            o.type === oe &&
            o.key === null &&
            o.props.ref === void 0 &&
            (o = o.props.children),
          typeof o == `object` && o)
        ) {
          switch (o.$$typeof) {
            case ie:
              a: {
                for (var l = o.key; r !== null; ) {
                  if (r.key === l) {
                    if (((l = o.type), l === oe)) {
                      if (r.tag === 7) {
                        n(e, r.sibling),
                          (c = a(r, o.props.children)),
                          fo(c, o),
                          (c.return = e),
                          (e = c);
                        break a;
                      }
                    } else if (
                      r.elementType === l ||
                      (typeof l == `object` &&
                        l &&
                        l.$$typeof === me &&
                        io(l) === r.type)
                    ) {
                      n(e, r.sibling),
                        (c = a(r, o.props)),
                        fo(c, o),
                        (c.return = e),
                        (e = c);
                      break a;
                    }
                    n(e, r);
                    break;
                  }
                  t(e, r), (r = r.sibling);
                }
                o.type === oe
                  ? ((c = Hi(o.props.children, e.mode, c, o.key)),
                    fo(c, o),
                    (c.return = e),
                    (e = c))
                  : ((c = Vi(o.type, o.key, o.props, null, e.mode, c)),
                    fo(c, o),
                    (c.return = e),
                    (e = c));
              }
              return s(e);
            case ae:
              a: {
                for (l = o.key; r !== null; ) {
                  if (r.key === l) {
                    if (
                      r.tag === 4 &&
                      r.stateNode.containerInfo === o.containerInfo &&
                      r.stateNode.implementation === o.implementation
                    ) {
                      n(e, r.sibling),
                        (c = a(r, o.children || [])),
                        (c.return = e),
                        (e = c);
                      break a;
                    }
                    n(e, r);
                    break;
                  }
                  t(e, r), (r = r.sibling);
                }
                (c = Gi(o, e.mode, c)), (c.return = e), (e = c);
              }
              return s(e);
            case me:
              return (o = io(o)), _(e, r, o, c);
          }
          if (we(o)) return h(e, r, o, c);
          if (xe(o)) {
            if (((l = xe(o)), typeof l != `function`)) throw Error(i(150));
            return (o = l.call(o)), g(e, r, o, c);
          }
          if (typeof o.then == `function`) return _(e, r, uo(o), c);
          if (o.$$typeof === T) return _(e, r, ka(e, o), c);
          po(e, o);
        }
        return (typeof o == `string` && o !== ``) ||
          typeof o == `number` ||
          typeof o == `bigint`
          ? ((o = `` + o),
            r !== null && r.tag === 6
              ? (n(e, r.sibling), (c = a(r, o)), (c.return = e), (e = c))
              : (n(e, r), (c = Ui(o, e.mode, c)), (c.return = e), (e = c)),
            s(e))
          : n(e, r);
      }
      return function (e, t, n, r) {
        try {
          lo = 0;
          var i = _(e, t, n, r);
          return (co = null), i;
        } catch (t) {
          if (t === Qa || t === eo) throw t;
          var a = Li(29, t, null, e.mode);
          return (a.lanes = r), (a.return = e), a;
        }
      };
    }
    var ho = mo(!0),
      go = mo(!1),
      _o = !1;
    function vo(e) {
      e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: { pending: null, lanes: 0, hiddenCallbacks: null },
        callbacks: null,
      };
    }
    function yo(e, t) {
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
    function bo(e) {
      return { lane: e, tag: 0, payload: null, callback: null, next: null };
    }
    function xo(e, t, n) {
      var r = e.updateQueue;
      if (r === null) return null;
      if (((r = r.shared), K & 2)) {
        var i = r.pending;
        return (
          i === null ? (t.next = t) : ((t.next = i.next), (i.next = t)),
          (r.pending = t),
          (t = Pi(e)),
          Ni(e, null, n),
          t
        );
      }
      return Ai(e, r, t, n), Pi(e);
    }
    function So(e, t, n) {
      if (((t = t.updateQueue), t !== null && ((t = t.shared), n & 4194048))) {
        var r = t.lanes;
        (r &= e.pendingLanes), (n |= r), (t.lanes = n), St(e, n);
      }
    }
    function Co(e, t) {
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
    var wo = !1;
    function To() {
      if (wo) {
        var e = Ua;
        if (e !== null) throw e;
      }
    }
    function Eo(e, t, n, r) {
      wo = !1;
      var i = e.updateQueue;
      _o = !1;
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
            f !== 0 && f === Ha && (wo = !0),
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
                  d = w({}, d, f);
                  break a;
                case 2:
                  _o = !0;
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
    function Do(e, t) {
      if (typeof e != `function`) throw Error(i(191, e));
      e.call(t);
    }
    function Oo(e, t) {
      var n = e.callbacks;
      if (n !== null)
        for (e.callbacks = null, e = 0; e < n.length; e++) Do(n[e], t);
    }
    var ko = Oe(null),
      Ao = Oe(0);
    function jo(e, t) {
      (e = id), O(Ao, e), O(ko, t), (id = e | t.baseLanes);
    }
    function Mo() {
      O(Ao, id), O(ko, ko.current);
    }
    function No() {
      (id = Ao.current), ke(ko), ke(Ao);
    }
    var Po = Oe(null),
      Fo = null;
    function Io(e) {
      var t = e.alternate;
      O(Vo, Vo.current & 1),
        O(Po, e),
        Fo === null &&
          (t === null || ko.current !== null || t.memoizedState !== null) &&
          (Fo = e);
    }
    function Lo(e) {
      O(Vo, Vo.current), O(Po, e), Fo === null && (Fo = e);
    }
    function Ro(e) {
      e.tag === 22
        ? (O(Vo, Vo.current), O(Po, e), Fo === null && (Fo = e))
        : zo();
    }
    function zo() {
      O(Vo, Vo.current), O(Po, Po.current);
    }
    function Bo(e) {
      ke(Po), Fo === e && (Fo = null), ke(Vo);
    }
    var Vo = Oe(0);
    function Ho(e, t) {
      O(Po, Po.current), O(Vo, t);
    }
    function Uo(e) {
      ke(Vo), ke(Po), Fo === e && (Fo = null);
    }
    function Wo(e) {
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
    var Go = 0,
      R = null,
      z = null,
      Ko = null,
      qo = !1,
      Jo = !1,
      Yo = !1,
      Xo = 0,
      Zo = 0,
      Qo = null,
      $o = 0;
    function es() {
      throw Error(i(321));
    }
    function ts(e, t) {
      if (t === null) return !1;
      for (var n = 0; n < t.length && n < e.length; n++)
        if (!Kr(e[n], t[n])) return !1;
      return !0;
    }
    function ns(e, t, n, r, i, a) {
      return (
        (Go = a),
        (R = t),
        (t.memoizedState = null),
        (t.updateQueue = null),
        (t.lanes = 0),
        (E.H = e === null || e.memoizedState === null ? yc : bc),
        (Yo = !1),
        (a = n(r, i)),
        (Yo = !1),
        Jo && (a = is(t, n, r, i)),
        rs(e),
        a
      );
    }
    function rs(e) {
      E.H = vc;
      var t = z !== null && z.next !== null;
      if (((Go = 0), (Ko = z = R = null), (qo = !1), (Zo = 0), (Qo = null), t))
        throw Error(i(300));
      e === null ||
        V ||
        ((e = e.dependencies), e !== null && Da(e) && (V = !0));
    }
    function is(e, t, n, r) {
      R = e;
      var a = 0;
      do {
        if ((Jo && (Qo = null), (Zo = 0), (Jo = !1), 25 <= a))
          throw Error(i(301));
        if (((a += 1), (Ko = z = null), e.updateQueue != null)) {
          var o = e.updateQueue;
          (o.lastEffect = null),
            (o.events = null),
            (o.stores = null),
            o.memoCache != null && (o.memoCache.index = 0);
        }
        (E.H = xc), (o = t(n, r));
      } while (Jo);
      return o;
    }
    function as() {
      var e = E.H,
        t = e.useState()[0];
      return (
        (t = typeof t.then == `function` ? fs(t) : t),
        (e = e.useState()[0]),
        (z === null ? null : z.memoizedState) !== e && (R.flags |= 1024),
        t
      );
    }
    function os() {
      var e = Xo !== 0;
      return (Xo = 0), e;
    }
    function ss(e, t, n) {
      (t.updateQueue = e.updateQueue), (t.flags &= -2053), (e.lanes &= ~n);
    }
    function cs(e) {
      if (qo) {
        for (e = e.memoizedState; e !== null; ) {
          var t = e.queue;
          t !== null && (t.pending = null), (e = e.next);
        }
        qo = !1;
      }
      (Go = 0), (Ko = z = R = null), (Jo = !1), (Zo = Xo = 0), (Qo = null);
    }
    function ls() {
      var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null,
      };
      return Ko === null ? (R.memoizedState = Ko = e) : (Ko = Ko.next = e), Ko;
    }
    function us() {
      if (z === null) {
        var e = R.alternate;
        e = e === null ? null : e.memoizedState;
      } else e = z.next;
      var t = Ko === null ? R.memoizedState : Ko.next;
      if (t !== null) (Ko = t), (z = e);
      else {
        if (e === null)
          throw R.alternate === null ? Error(i(467)) : Error(i(310));
        (z = e),
          (e = {
            memoizedState: z.memoizedState,
            baseState: z.baseState,
            baseQueue: z.baseQueue,
            queue: z.queue,
            next: null,
          }),
          Ko === null ? (R.memoizedState = Ko = e) : (Ko = Ko.next = e);
      }
      return Ko;
    }
    function ds() {
      return { lastEffect: null, events: null, stores: null, memoCache: null };
    }
    function fs(e) {
      var t = Zo;
      return (
        (Zo += 1),
        Qo === null && (Qo = []),
        (e = ro(Qo, e, t)),
        (t = R),
        (Ko === null ? t.memoizedState : Ko.next) === null &&
          ((t = t.alternate),
          (E.H = t === null || t.memoizedState === null ? yc : bc)),
        e
      );
    }
    function ps(e) {
      if (typeof e == `object` && e) {
        if (typeof e.then == `function`) return fs(e);
        if (e.$$typeof === ye) return;
        if (e.$$typeof === T) return L(e);
      }
      throw Error(i(438, String(e)));
    }
    function ms(e) {
      var t = null,
        n = R.updateQueue;
      if ((n !== null && (t = n.memoCache), t == null)) {
        var r = R.alternate;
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
        n === null && ((n = ds()), (R.updateQueue = n)),
        (n.memoCache = t),
        (n = t.data[t.index]),
        n === void 0)
      )
        for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = _e;
      return t.index++, n;
    }
    function hs(e, t) {
      return typeof t == `function` ? t(e) : t;
    }
    function gs(e) {
      return _s(us(), z, e);
    }
    function _s(e, t, n) {
      var r = e.queue;
      if (r === null) throw Error(i(311));
      r.lastRenderedReducer = n;
      var a = e.baseQueue,
        o = r.pending;
      if (o !== null) {
        if (a !== null) {
          var s = a.next;
          (a.next = o.next), (o.next = s);
        }
        (t.baseQueue = a = o), (r.pending = null);
      }
      if (((o = e.baseState), a === null)) e.memoizedState = o;
      else {
        t = a.next;
        var c = (s = null),
          l = null,
          u = t,
          d = !1;
        do {
          var f = u.lane & -536870913;
          if (f === u.lane ? (Go & f) === f : (Y & f) === f) {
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
                f === Ha && (d = !0);
            else if ((Go & p) === p) {
              (u = u.next), p === Ha && (d = !0);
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
                l === null ? ((c = l = f), (s = o)) : (l = l.next = f),
                (R.lanes |= p),
                (od |= p);
            (f = u.action),
              Yo && n(o, f),
              (o = u.hasEagerState ? u.eagerState : n(o, f));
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
              l === null ? ((c = l = p), (s = o)) : (l = l.next = p),
              (R.lanes |= f),
              (od |= f);
          u = u.next;
        } while (u !== null && u !== t);
        if (
          (l === null ? (s = o) : (l.next = c),
          !Kr(o, e.memoizedState) && ((V = !0), d && ((n = Ua), n !== null)))
        )
          throw n;
        (e.memoizedState = o),
          (e.baseState = s),
          (e.baseQueue = l),
          (r.lastRenderedState = o);
      }
      return a === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
    }
    function vs(e) {
      var t = us(),
        n = t.queue;
      if (n === null) throw Error(i(311));
      n.lastRenderedReducer = e;
      var r = n.dispatch,
        a = n.pending,
        o = t.memoizedState;
      if (a !== null) {
        n.pending = null;
        var s = (a = a.next);
        do (o = e(o, s.action)), (s = s.next);
        while (s !== a);
        Kr(o, t.memoizedState) || (V = !0),
          (t.memoizedState = o),
          t.baseQueue === null && (t.baseState = o),
          (n.lastRenderedState = o);
      }
      return [o, r];
    }
    function ys(e, t, n) {
      var r = R,
        a = us(),
        o = I;
      if (o) {
        if (n === void 0) throw Error(i(407));
        n = n();
      } else n = t();
      var s = !Kr((z || a).memoizedState, n);
      if (
        (s && ((a.memoizedState = n), (V = !0)),
        (a = a.queue),
        Ws(Ss.bind(null, r, a, e), [e]),
        (e =
          a.getSnapshot !== t ||
          s ||
          (Ko !== null && !!(Ko.memoizedState.tag & 1))),
        zs(e ? 9 : 8, { destroy: void 0 }, xs.bind(null, r, a, n, t), null),
        e)
      ) {
        if (((r.flags |= 2048), q === null)) throw Error(i(349));
        o || Go & 127 || bs(r, t, n);
      }
      return n;
    }
    function bs(e, t, n) {
      (e.flags |= 16384),
        (e = { getSnapshot: t, value: n }),
        (t = R.updateQueue),
        t === null
          ? ((t = ds()), (R.updateQueue = t), (t.stores = [e]))
          : ((n = t.stores), n === null ? (t.stores = [e]) : n.push(e));
    }
    function xs(e, t, n, r) {
      (t.value = n), (t.getSnapshot = r), Cs(t) && ws(e);
    }
    function Ss(e, t, n) {
      return n(function () {
        Cs(t) && ws(e);
      });
    }
    function Cs(e) {
      var t = e.getSnapshot;
      e = e.value;
      try {
        var n = t();
        return !Kr(e, n);
      } catch {
        return !0;
      }
    }
    function ws(e) {
      var t = Mi(e, 2);
      t !== null && Pd(t, e, 2);
    }
    function Ts(e) {
      var t = ls();
      if (typeof e == `function`) {
        var n = e;
        if (((e = n()), Yo)) {
          it(!0);
          try {
            n();
          } finally {
            it(!1);
          }
        }
      }
      return (
        (t.memoizedState = t.baseState = e),
        (t.queue = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: hs,
          lastRenderedState: e,
        }),
        t
      );
    }
    function Es(e, t, n, r) {
      return (e.baseState = n), _s(e, z, typeof r == `function` ? r : hs);
    }
    function Ds(e, t, n, r, a) {
      if (hc(e)) throw Error(i(485));
      if (((e = t.action), e !== null)) {
        var o = {
          payload: a,
          action: e,
          next: null,
          isTransition: !0,
          status: `pending`,
          value: null,
          reason: null,
          listeners: [],
          then: function (e) {
            o.listeners.push(e);
          },
        };
        E.T === null ? (o.isTransition = !1) : n(!0),
          r(o),
          (n = t.pending),
          n === null
            ? ((o.next = t.pending = o), Os(t, o))
            : ((o.next = n.next), (t.pending = n.next = o));
      }
    }
    function Os(e, t) {
      var n = t.action,
        r = t.payload,
        i = e.state;
      if (t.isTransition) {
        var a = E.T,
          o = {};
        (o.types = a === null ? null : a.types), (E.T = o);
        try {
          var s = n(i, r),
            c = E.S;
          c !== null && c(o, s), ks(e, t, s);
        } catch (n) {
          js(e, t, n);
        } finally {
          a !== null && o.types !== null && (a.types = o.types), (E.T = a);
        }
      } else
        try {
          (a = n(i, r)), ks(e, t, a);
        } catch (n) {
          js(e, t, n);
        }
    }
    function ks(e, t, n) {
      typeof n == `object` && n && typeof n.then == `function`
        ? n.then(
            function (n) {
              As(e, t, n);
            },
            function (n) {
              return js(e, t, n);
            }
          )
        : As(e, t, n);
    }
    function As(e, t, n) {
      (t.status = `fulfilled`),
        (t.value = n),
        Ms(t),
        (e.state = n),
        (t = e.pending),
        t !== null &&
          ((n = t.next),
          n === t
            ? (e.pending = null)
            : ((n = n.next), (t.next = n), Os(e, n)));
    }
    function js(e, t, n) {
      var r = e.pending;
      if (((e.pending = null), r !== null)) {
        r = r.next;
        do (t.status = `rejected`), (t.reason = n), Ms(t), (t = t.next);
        while (t !== r);
      }
      e.action = null;
    }
    function Ms(e) {
      e = e.listeners;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
    function Ns(e, t) {
      return t;
    }
    function Ps(e, t) {
      if (I) {
        var n = q.formState;
        if (n !== null) {
          a: {
            var r = R;
            if (I) {
              if (F) {
                b: {
                  for (var i = F, a = ua; i.nodeType !== 8; )
                    if (!a || ((i = lm(i.nextSibling)), i === null)) {
                      i = null;
                      break b;
                    }
                  (a = i.data), (i = a === `F!` || a === `F` ? i : null);
                }
                if (i) {
                  (F = lm(i.nextSibling)), (r = i.data === `F!`);
                  break a;
                }
              }
              fa(r);
            }
            r = !1;
          }
          r && (t = n[0]);
        }
      }
      return (
        (n = ls()),
        (n.memoizedState = n.baseState = t),
        (r = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Ns,
          lastRenderedState: t,
        }),
        (n.queue = r),
        (n = fc.bind(null, R, r)),
        (r.dispatch = n),
        (r = Ts(!1)),
        (a = mc.bind(null, R, !1, r.queue)),
        (r = ls()),
        (i = { state: t, dispatch: null, action: e, pending: null }),
        (r.queue = i),
        (n = Ds.bind(null, R, i, a, n)),
        (i.dispatch = n),
        (r.memoizedState = e),
        [t, n, !1]
      );
    }
    function Fs(e) {
      return Is(us(), z, e);
    }
    function Is(e, t, n) {
      if (
        ((t = _s(e, t, Ns)[0]),
        (e = gs(hs)[0]),
        typeof t == `object` && t && typeof t.then == `function`)
      )
        try {
          var r = fs(t);
        } catch (e) {
          throw e === Qa ? eo : e;
        }
      else r = t;
      t = us();
      var i = t.queue,
        a = i.dispatch;
      return (
        n !== t.memoizedState &&
          ((R.flags |= 2048),
          zs(9, { destroy: void 0 }, Ls.bind(null, i, n), null)),
        [r, a, e]
      );
    }
    function Ls(e, t) {
      e.action = t;
    }
    function Rs(e) {
      var t = us(),
        n = z;
      if (n !== null) return Is(t, n, e);
      us(), (t = t.memoizedState), (n = us());
      var r = n.queue.dispatch;
      return (n.memoizedState = e), [t, r, !1];
    }
    function zs(e, t, n, r) {
      return (
        (e = { tag: e, create: n, deps: r, inst: t, next: null }),
        (t = R.updateQueue),
        t === null && ((t = ds()), (R.updateQueue = t)),
        (n = t.lastEffect),
        n === null
          ? (t.lastEffect = e.next = e)
          : ((r = n.next), (n.next = e), (e.next = r), (t.lastEffect = e)),
        e
      );
    }
    function Bs() {
      return us().memoizedState;
    }
    function Vs(e, t, n, r) {
      var i = ls();
      (R.flags |= e),
        (i.memoizedState = zs(
          1 | t,
          { destroy: void 0 },
          n,
          r === void 0 ? null : r
        ));
    }
    function Hs(e, t, n, r) {
      var i = us();
      r = r === void 0 ? null : r;
      var a = i.memoizedState.inst;
      z !== null && r !== null && ts(r, z.memoizedState.deps)
        ? (i.memoizedState = zs(t, a, n, r))
        : ((R.flags |= e), (i.memoizedState = zs(1 | t, a, n, r)));
    }
    function Us(e, t) {
      Vs(8390656, 8, e, t);
    }
    function Ws(e, t) {
      Hs(2048, 8, e, t);
    }
    function Gs(e) {
      R.flags |= 4;
      var t = R.updateQueue;
      if (t === null) (t = ds()), (R.updateQueue = t), (t.events = [e]);
      else {
        var n = t.events;
        n === null ? (t.events = [e]) : n.push(e);
      }
    }
    function Ks(e) {
      var t = us().memoizedState;
      return (
        Gs({ ref: t, nextImpl: e }),
        function () {
          if (K & 2) throw Error(i(440));
          return t.impl.apply(void 0, arguments);
        }
      );
    }
    function qs(e, t) {
      return Hs(4, 2, e, t);
    }
    function Js(e, t) {
      return Hs(4, 4, e, t);
    }
    function Ys(e, t) {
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
    function Xs(e, t, n) {
      (n = n == null ? null : n.concat([e])), Hs(4, 4, Ys.bind(null, t, e), n);
    }
    function Zs() {}
    function Qs(e, t) {
      var n = us();
      t = t === void 0 ? null : t;
      var r = n.memoizedState;
      return t !== null && ts(t, r[1]) ? r[0] : ((n.memoizedState = [e, t]), e);
    }
    function $s(e, t) {
      var n = us();
      t = t === void 0 ? null : t;
      var r = n.memoizedState;
      if (t !== null && ts(t, r[1])) return r[0];
      if (((r = e()), Yo)) {
        it(!0);
        try {
          e();
        } finally {
          it(!1);
        }
      }
      return (n.memoizedState = [r, t]), r;
    }
    function ec(e, t, n) {
      return n === void 0 || (Go & 1073741824 && !(Y & 261930))
        ? (e.memoizedState = t)
        : ((e.memoizedState = n), (e = Md()), (R.lanes |= e), (od |= e), n);
    }
    function tc(e, t, n, r) {
      return Kr(n, t)
        ? n
        : ko.current === null
        ? !(Go & 106) || (Go & 1073741824 && !(Y & 261930))
          ? ((V = !0), (e.memoizedState = n))
          : ((e = Md()), (R.lanes |= e), (od |= e), t)
        : ((e = ec(e, n, r)), Kr(e, t) || (V = !0), e);
    }
    function nc(e, t, n, r, i) {
      var a = D.p;
      D.p = a !== 0 && 8 > a ? a : 8;
      var o = E.T,
        s = {};
      (s.types = o === null ? null : o.types), (E.T = s), mc(e, !1, t, n);
      try {
        var c = i(),
          l = E.S;
        l !== null && l(s, c),
          typeof c == `object` && c && typeof c.then == `function`
            ? pc(e, t, Ka(c, r), jd(e))
            : pc(e, t, r, jd(e));
      } catch (n) {
        pc(e, t, { then: function () {}, status: `rejected`, reason: n }, jd());
      } finally {
        (D.p = a),
          o !== null && s.types !== null && (o.types = s.types),
          (E.T = o);
      }
    }
    function rc() {}
    function ic(e, t, n, r) {
      if (e.tag !== 5) throw Error(i(476));
      var a = ac(e).queue;
      nc(
        e,
        a,
        t,
        Te,
        n === null
          ? rc
          : function () {
              return oc(e), n(r);
            }
      );
    }
    function ac(e) {
      var t = e.memoizedState;
      if (t !== null) return t;
      t = {
        memoizedState: Te,
        baseState: Te,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: hs,
          lastRenderedState: Te,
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
            lastRenderedReducer: hs,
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
    function oc(e) {
      var t = ac(e);
      t.next === null && (t = e.alternate.memoizedState),
        pc(e, t.next.queue, {}, jd());
    }
    function sc() {
      return L(sh);
    }
    function cc() {
      return us().memoizedState;
    }
    function lc() {
      return us().memoizedState;
    }
    function uc(e) {
      for (var t = e.return; t !== null; ) {
        switch (t.tag) {
          case 24:
          case 3:
            var n = jd();
            e = bo(n);
            var r = xo(t, e, n);
            r !== null && (Pd(r, t, n), So(r, t, n)),
              (t = { cache: Fa() }),
              (e.payload = t);
            return;
        }
        t = t.return;
      }
    }
    function dc(e, t, n) {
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
        hc(e)
          ? gc(t, n)
          : ((n = ji(e, t, n, r)), n !== null && (Pd(n, e, r), _c(n, t, r)));
    }
    function fc(e, t, n) {
      pc(e, t, n, jd());
    }
    function pc(e, t, n, r) {
      var i = {
        lane: r,
        revertLane: 0,
        gesture: null,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      };
      if (hc(e)) gc(t, i);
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
            if (((i.hasEagerState = !0), (i.eagerState = s), Kr(s, o)))
              return Ai(e, t, i, 0), q === null && ki(), !1;
          } catch {}
        if (((n = ji(e, t, i, r)), n !== null))
          return Pd(n, e, r), _c(n, t, r), !0;
      }
      return !1;
    }
    function mc(e, t, n, r) {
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
        hc(e))
      ) {
        if (t) throw Error(i(479));
      } else (t = ji(e, n, r, 2)), t !== null && Pd(t, e, 2);
    }
    function hc(e) {
      var t = e.alternate;
      return e === R || (t !== null && t === R);
    }
    function gc(e, t) {
      Jo = qo = !0;
      var n = e.pending;
      n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
        (e.pending = t);
    }
    function _c(e, t, n) {
      if (n & 4194048) {
        var r = t.lanes;
        (r &= e.pendingLanes), (n |= r), (t.lanes = n), St(e, n);
      }
    }
    var vc = {
        readContext: L,
        use: ps,
        useCallback: es,
        useContext: es,
        useEffect: es,
        useImperativeHandle: es,
        useLayoutEffect: es,
        useInsertionEffect: es,
        useMemo: es,
        useReducer: es,
        useRef: es,
        useState: es,
        useDebugValue: es,
        useDeferredValue: es,
        useTransition: es,
        useSyncExternalStore: es,
        useId: es,
        useHostTransitionStatus: es,
        useFormState: es,
        useActionState: es,
        useOptimistic: es,
        useMemoCache: es,
        useCacheRefresh: es,
        useEffectEvent: es,
      },
      yc = {
        readContext: L,
        use: ps,
        useCallback: function (e, t) {
          return (ls().memoizedState = [e, t === void 0 ? null : t]), e;
        },
        useContext: L,
        useEffect: Us,
        useImperativeHandle: function (e, t, n) {
          (n = n == null ? null : n.concat([e])),
            Vs(4194308, 4, Ys.bind(null, t, e), n);
        },
        useLayoutEffect: function (e, t) {
          return Vs(4194308, 4, e, t);
        },
        useInsertionEffect: function (e, t) {
          Vs(4, 2, e, t);
        },
        useMemo: function (e, t) {
          var n = ls();
          t = t === void 0 ? null : t;
          var r = e();
          if (Yo) {
            it(!0);
            try {
              e();
            } finally {
              it(!1);
            }
          }
          return (n.memoizedState = [r, t]), r;
        },
        useReducer: function (e, t, n) {
          var r = ls();
          if (n !== void 0) {
            var i = n(t);
            if (Yo) {
              it(!0);
              try {
                n(t);
              } finally {
                it(!1);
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
            (e = e.dispatch = dc.bind(null, R, e)),
            [r.memoizedState, e]
          );
        },
        useRef: function (e) {
          var t = ls();
          return (e = { current: e }), (t.memoizedState = e);
        },
        useState: function (e) {
          e = Ts(e);
          var t = e.queue,
            n = fc.bind(null, R, t);
          return (t.dispatch = n), [e.memoizedState, n];
        },
        useDebugValue: Zs,
        useDeferredValue: function (e, t) {
          return ec(ls(), e, t);
        },
        useTransition: function () {
          var e = Ts(!1);
          return (
            (e = nc.bind(null, R, e.queue, !0, !1)),
            (ls().memoizedState = e),
            [!1, e]
          );
        },
        useSyncExternalStore: function (e, t, n) {
          var r = R,
            a = ls();
          if (I) {
            if (n === void 0) throw Error(i(407));
            n = n();
          } else {
            if (((n = t()), q === null)) throw Error(i(349));
            Y & 127 || bs(r, t, n);
          }
          a.memoizedState = n;
          var o = { value: n, getSnapshot: t };
          return (
            (a.queue = o),
            Us(Ss.bind(null, r, o, e), [e]),
            (r.flags |= 2048),
            zs(9, { destroy: void 0 }, xs.bind(null, r, o, n, t), null),
            n
          );
        },
        useId: function () {
          var e = ls(),
            t = q.identifierPrefix;
          if (I) {
            var n = na,
              r = ta;
            (n = (r & ~(1 << (32 - at(r) - 1))).toString(32) + n),
              (t = `_` + t + `R_` + n),
              (n = Xo++),
              0 < n && (t += `H` + n.toString(32)),
              (t += `_`);
          } else (n = $o++), (t = `_` + t + `r_` + n.toString(32) + `_`);
          return (e.memoizedState = t);
        },
        useHostTransitionStatus: sc,
        useFormState: Ps,
        useActionState: Ps,
        useOptimistic: function (e) {
          var t = ls();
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
            (t = mc.bind(null, R, !0, n)),
            (n.dispatch = t),
            [e, t]
          );
        },
        useMemoCache: ms,
        useCacheRefresh: function () {
          return (ls().memoizedState = uc.bind(null, R));
        },
        useEffectEvent: function (e) {
          var t = ls(),
            n = { impl: e };
          return (
            (t.memoizedState = n),
            function () {
              if (K & 2) throw Error(i(440));
              return n.impl.apply(void 0, arguments);
            }
          );
        },
      },
      bc = {
        readContext: L,
        use: ps,
        useCallback: Qs,
        useContext: L,
        useEffect: Ws,
        useImperativeHandle: Xs,
        useInsertionEffect: qs,
        useLayoutEffect: Js,
        useMemo: $s,
        useReducer: gs,
        useRef: Bs,
        useState: function () {
          return gs(hs);
        },
        useDebugValue: Zs,
        useDeferredValue: function (e, t) {
          return tc(us(), z.memoizedState, e, t);
        },
        useTransition: function () {
          var e = gs(hs)[0],
            t = us().memoizedState;
          return [typeof e == `boolean` ? e : fs(e), t];
        },
        useSyncExternalStore: ys,
        useId: cc,
        useHostTransitionStatus: sc,
        useFormState: Fs,
        useActionState: Fs,
        useOptimistic: function (e, t) {
          return Es(us(), z, e, t);
        },
        useMemoCache: ms,
        useCacheRefresh: lc,
        useEffectEvent: Ks,
      },
      xc = {
        readContext: L,
        use: ps,
        useCallback: Qs,
        useContext: L,
        useEffect: Ws,
        useImperativeHandle: Xs,
        useInsertionEffect: qs,
        useLayoutEffect: Js,
        useMemo: $s,
        useReducer: vs,
        useRef: Bs,
        useState: function () {
          return vs(hs);
        },
        useDebugValue: Zs,
        useDeferredValue: function (e, t) {
          var n = us();
          return z === null ? ec(n, e, t) : tc(n, z.memoizedState, e, t);
        },
        useTransition: function () {
          var e = vs(hs)[0],
            t = us().memoizedState;
          return [typeof e == `boolean` ? e : fs(e), t];
        },
        useSyncExternalStore: ys,
        useId: cc,
        useHostTransitionStatus: sc,
        useFormState: Rs,
        useActionState: Rs,
        useOptimistic: function (e, t) {
          var n = us();
          return z === null
            ? ((n.baseState = e), [e, n.queue.dispatch])
            : Es(n, z, e, t);
        },
        useMemoCache: ms,
        useCacheRefresh: lc,
        useEffectEvent: Ks,
      };
    function Sc(e, t, n, r) {
      (t = e.memoizedState),
        (n = n(r, t)),
        (n = n == null ? t : w({}, t, n)),
        (e.memoizedState = n),
        e.lanes === 0 && (e.updateQueue.baseState = n);
    }
    var Cc = {
      enqueueSetState: function (e, t, n) {
        e = e._reactInternals;
        var r = jd(),
          i = bo(r);
        (i.payload = t),
          n != null && (i.callback = n),
          (t = xo(e, i, r)),
          t !== null && (Pd(t, e, r), So(t, e, r));
      },
      enqueueReplaceState: function (e, t, n) {
        e = e._reactInternals;
        var r = jd(),
          i = bo(r);
        (i.tag = 1),
          (i.payload = t),
          n != null && (i.callback = n),
          (t = xo(e, i, r)),
          t !== null && (Pd(t, e, r), So(t, e, r));
      },
      enqueueForceUpdate: function (e, t) {
        e = e._reactInternals;
        var n = jd(),
          r = bo(n);
        (r.tag = 2),
          t != null && (r.callback = t),
          (t = xo(e, r, n)),
          t !== null && (Pd(t, e, n), So(t, e, n));
      },
    };
    function wc(e, t, n, r, i, a, o) {
      return (
        (e = e.stateNode),
        typeof e.shouldComponentUpdate == `function`
          ? e.shouldComponentUpdate(r, a, o)
          : t.prototype && t.prototype.isPureReactComponent
          ? !qr(n, r) || !qr(i, a)
          : !0
      );
    }
    function Tc(e, t, n, r) {
      (e = t.state),
        typeof t.componentWillReceiveProps == `function` &&
          t.componentWillReceiveProps(n, r),
        typeof t.UNSAFE_componentWillReceiveProps == `function` &&
          t.UNSAFE_componentWillReceiveProps(n, r),
        t.state !== e && Cc.enqueueReplaceState(t, t.state, null);
    }
    function Ec(e, t) {
      var n = t;
      if (`ref` in t) for (var r in ((n = {}), t)) r !== `ref` && (n[r] = t[r]);
      if ((e = e.defaultProps))
        for (var i in (n === t && (n = w({}, n)), e))
          n[i] === void 0 && (n[i] = e[i]);
      return n;
    }
    function Dc(e) {
      Ti(e);
    }
    function Oc(e) {
      console.error(e);
    }
    function kc(e) {
      Ti(e);
    }
    function Ac(e, t) {
      try {
        var n = e.onUncaughtError;
        n(t.value, { componentStack: t.stack });
      } catch (e) {
        setTimeout(function () {
          throw e;
        });
      }
    }
    function B(e, t, n) {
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
    function jc(e, t, n) {
      return (
        (n = bo(n)),
        (n.tag = 3),
        (n.payload = { element: null }),
        (n.callback = function () {
          Ac(e, t);
        }),
        n
      );
    }
    function Mc(e) {
      return (e = bo(e)), (e.tag = 3), e;
    }
    function Nc(e, t, n, r) {
      var i = n.type.getDerivedStateFromError;
      if (typeof i == `function`) {
        var a = r.value;
        (e.payload = function () {
          return i(a);
        }),
          (e.callback = function () {
            B(t, n, r);
          });
      }
      var o = n.stateNode;
      o !== null &&
        typeof o.componentDidCatch == `function` &&
        (e.callback = function () {
          B(t, n, r),
            typeof i != `function` &&
              (vd === null ? (vd = new Set([this])) : vd.add(this));
          var e = r.stack;
          this.componentDidCatch(r.value, {
            componentStack: e === null ? `` : e,
          });
        });
    }
    function Pc(e, t, n, r, a) {
      if (
        ((n.flags |= 32768),
        typeof r == `object` && r && typeof r.then == `function`)
      ) {
        if (
          ((t = n.alternate),
          t !== null && Ea(t, n, a, !0),
          (n = Po.current),
          n !== null)
        ) {
          switch (n.tag) {
            case 31:
            case 13:
            case 19:
              return (
                Fo === null
                  ? Kd()
                  : n.alternate === null && ad === 0 && (ad = 3),
                (n.flags &= -257),
                (n.flags |= 65536),
                (n.lanes = a),
                r === to
                  ? (n.flags |= 16384)
                  : ((t = n.updateQueue),
                    t === null ? (n.updateQueue = new Set([r])) : t.add(r),
                    mf(e, r, a)),
                !1
              );
            case 22:
              return (
                (n.flags |= 65536),
                r === to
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
                    mf(e, r, a)),
                !1
              );
          }
          throw Error(i(435, n.tag));
        }
        return mf(e, r, a), Kd(), !1;
      }
      if (I)
        return (
          (t = Po.current),
          t === null
            ? (r !== da && ((t = Error(i(423), { cause: r })), va(qi(t, n))),
              (e = e.current.alternate),
              (e.flags |= 65536),
              (a &= -a),
              (e.lanes |= a),
              (r = qi(r, n)),
              (a = jc(e.stateNode, r, a)),
              Co(e, a),
              ad !== 4 && (ad = 2))
            : (!(t.flags & 65536) && (t.flags |= 256),
              (t.flags |= 65536),
              (t.lanes = a),
              r !== da && ((e = Error(i(422), { cause: r })), va(qi(e, n)))),
          !1
        );
      var o = Error(i(520), { cause: r });
      if (
        ((o = qi(o, n)),
        dd === null ? (dd = [o]) : dd.push(o),
        ad !== 4 && (ad = 2),
        t === null)
      )
        return !0;
      (r = qi(r, n)), (n = t);
      do {
        switch (n.tag) {
          case 3:
            return (
              (n.flags |= 65536),
              (e = a & -a),
              (n.lanes |= e),
              (e = jc(n.stateNode, r, e)),
              Co(n, e),
              !1
            );
          case 1:
            if (
              ((t = n.type),
              (o = n.stateNode),
              !(n.flags & 128) &&
                (typeof t.getDerivedStateFromError == `function` ||
                  (o !== null &&
                    typeof o.componentDidCatch == `function` &&
                    (vd === null || !vd.has(o)))))
            )
              return (
                (n.flags |= 65536),
                (a &= -a),
                (n.lanes |= a),
                (a = Mc(a)),
                Nc(a, e, n, r),
                Co(n, a),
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
    var Fc = Error(i(461)),
      V = !1;
    function Ic(e, t, n, r) {
      t.child = e === null ? go(t, null, n, r) : ho(t, e.child, n, r);
    }
    function Lc(e, t, n, r, i) {
      n = n.render;
      var a = t.ref;
      if (`ref` in r) {
        var o = {};
        for (var s in r) s !== `ref` && (o[s] = r[s]);
      } else o = r;
      return (
        Oa(t),
        (r = ns(e, t, n, o, a, i)),
        (s = os()),
        e !== null && !V
          ? (ss(e, t, i), dl(e, t, i))
          : (I && s && aa(t), (t.flags |= 1), Ic(e, t, r, i), t.child)
      );
    }
    function Rc(e, t, n, r, i) {
      if (e === null) {
        var a = n.type;
        return typeof a == `function` &&
          !Ri(a) &&
          a.defaultProps === void 0 &&
          n.compare === null
          ? ((t.tag = 15), (t.type = a), zc(e, t, a, r, i))
          : ((e = Vi(n.type, null, r, t, t.mode, i)),
            (e.ref = t.ref),
            (e.return = t),
            (t.child = e));
      }
      if (((a = e.child), !fl(e, i))) {
        var o = a.memoizedProps;
        if (
          ((n = n.compare),
          (n = n === null ? qr : n),
          n(o, r) && e.ref === t.ref)
        )
          return dl(e, t, i);
      }
      return (
        (t.flags |= 1),
        (e = zi(a, r)),
        (e.ref = t.ref),
        (e.return = t),
        (t.child = e)
      );
    }
    function zc(e, t, n, r, i) {
      if (e !== null) {
        var a = e.memoizedProps;
        if (qr(a, r) && e.ref === t.ref) {
          if (((V = !1), (t.pendingProps = r = a), fl(e, i)))
            e.flags & 131072 && (V = !0);
          else return (t.lanes = e.lanes), dl(e, t, i);
        }
      }
      return qc(e, t, n, r, i);
    }
    function Bc(e, t, n, r) {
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
          return Hc(e, t, a, n, r);
        }
        if (n & 536870912)
          (t.memoizedState = { baseLanes: 0, cachePool: null }),
            e !== null && Xa(t, a === null ? null : a.cachePool),
            a === null ? Mo() : jo(t, a),
            Ro(t);
        else
          return (
            (r = t.lanes = 536870912),
            Hc(e, t, a === null ? n : a.baseLanes | n, n, r)
          );
      } else
        a === null
          ? (e !== null && Xa(t, null), Mo(), zo())
          : (Xa(t, a.cachePool), jo(t, a), zo(), (t.memoizedState = null));
      return Ic(e, t, i, n), t.child;
    }
    function Vc(e, t) {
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
    function Hc(e, t, n, r, i) {
      var a = Ya();
      return (
        (a = a === null ? null : { parent: Pa._currentValue, pool: a }),
        (t.memoizedState = { baseLanes: n, cachePool: a }),
        e !== null && Xa(t, null),
        Mo(),
        Ro(t),
        e !== null && Ea(e, t, r, !0),
        (t.childLanes = i),
        null
      );
    }
    function Uc(e, t) {
      return (
        (t = nl({ mode: t.mode, children: t.children }, e.mode)),
        (t.ref = e.ref),
        (e.child = t),
        (t.return = e),
        t
      );
    }
    function Wc(e, t, n) {
      return (
        ho(t, e.child, null, n),
        (e = Uc(t, t.pendingProps)),
        (e.flags |= 2),
        Bo(t),
        (t.memoizedState = null),
        e
      );
    }
    function Gc(e, t, n) {
      var r = t.pendingProps,
        a = !!(t.flags & 128);
      if (((t.flags &= -129), e === null)) {
        if (I) {
          if (r.mode === `hidden`)
            return (
              (e = Uc(t, r)),
              (t.lanes = 536870912),
              (e.memoizedState = { baseLanes: 0, cachePool: null }),
              Vc(null, e)
            );
          if (
            (Lo(t),
            (e = F)
              ? ((e = am(e, ua)),
                (e = e !== null && e.data === `&` ? e : null),
                e !== null &&
                  ((t.memoizedState = {
                    dehydrated: e,
                    treeContext: ea === null ? null : { id: ta, overflow: na },
                    retryLane: 536870912,
                    hydrationErrors: null,
                  }),
                  (n = Wi(e)),
                  (n.return = t),
                  (t.child = n),
                  (ca = t),
                  (F = null)))
              : (e = null),
            e === null)
          )
            throw fa(t);
          return (t.lanes = 536870912), null;
        }
        return Uc(t, r);
      }
      var o = e.memoizedState;
      if (o !== null) {
        var s = o.dehydrated;
        if ((Lo(t), a)) {
          if (t.flags & 256) (t.flags &= -257), (t = Wc(e, t, n));
          else if (t.memoizedState !== null)
            (t.child = e.child), (t.flags |= 128), (t = null);
          else throw Error(i(558));
        } else if (
          (V || Ea(e, t, n, !1), (a = (n & e.childLanes) !== 0), V || a)
        ) {
          if (ko.current === null) {
            if (
              ((r = q),
              r !== null && ((s = Ct(r, n)), s !== 0 && s !== o.retryLane))
            )
              throw ((o.retryLane = s), Mi(e, s), Pd(r, e, s), Fc);
            Kd();
          }
          t = Wc(e, t, n);
        } else
          (e = o.treeContext),
            (F = lm(s.nextSibling)),
            (ca = t),
            (I = !0),
            (la = null),
            (ua = !1),
            e !== null && sa(t, e),
            (t = Uc(t, r)),
            (t.flags |= 134221824);
        return t;
      }
      return (
        (e = zi(e.child, { mode: r.mode, children: r.children })),
        (e.ref = t.ref),
        (t.child = e),
        (e.return = t),
        e
      );
    }
    function Kc(e, t) {
      var n = t.ref;
      if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
      else {
        if (typeof n != `function` && typeof n != `object`) throw Error(i(284));
        (e === null || e.ref !== n) && (t.flags |= 4194816);
      }
    }
    function qc(e, t, n, r, i) {
      return (
        Oa(t),
        (n = ns(e, t, n, r, void 0, i)),
        (r = os()),
        e !== null && !V
          ? (ss(e, t, i), dl(e, t, i))
          : (I && r && aa(t), (t.flags |= 1), Ic(e, t, n, i), t.child)
      );
    }
    function Jc(e, t, n, r, i, a) {
      return (
        Oa(t),
        (t.updateQueue = null),
        (n = is(t, r, n, i)),
        rs(e),
        (r = os()),
        e !== null && !V
          ? (ss(e, t, a), dl(e, t, a))
          : (I && r && aa(t), (t.flags |= 1), Ic(e, t, n, a), t.child)
      );
    }
    function Yc(e, t, n, r, i) {
      if ((Oa(t), t.stateNode === null)) {
        var a = Fi,
          o = n.contextType;
        typeof o == `object` && o && (a = L(o)),
          (a = new n(r, a)),
          (t.memoizedState =
            a.state !== null && a.state !== void 0 ? a.state : null),
          (a.updater = Cc),
          (t.stateNode = a),
          (a._reactInternals = t),
          (a = t.stateNode),
          (a.props = r),
          (a.state = t.memoizedState),
          (a.refs = {}),
          vo(t),
          (o = n.contextType),
          (a.context = typeof o == `object` && o ? L(o) : Fi),
          (a.state = t.memoizedState),
          (o = n.getDerivedStateFromProps),
          typeof o == `function` &&
            (Sc(t, n, o, r), (a.state = t.memoizedState)),
          typeof n.getDerivedStateFromProps == `function` ||
            typeof a.getSnapshotBeforeUpdate == `function` ||
            (typeof a.UNSAFE_componentWillMount != `function` &&
              typeof a.componentWillMount != `function`) ||
            ((o = a.state),
            typeof a.componentWillMount == `function` && a.componentWillMount(),
            typeof a.UNSAFE_componentWillMount == `function` &&
              a.UNSAFE_componentWillMount(),
            o !== a.state && Cc.enqueueReplaceState(a, a.state, null),
            Eo(t, r, a, i),
            To(),
            (a.state = t.memoizedState)),
          typeof a.componentDidMount == `function` && (t.flags |= 4194308),
          (r = !0);
      } else if (e === null) {
        a = t.stateNode;
        var s = t.memoizedProps,
          c = Ec(n, s);
        a.props = c;
        var l = a.context,
          u = n.contextType;
        (o = Fi), typeof u == `object` && u && (o = L(u));
        var d = n.getDerivedStateFromProps;
        (u =
          typeof d == `function` ||
          typeof a.getSnapshotBeforeUpdate == `function`),
          (s = t.pendingProps !== s),
          u ||
            (typeof a.UNSAFE_componentWillReceiveProps != `function` &&
              typeof a.componentWillReceiveProps != `function`) ||
            ((s || l !== o) && Tc(t, a, r, o)),
          (_o = !1);
        var f = t.memoizedState;
        (a.state = f),
          Eo(t, r, a, i),
          To(),
          (l = t.memoizedState),
          s || f !== l || _o
            ? (typeof d == `function` &&
                (Sc(t, n, d, r), (l = t.memoizedState)),
              (c = _o || wc(t, n, c, r, f, l, o))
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
          yo(e, t),
          (o = t.memoizedProps),
          (u = Ec(n, o)),
          (a.props = u),
          (d = t.pendingProps),
          (f = a.context),
          (l = n.contextType),
          (c = Fi),
          typeof l == `object` && l && (c = L(l)),
          (s = n.getDerivedStateFromProps),
          (l =
            typeof s == `function` ||
            typeof a.getSnapshotBeforeUpdate == `function`) ||
            (typeof a.UNSAFE_componentWillReceiveProps != `function` &&
              typeof a.componentWillReceiveProps != `function`) ||
            ((o !== d || f !== c) && Tc(t, a, r, c)),
          (_o = !1),
          (f = t.memoizedState),
          (a.state = f),
          Eo(t, r, a, i),
          To();
        var p = t.memoizedState;
        o !== d ||
        f !== p ||
        _o ||
        (e !== null && e.dependencies !== null && Da(e.dependencies))
          ? (typeof s == `function` && (Sc(t, n, s, r), (p = t.memoizedState)),
            (u =
              _o ||
              wc(t, n, u, r, f, p, c) ||
              (e !== null && e.dependencies !== null && Da(e.dependencies)))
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
        Kc(e, t),
        (r = !!(t.flags & 128)),
        a || r
          ? ((a = t.stateNode),
            (n =
              r && typeof n.getDerivedStateFromError != `function`
                ? null
                : a.render()),
            (t.flags |= 1),
            e !== null && r
              ? ((t.child = ho(t, e.child, null, i)),
                (t.child = ho(t, null, n, i)))
              : Ic(e, t, n, i),
            (t.memoizedState = a.state),
            (e = t.child))
          : (e = dl(e, t, i)),
        e
      );
    }
    function Xc(e, t, n, r) {
      return ga(), (t.flags |= 256), Ic(e, t, n, r), t.child;
    }
    var Zc = {
      dehydrated: null,
      treeContext: null,
      retryLane: 0,
      hydrationErrors: null,
    };
    function Qc(e) {
      return { baseLanes: e, cachePool: Za() };
    }
    function $c(e, t, n) {
      return (e = e === null ? 0 : e.childLanes & ~n), t && (e |= ld), e;
    }
    function el(e, t, n) {
      var r = t.pendingProps,
        i = !1,
        a = !!(t.flags & 128),
        o;
      if (
        ((o = a) ||
          (o =
            e !== null && e.memoizedState === null ? !1 : !!(Vo.current & 2)),
        o && ((i = !0), (t.flags &= -129)),
        (o = !!(t.flags & 32)),
        (t.flags &= -33),
        e === null)
      ) {
        if (I) {
          if (
            (i ? Io(t) : zo(),
            (e = F)
              ? ((e = am(e, ua)),
                (e = e !== null && e.data !== `&` ? e : null),
                e !== null &&
                  ((t.memoizedState = {
                    dehydrated: e,
                    treeContext: ea === null ? null : { id: ta, overflow: na },
                    retryLane: 536870912,
                    hydrationErrors: null,
                  }),
                  (n = Wi(e)),
                  (n.return = t),
                  (t.child = n),
                  (ca = t),
                  (F = null)))
              : (e = null),
            e === null)
          )
            throw fa(t);
          return (t.lanes = sm(e) ? 32 : 536870912), null;
        }
        return (
          (a = r.children),
          (r = r.fallback),
          i
            ? (zo(),
              (i = t.mode),
              (a = nl({ mode: `hidden`, children: a }, i)),
              (r = Hi(r, i, n, null)),
              (a.return = t),
              (r.return = t),
              (a.sibling = r),
              (t.child = a),
              (r = t.child),
              (r.memoizedState = Qc(n)),
              (r.childLanes = $c(e, o, n)),
              (t.memoizedState = Zc),
              Vc(null, r))
            : (Io(t), tl(t, a))
        );
      }
      var s = e.memoizedState;
      if (s !== null) {
        var c = s.dehydrated;
        if (c !== null) return il(e, t, a, o, r, c, s, n);
      }
      return i
        ? (zo(),
          (i = r.fallback),
          (a = t.mode),
          (s = e.child),
          (c = s.sibling),
          (r = zi(s, { mode: `hidden`, children: r.children })),
          (r.subtreeFlags = s.subtreeFlags & 1206910976),
          c === null
            ? ((i = Hi(i, a, n, null)), (i.flags |= 2))
            : (i = zi(c, i)),
          (i.return = t),
          (r.return = t),
          (r.sibling = i),
          (t.child = r),
          Vc(null, r),
          (r = t.child),
          (i = e.child.memoizedState),
          i === null
            ? (i = Qc(n))
            : ((a = i.cachePool),
              a === null
                ? (a = Za())
                : ((s = Pa._currentValue),
                  (a = a.parent === s ? a : { parent: s, pool: s })),
              (i = { baseLanes: i.baseLanes | n, cachePool: a })),
          (r.memoizedState = i),
          (r.childLanes = $c(e, o, n)),
          (t.memoizedState = Zc),
          Vc(e.child, r))
        : (Io(t),
          (n = e.child),
          (e = n.sibling),
          (n = zi(n, { mode: `visible`, children: r.children })),
          (n.return = t),
          (n.sibling = null),
          e !== null &&
            ((o = t.deletions),
            o === null ? ((t.deletions = [e]), (t.flags |= 16)) : o.push(e)),
          (t.child = n),
          (t.memoizedState = null),
          n);
    }
    function tl(e, t) {
      return (
        (t = nl({ mode: `visible`, children: t }, e.mode)),
        (t.return = e),
        (e.child = t)
      );
    }
    function nl(e, t) {
      return (e = Li(22, e, null, t)), (e.lanes = 0), e;
    }
    function rl(e, t, n) {
      return (
        ho(t, e.child, null, n),
        (e = tl(t, t.pendingProps.children)),
        (e.flags |= 2),
        (t.memoizedState = null),
        e
      );
    }
    function il(e, t, n, r, a, o, s, c) {
      if (n)
        return t.flags & 256
          ? (Io(t), (t.flags &= -257), rl(e, t, c))
          : t.memoizedState === null
          ? (zo(),
            (o = a.fallback),
            (s = t.mode),
            (a = nl({ mode: `visible`, children: a.children }, s)),
            (o = Hi(o, s, c, null)),
            (o.flags |= 2),
            (a.return = t),
            (o.return = t),
            (a.sibling = o),
            (t.child = a),
            ho(t, e.child, null, c),
            (a = t.child),
            (a.memoizedState = Qc(c)),
            (a.childLanes = $c(e, r, c)),
            (t.memoizedState = Zc),
            Vc(null, a))
          : (zo(), (t.child = e.child), (t.flags |= 128), null);
      if ((Io(t), sm(o))) {
        if (((r = o.nextSibling && o.nextSibling.dataset), r)) var l = r.dgst;
        return (
          (r = l),
          r !== `` &&
            ((a = Error(i(419))),
            (a.stack = ``),
            (a.digest = r),
            va({ value: a, source: null, stack: null })),
          rl(e, t, c)
        );
      }
      if ((V || Ea(e, t, c, !1), (r = (c & e.childLanes) !== 0), V || r)) {
        if (ko.current !== null) return rl(e, t, c);
        if (
          ((r = q),
          r !== null && ((a = Ct(r, c)), a !== 0 && a !== s.retryLane))
        )
          throw ((s.retryLane = a), Mi(e, a), Pd(r, e, a), Fc);
        return om(o) || Kd(), rl(e, t, c);
      }
      return om(o)
        ? ((t.flags |= 192), (t.child = e.child), null)
        : ((e = s.treeContext),
          (F = lm(o.nextSibling)),
          (ca = t),
          (I = !0),
          (la = null),
          (ua = !1),
          e !== null && sa(t, e),
          (t = tl(t, a.children)),
          (t.flags |= 134221824),
          t);
    }
    function al(e, t, n) {
      e.lanes |= t;
      var r = e.alternate;
      r !== null && (r.lanes |= t), wa(e.return, t, n);
    }
    function ol(e) {
      for (var t = null; e !== null; ) {
        var n = e.alternate;
        n !== null && Wo(n) === null && (t = e), (e = e.sibling);
      }
      return t;
    }
    function sl(e, t, n, r, i, a) {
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
    function cl(e) {
      var t = e.child;
      for (e.child = null; t !== null; ) {
        var n = t.sibling;
        (t.sibling = e.child), (e.child = t), (t = n);
      }
    }
    function ll(e, t, n) {
      var r = t.pendingProps,
        i = r.revealOrder,
        a = r.tail;
      r = r.children;
      var o = Vo.current;
      if (t.flags & 128) return Ho(t, o), null;
      var s = !!(o & 2);
      if (
        (s ? ((o = (o & 1) | 2), (t.flags |= 128)) : (o &= 1),
        Ho(t, o),
        i === `backwards` && e !== null
          ? (cl(e), Ic(e, t, r, n), cl(e))
          : Ic(e, t, r, n),
        (r = I ? Zi : 0),
        !s && e !== null && e.flags & 128)
      )
        a: for (e = t.child; e !== null; ) {
          if (e.tag === 13) e.memoizedState !== null && al(e, n, t);
          else if (e.tag === 19) al(e, n, t);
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
          (n = ol(t.child)),
            n === null
              ? ((i = t.child), (t.child = null))
              : ((i = n.sibling), (n.sibling = null), cl(t)),
            sl(t, !0, i, null, a, r);
          break;
        case `unstable_legacy-backwards`:
          for (n = null, i = t.child, t.child = null; i !== null; ) {
            if (((e = i.alternate), e !== null && Wo(e) === null)) {
              t.child = i;
              break;
            }
            (e = i.sibling), (i.sibling = n), (n = i), (i = e);
          }
          sl(t, !0, n, null, a, r);
          break;
        case `together`:
          sl(t, !1, null, null, void 0, r);
          break;
        case `independent`:
          t.memoizedState = null;
          break;
        default:
          (n = ol(t.child)),
            n === null
              ? ((i = t.child), (t.child = null))
              : ((i = n.sibling), (n.sibling = null)),
            sl(t, !1, i, n, a, r);
      }
      return t.child;
    }
    function ul(e, t, n) {
      var r = t.pendingProps;
      return Sa(t, t.type, r.value), Ic(e, t, r.children, n), t.child;
    }
    function dl(e, t, n) {
      if (
        (e !== null && (t.dependencies = e.dependencies),
        (od |= t.lanes),
        (n & t.childLanes) === 0)
      ) {
        if (e !== null) {
          if ((Ea(e, t, n, !1), (n & t.childLanes) === 0)) return null;
        } else return null;
      }
      if (e !== null && t.child !== e.child) throw Error(i(153));
      if (t.child !== null) {
        for (
          e = t.child, n = zi(e, e.pendingProps), t.child = n, n.return = t;
          e.sibling !== null;

        )
          (e = e.sibling),
            (n = n.sibling = zi(e, e.pendingProps)),
            (n.return = t);
        n.sibling = null;
      }
      return t.child;
    }
    function fl(e, t) {
      return (
        (e.lanes & t) !== 0 || ((e = e.dependencies), !!(e !== null && Da(e)))
      );
    }
    function pl(e, t, n) {
      switch (t.tag) {
        case 3:
          Me(t, t.stateNode.containerInfo),
            Sa(t, Pa, e.memoizedState.cache),
            ga();
          break;
        case 27:
        case 5:
          Pe(t);
          break;
        case 4:
          Me(t, t.stateNode.containerInfo);
          break;
        case 10:
          Sa(t, t.type, t.memoizedProps.value);
          break;
        case 31:
          if (t.memoizedState !== null) return (t.flags |= 128), Lo(t), null;
          break;
        case 13:
          var r = t.memoizedState;
          if (r !== null) {
            if (r.dehydrated !== null) return Io(t), (t.flags |= 128), null;
            r = Ea(e, t, n, !1);
            var i = t.child.childLanes;
            return r || (n & i) !== 0
              ? el(e, t, n)
              : (Io(t), (e = dl(e, t, n)), e === null ? null : e.sibling);
          }
          Io(t);
          break;
        case 19:
          if (t.flags & 128) return ll(e, t, n);
          if (
            ((i = !!(e.flags & 128)),
            (r = (n & t.childLanes) !== 0),
            (r ||= (Ea(e, t, n, !1), (n & t.childLanes) !== 0)),
            i)
          ) {
            if (r) return ll(e, t, n);
            t.flags |= 128;
          }
          if (
            ((i = t.memoizedState),
            i !== null &&
              ((i.rendering = null), (i.tail = null), (i.lastEffect = null)),
            Ho(t, Vo.current),
            r)
          )
            break;
          return null;
        case 22:
          return (t.lanes = 0), Bc(e, t, n, t.pendingProps);
        case 24:
          Sa(t, Pa, e.memoizedState.cache);
      }
      return dl(e, t, n);
    }
    function ml(e, t, n) {
      if (e !== null) {
        if (e.memoizedProps !== t.pendingProps) V = !0;
        else {
          if (!fl(e, n) && !(t.flags & 128)) return (V = !1), pl(e, t, n);
          V = !!(e.flags & 131072);
        }
      } else (V = !1), I && t.flags & 1048576 && ia(t, Zi, t.index);
      switch (((t.lanes = 0), t.tag)) {
        case 16:
          a: {
            var r = t.pendingProps;
            if (((e = io(t.elementType)), (t.type = e), typeof e == `function`))
              Ri(e)
                ? ((r = Ec(e, r)), (t.tag = 1), (t = Yc(null, t, e, r, n)))
                : ((t.tag = 0), (t = qc(null, t, e, r, n)));
            else {
              if (e != null) {
                var a = e.$$typeof;
                if (a === ue) {
                  (t.tag = 11), (t = Lc(null, t, e, r, n));
                  break a;
                }
                if (a === pe) {
                  (t.tag = 14), (t = Rc(null, t, e, r, n));
                  break a;
                }
                if (a === T) {
                  (t.tag = 10), (t.type = e), (t = ul(null, t, n));
                  break a;
                }
              }
              throw ((t = Ce(e) || e), Error(i(306, t, ``)));
            }
          }
          return t;
        case 0:
          return qc(e, t, t.type, t.pendingProps, n);
        case 1:
          return (r = t.type), (a = Ec(r, t.pendingProps)), Yc(e, t, r, a, n);
        case 3:
          a: {
            if ((Me(t, t.stateNode.containerInfo), e === null))
              throw Error(i(387));
            r = t.pendingProps;
            var o = t.memoizedState;
            (a = o.element), yo(e, t), Eo(t, r, null, n);
            var s = t.memoizedState;
            if (
              ((r = s.cache),
              Sa(t, Pa, r),
              r !== o.cache && Ta(t, [Pa], n, !0),
              To(),
              (r = s.element),
              o.isDehydrated)
            ) {
              if (
                ((o = { element: r, isDehydrated: !1, cache: s.cache }),
                (t.updateQueue.baseState = o),
                (t.memoizedState = o),
                t.flags & 256)
              ) {
                t = Xc(e, t, r, n);
                break a;
              }
              if (r !== a) {
                (a = qi(Error(i(424)), t)), va(a), (t = Xc(e, t, r, n));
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
                F = lm(e.firstChild),
                  ca = t,
                  I = !0,
                  la = null,
                  ua = !0,
                  n = go(t, null, r, n),
                  t.child = n;
                n;

              )
                (n.flags = (n.flags & -3) | 134221824), (n = n.sibling);
            } else {
              if ((ga(), r === a)) {
                t = dl(e, t, n);
                break a;
              }
              Ic(e, t, r, n);
            }
            t = t.child;
          }
          return t;
        case 26:
          return (
            Kc(e, t),
            e === null
              ? (n = Nm(t.type, null, t.pendingProps, null))
                ? (t.memoizedState = n)
                : I || (t.stateNode = fp(t.type, t.pendingProps, je.current, t))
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
            Pe(t),
            e === null &&
              I &&
              ((r = t.stateNode = hm(t.type, t.pendingProps, je.current)),
              (ca = t),
              (ua = !0),
              (a = F),
              Sp(t.type) ? ((um = a), (F = lm(r.firstChild))) : (F = a)),
            Ic(e, t, t.pendingProps.children, n),
            Kc(e, t),
            e === null && (t.flags |= 4194304),
            t.child
          );
        case 5:
          return (
            e === null &&
              I &&
              ((a = r = F) &&
                ((r = rm(r, t.type, t.pendingProps, ua)),
                r === null
                  ? (a = !1)
                  : ((t.stateNode = r),
                    (ca = t),
                    (F = lm(r.firstChild)),
                    (ua = !1),
                    (a = !0))),
              a || fa(t)),
            Pe(t),
            (a = t.type),
            (o = t.pendingProps),
            (s = e === null ? null : e.memoizedProps),
            (r = o.children),
            pp(a, o) ? (r = null) : s !== null && pp(a, s) && (t.flags |= 32),
            t.memoizedState !== null &&
              ((a = ns(e, t, as, null, null, n)), (sh._currentValue = a)),
            Kc(e, t),
            Ic(e, t, r, n),
            t.child
          );
        case 6:
          return (
            e === null &&
              I &&
              ((e = n = F) &&
                ((n = im(n, t.pendingProps, ua)),
                n === null
                  ? (e = !1)
                  : ((t.stateNode = n), (ca = t), (F = null), (e = !0))),
              e || fa(t)),
            null
          );
        case 13:
          return el(e, t, n);
        case 4:
          return (
            Me(t, t.stateNode.containerInfo),
            (r = t.pendingProps),
            e === null ? (t.child = ho(t, null, r, n)) : Ic(e, t, r, n),
            t.child
          );
        case 11:
          return Lc(e, t, t.type, t.pendingProps, n);
        case 7:
          return (r = t.pendingProps), Kc(e, t), Ic(e, t, r, n), t.child;
        case 8:
          return Ic(e, t, t.pendingProps.children, n), t.child;
        case 12:
          return Ic(e, t, t.pendingProps.children, n), t.child;
        case 10:
          return ul(e, t, n);
        case 9:
          return (
            (a = t.type._context),
            (r = t.pendingProps.children),
            Oa(t),
            (a = L(a)),
            (r = r(a)),
            (t.flags |= 1),
            Ic(e, t, r, n),
            t.child
          );
        case 14:
          return Rc(e, t, t.type, t.pendingProps, n);
        case 15:
          return zc(e, t, t.type, t.pendingProps, n);
        case 19:
          return ll(e, t, n);
        case 31:
          return Gc(e, t, n);
        case 22:
          return Bc(e, t, n, t.pendingProps);
        case 24:
          return (
            Oa(t),
            (r = L(Pa)),
            e === null
              ? ((a = Ya()),
                a === null &&
                  ((a = q),
                  (o = Fa()),
                  (a.pooledCache = o),
                  o.refCount++,
                  o !== null && (a.pooledCacheLanes |= n),
                  (a = o)),
                (t.memoizedState = { parent: r, cache: a }),
                vo(t),
                Sa(t, Pa, a))
              : ((e.lanes & n) !== 0 && (yo(e, t), Eo(t, null, null, n), To()),
                (a = e.memoizedState),
                (o = t.memoizedState),
                a.parent === r
                  ? ((r = o.cache),
                    Sa(t, Pa, r),
                    r !== a.cache && Ta(t, [Pa], n, !0))
                  : ((a = { parent: r, cache: r }),
                    (t.memoizedState = a),
                    t.lanes === 0 &&
                      (t.memoizedState = t.updateQueue.baseState = a),
                    Sa(t, Pa, r))),
            Ic(e, t, t.pendingProps.children, n),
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
              : I && aa(t),
            e !== null && e.memoizedProps.name !== r.name
              ? (t.flags |= 4194816)
              : Kc(e, t),
            Ic(e, t, r.children, n),
            t.child
          );
        case 29:
          throw t.pendingProps;
      }
      throw Error(i(156, t.tag));
    }
    function hl(e) {
      e.flags |= 4;
    }
    function gl(e, t, n, r, i) {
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
          else throw ((ao = to), $a);
        }
      } else e.flags &= -16777217;
    }
    function _l(e, t) {
      if (t.type !== `stylesheet` || t.state.loading & 4) e.flags &= -16777217;
      else if (((e.flags |= 16777216), !Ym(t))) {
        if (Ud()) e.flags |= 8192;
        else throw ((ao = to), $a);
      }
    }
    function vl(e, t) {
      t !== null && (e.flags |= 4),
        e.flags & 16384 &&
          ((t = e.tag === 22 ? 536870912 : _t()), (e.lanes |= t), (ud |= t));
    }
    function yl(e, t) {
      if (!I)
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
    function H(e) {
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
    function bl(e, t, n) {
      var r = t.pendingProps;
      switch ((oa(t), t.tag)) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
          return H(t), null;
        case 1:
          return H(t), null;
        case 3:
          return (
            (n = t.stateNode),
            (r = null),
            e !== null && (r = e.memoizedState.cache),
            t.memoizedState.cache !== r && (t.flags |= 2048),
            Ca(Pa),
            Ne(),
            n.pendingContext &&
              ((n.context = n.pendingContext), (n.pendingContext = null)),
            (e === null || e.child === null) &&
              (ha(t)
                ? hl(t)
                : e === null ||
                  (e.memoizedState.isDehydrated && !(t.flags & 256)) ||
                  ((t.flags |= 1024), _a())),
            H(t),
            null
          );
        case 26:
          var a = t.type,
            o = t.memoizedState;
          return (
            e === null
              ? (hl(t),
                o === null ? (H(t), gl(t, a, null, r, n)) : (H(t), _l(t, o)))
              : o
              ? o === e.memoizedState
                ? (H(t), (t.flags &= -16777217))
                : (hl(t), H(t), _l(t, o))
              : ((e = e.memoizedProps),
                e !== r && hl(t),
                H(t),
                gl(t, a, e, r, n)),
            null
          );
        case 27:
          if (
            (Fe(t),
            (n = je.current),
            (a = t.type),
            e !== null && t.stateNode != null)
          )
            e.memoizedProps !== r && hl(t);
          else {
            if (!r) {
              if (t.stateNode === null) throw Error(i(166));
              return H(t), (t.subtreeFlags &= -33554433), null;
            }
            (e = k.current),
              ha(t) ? pa(t, e) : ((e = hm(a, r, n)), (t.stateNode = e), hl(t));
          }
          return H(t), (t.subtreeFlags &= -33554433), null;
        case 5:
          if ((Fe(t), (a = t.type), e !== null && t.stateNode != null))
            e.memoizedProps !== r && hl(t);
          else {
            if (!r) {
              if (t.stateNode === null) throw Error(i(166));
              return H(t), (t.subtreeFlags &= -33554433), null;
            }
            if (((o = k.current), ha(t))) pa(t, o);
            else {
              var s = lp(je.current);
              switch (o) {
                case 1:
                  o = s.createElementNS(`http://www.w3.org/2000/svg`, a);
                  break;
                case 2:
                  o = s.createElementNS(
                    `http://www.w3.org/1998/Math/MathML`,
                    a
                  );
                  break;
                default:
                  switch (a) {
                    case `svg`:
                      o = s.createElementNS(`http://www.w3.org/2000/svg`, a);
                      break;
                    case `math`:
                      o = s.createElementNS(
                        `http://www.w3.org/1998/Math/MathML`,
                        a
                      );
                      break;
                    case `script`:
                      (o = s.createElement(`div`)),
                        (o.innerHTML = `<script><\/script>`),
                        (o = o.removeChild(o.firstChild));
                      break;
                    case `select`:
                      (o =
                        typeof r.is == `string`
                          ? s.createElement(`select`, { is: r.is })
                          : s.createElement(`select`)),
                        r.multiple
                          ? (o.multiple = !0)
                          : r.size && (o.size = r.size);
                      break;
                    default:
                      o =
                        typeof r.is == `string`
                          ? s.createElement(a, { is: r.is })
                          : s.createElement(a);
                  }
              }
              (o[kt] = t), (o[At] = r);
              a: for (s = t.child; s !== null; ) {
                if (s.tag === 5 || s.tag === 6) o.appendChild(s.stateNode);
                else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
                  (s.child.return = s), (s = s.child);
                  continue;
                }
                if (s === t) break a;
                for (; s.sibling === null; ) {
                  if (s.return === null || s.return === t) break a;
                  s = s.return;
                }
                (s.sibling.return = s.return), (s = s.sibling);
              }
              t.stateNode = o;
              a: switch ((np(o, a, r), a)) {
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
              r && hl(t);
            }
          }
          return (
            H(t),
            (t.subtreeFlags &= -33554433),
            gl(
              t,
              t.type,
              e === null ? null : e.memoizedProps,
              t.pendingProps,
              n
            ),
            null
          );
        case 6:
          if (e && t.stateNode != null) e.memoizedProps !== r && hl(t);
          else {
            if (typeof r != `string` && t.stateNode === null)
              throw Error(i(166));
            if (((e = je.current), ha(t))) {
              if (
                ((e = t.stateNode),
                (n = t.memoizedProps),
                (r = null),
                (a = ca),
                a !== null)
              )
                switch (a.tag) {
                  case 27:
                  case 5:
                    r = a.memoizedProps;
                }
              (e[kt] = t),
                (e = !!(
                  e.nodeValue === n ||
                  (r !== null && !0 === r.suppressHydrationWarning) ||
                  ep(e.nodeValue, n)
                )),
                e || fa(t, !0);
            } else
              (e = lp(e).createTextNode(r)), (e[kt] = t), (t.stateNode = e);
          }
          return H(t), null;
        case 31:
          if (((n = t.memoizedState), e === null || e.memoizedState !== null)) {
            if (((r = ha(t)), n !== null)) {
              if (e === null) {
                if (!r) throw Error(i(318));
                if (
                  ((e = t.memoizedState),
                  (e = e === null ? null : e.dehydrated),
                  !e)
                )
                  throw Error(i(557));
                e[kt] = t;
              } else
                ga(),
                  !(t.flags & 128) && (t.memoizedState = null),
                  (t.flags |= 4);
              H(t), (e = !1);
            } else
              (n = _a()),
                e !== null &&
                  e.memoizedState !== null &&
                  (e.memoizedState.hydrationErrors = n),
                (e = !0);
            if (!e) return t.flags & 256 ? (Bo(t), t) : (Bo(t), null);
            if (t.flags & 128) throw Error(i(558));
          }
          return H(t), null;
        case 13:
          if (
            ((r = t.memoizedState),
            e === null ||
              (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
          ) {
            if (((a = ha(t)), r !== null && r.dehydrated !== null)) {
              if (e === null) {
                if (!a) throw Error(i(318));
                if (
                  ((a = t.memoizedState),
                  (a = a === null ? null : a.dehydrated),
                  !a)
                )
                  throw Error(i(317));
                a[kt] = t;
              } else
                ga(),
                  !(t.flags & 128) && (t.memoizedState = null),
                  (t.flags |= 4);
              H(t), (a = !1);
            } else
              (a = _a()),
                e !== null &&
                  e.memoizedState !== null &&
                  (e.memoizedState.hydrationErrors = a),
                (a = !0);
            if (!a) return t.flags & 256 ? (Bo(t), t) : (Bo(t), null);
          }
          return (
            Bo(t),
            t.flags & 128
              ? ((t.lanes = n), t)
              : ((n = r !== null),
                (e = e !== null && e.memoizedState !== null),
                n &&
                  ((r = t.child),
                  (a = null),
                  r.alternate !== null &&
                    r.alternate.memoizedState !== null &&
                    r.alternate.memoizedState.cachePool !== null &&
                    (a = r.alternate.memoizedState.cachePool.pool),
                  (o = null),
                  r.memoizedState !== null &&
                    r.memoizedState.cachePool !== null &&
                    (o = r.memoizedState.cachePool.pool),
                  o !== a && (r.flags |= 2048)),
                n !== e && n && (t.child.flags |= 8192),
                vl(t, t.updateQueue),
                H(t),
                null)
          );
        case 4:
          return (
            Ne(),
            e === null && Wf(t.stateNode.containerInfo),
            (t.flags |= 67108864),
            H(t),
            null
          );
        case 10:
          return Ca(t.type), H(t), null;
        case 19:
          if ((Uo(t), (r = t.memoizedState), r === null)) return H(t), null;
          if (((a = !!(t.flags & 128)), (o = r.rendering), o === null)) {
            if (a) yl(r, !1);
            else {
              if (ad !== 0 || (e !== null && e.flags & 128))
                for (e = t.child; e !== null; ) {
                  if (((o = Wo(e)), o !== null)) {
                    for (
                      t.flags |= 128,
                        yl(r, !1),
                        e = o.updateQueue,
                        t.updateQueue = e,
                        vl(t, e),
                        t.subtreeFlags = 0,
                        e = n,
                        n = t.child;
                      n !== null;

                    )
                      Bi(n, e), (n = n.sibling);
                    return (
                      Ho(t, (Vo.current & 1) | 2),
                      I && ra(t, r.treeForkCount),
                      t.child
                    );
                  }
                  e = e.sibling;
                }
              r.tail !== null &&
                Je() > gd &&
                ((t.flags |= 128), (a = !0), yl(r, !1), (t.lanes = 4194304));
            }
          } else {
            if (!a) {
              if (((e = Wo(o)), e !== null)) {
                if (
                  ((t.flags |= 128),
                  (a = !0),
                  (e = e.updateQueue),
                  (t.updateQueue = e),
                  vl(t, e),
                  yl(r, !0),
                  r.tail === null &&
                    r.tailMode !== `collapsed` &&
                    r.tailMode !== `visible` &&
                    !o.alternate &&
                    !I)
                )
                  return H(t), null;
              } else
                2 * Je() - r.renderingStartTime > gd &&
                  n !== 536870912 &&
                  ((t.flags |= 128), (a = !0), yl(r, !1), (t.lanes = 4194304));
            }
            r.isBackwards
              ? ((o.sibling = t.child), (t.child = o))
              : ((e = r.last),
                e === null ? (t.child = o) : (e.sibling = o),
                (r.last = o));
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
              (r.renderingStartTime = Je()),
              (e.sibling = null),
              (o = Vo.current),
              (o = a ? (o & 1) | 2 : o & 1),
              r.tailMode === `visible` || r.tailMode === `collapsed` || !n || I
                ? Ho(t, o)
                : ((n = o), O(Po, t), O(Vo, n), Fo === null && (Fo = t)),
              I && ra(t, r.treeForkCount),
              e
            );
          }
          return H(t), null;
        case 22:
        case 23:
          return (
            Bo(t),
            No(),
            (r = t.memoizedState !== null),
            e === null
              ? r && (t.flags |= 8192)
              : (e.memoizedState !== null) !== r && (t.flags |= 8192),
            r
              ? n & 536870912 &&
                !(t.flags & 128) &&
                (H(t), t.subtreeFlags & 6 && (t.flags |= 8192))
              : H(t),
            (n = t.updateQueue),
            n !== null && vl(t, n.retryQueue),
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
            e !== null && ke(Ja),
            null
          );
        case 24:
          return (
            (n = null),
            e !== null && (n = e.memoizedState.cache),
            t.memoizedState.cache !== n && (t.flags |= 2048),
            Ca(Pa),
            H(t),
            null
          );
        case 25:
          return null;
        case 30:
          return (t.flags |= 33554432), H(t), null;
      }
      throw Error(i(156, t.tag));
    }
    function xl(e, t) {
      switch ((oa(t), t.tag)) {
        case 1:
          return (
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 3:
          return (
            Ca(Pa),
            Ne(),
            (e = t.flags),
            e & 65536 && !(e & 128) ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 26:
        case 27:
        case 5:
          return Fe(t), null;
        case 31:
          if (t.memoizedState !== null) {
            if ((Bo(t), t.alternate === null)) throw Error(i(340));
            ga();
          }
          return (
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 13:
          if (
            (Bo(t), (e = t.memoizedState), e !== null && e.dehydrated !== null)
          ) {
            if (t.alternate === null) throw Error(i(340));
            ga();
          }
          return (
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 19:
          return (
            Uo(t),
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
          return Ne(), null;
        case 10:
          return Ca(t.type), null;
        case 22:
        case 23:
          return (
            Bo(t),
            No(),
            e !== null && ke(Ja),
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 24:
          return Ca(Pa), null;
        case 25:
          return null;
        default:
          return null;
      }
    }
    function Sl(e, t) {
      switch ((oa(t), t.tag)) {
        case 3:
          Ca(Pa), Ne();
          break;
        case 26:
        case 27:
        case 5:
          Fe(t);
          break;
        case 4:
          Ne();
          break;
        case 31:
          t.memoizedState !== null && Bo(t);
          break;
        case 13:
          Bo(t);
          break;
        case 19:
          Uo(t);
          break;
        case 10:
          Ca(t.type);
          break;
        case 22:
        case 23:
          Bo(t), No(), e !== null && ke(Ja);
          break;
        case 24:
          Ca(Pa);
      }
    }
    function Cl(e, t) {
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
    function wl(e, t, n) {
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
    function Tl(e) {
      var t = e.updateQueue;
      if (t !== null) {
        var n = e.stateNode;
        try {
          Oo(t, n);
        } catch (t) {
          Z(e, e.return, t);
        }
      }
    }
    function El(e, t, n) {
      (n.props = Ec(e.type, e.memoizedProps)), (n.state = e.memoizedState);
      try {
        n.componentWillUnmount();
      } catch (n) {
        Z(e, t, n);
      }
    }
    function Dl(e, t) {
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
                a = Si(e.memoizedProps, i);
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
    function Ol(e, t) {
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
    function kl(e, t) {
      if (
        (e.tag === 5 || e.tag === 27 || e.tag === 6) &&
        e.alternate === null &&
        t !== null
      )
        for (var n = 0; n < t.length; n++) em(e.stateNode, t[n]);
    }
    function Al(e) {
      for (
        var t = e.return;
        t !== null && (Nl(t) && em(e.stateNode, t.stateNode), !Ml(t));

      )
        t = t.return;
    }
    function jl(e) {
      for (
        var t = e.return;
        t !== null && (Nl(t) && tm(e.stateNode, t.stateNode), !Ml(t));

      )
        t = t.return;
    }
    function Ml(e) {
      return e.tag === 5 || e.tag === 3 || e.tag === 27;
    }
    function Nl(e) {
      return e && e.tag === 7 && e.stateNode !== null;
    }
    function Pl(e) {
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
    function Fl(e, t, n) {
      try {
        var r = e.stateNode;
        ip(r, e.type, n, t), (r[At] = t);
      } catch (t) {
        Z(e, e.return, t);
      }
    }
    function Il(e) {
      return (
        e.tag === 5 ||
        e.tag === 3 ||
        e.tag === 26 ||
        (e.tag === 27 && Sp(e.type)) ||
        e.tag === 4
      );
    }
    function Ll(e) {
      a: for (;;) {
        for (; e.sibling === null; ) {
          if (e.return === null || Il(e.return)) return null;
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
    function Rl(e, t, n, r) {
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
              n != null || t.onclick !== null || (t.onclick = Cn)),
          kl(e, r),
          (P = !0);
      else if (
        i !== 4 &&
        (i === 27 &&
          (kl(e, r), (r = null), Sp(e.type) && ((n = e.stateNode), (t = null))),
        (e = e.child),
        e !== null)
      )
        for (Rl(e, t, n, r), e = e.sibling; e !== null; )
          Rl(e, t, n, r), (e = e.sibling);
    }
    function zl(e, t, n, r) {
      var i = e.tag;
      if (i === 5 || i === 6)
        (i = e.stateNode),
          t ? n.insertBefore(i, t) : n.appendChild(i),
          kl(e, r),
          (P = !0);
      else if (
        i !== 4 &&
        (i === 27 && (kl(e, r), (r = null), Sp(e.type) && (n = e.stateNode)),
        (e = e.child),
        e !== null)
      )
        for (zl(e, t, n, r), e = e.sibling; e !== null; )
          zl(e, t, n, r), (e = e.sibling);
    }
    function Bl(e) {
      var t = e.stateNode,
        n = e.memoizedProps;
      try {
        for (var r = e.type, i = t.attributes; i.length; )
          t.removeAttributeNode(i[0]);
        np(t, r, n), (t[kt] = e), (t[At] = n);
      } catch (t) {
        Z(e, e.return, t);
      }
    }
    var Vl = !1,
      Hl = null;
    function Ul(e) {
      (e.tag === 30 || e.subtreeFlags & 33554432) && (Vl = !0);
    }
    var Wl = null;
    function Gl() {
      var e = Wl;
      return (Wl = null), e;
    }
    var Kl = 0;
    function ql(e, t, n, r, i) {
      return (Kl = 0), Jl(e.child, t, n, r, i);
    }
    function Jl(e, t, n, r, i) {
      for (var a = !1; e !== null; ) {
        if (e.tag === 5) {
          var o = e.stateNode;
          if (r !== null) {
            var s = Op(o);
            r.push(s), s.view && (a = !0);
          } else a || (Op(o).view && (a = !0));
          (Vl = !0), Tp(o, Kl === 0 ? t : t + `_` + Kl, n), Kl++;
        } else
          (e.tag === 22 && e.memoizedState !== null) ||
            (e.tag === 30 && i) ||
            (Jl(e.child, t, n, r, i) && (a = !0));
        e = e.sibling;
      }
      return a;
    }
    function Yl(e, t) {
      for (; e !== null; )
        e.tag === 5
          ? Ep(e.stateNode, e.memoizedProps)
          : (e.tag === 22 && e.memoizedState !== null) ||
            (e.tag === 30 && t) ||
            Yl(e.child, t),
          (e = e.sibling);
    }
    function Xl(e) {
      if (e.subtreeFlags & 18874368)
        for (e = e.child; e !== null; ) {
          if (
            (e.tag !== 22 || e.memoizedState === null) &&
            (Xl(e), e.tag === 30 && e.flags & 18874368 && e.stateNode.paired)
          ) {
            var t = e.memoizedProps;
            if (t.name == null || t.name === `auto`) throw Error(i(544));
            var n = t.name;
            (t = wi(t.default, t.share)),
              t !== `none` && (ql(e, n, t, null, !1) || Yl(e.child, !1));
          }
          e = e.sibling;
        }
    }
    function Zl(e, t) {
      if (e.tag === 30) {
        var n = e.stateNode,
          r = e.memoizedProps,
          i = Si(r, n),
          a = wi(r.default, n.paired ? r.share : r.enter);
        a === `none`
          ? Xl(e)
          : ql(e, i, a, null, !1)
          ? (Xl(e), n.paired || t || Nd(e, r.onEnter))
          : Yl(e.child, !1);
      } else if (e.subtreeFlags & 33554432)
        for (e = e.child; e !== null; ) Zl(e, t), (e = e.sibling);
      else Xl(e);
    }
    function Ql(e) {
      if (Hl !== null && Hl.size !== 0) {
        var t = Hl;
        if (e.subtreeFlags & 18874368)
          for (e = e.child; e !== null; ) {
            if (e.tag !== 22 || e.memoizedState === null) {
              if (e.tag === 30 && e.flags & 18874368) {
                var n = e.memoizedProps,
                  r = n.name;
                if (r != null && r !== `auto`) {
                  var i = t.get(r);
                  if (i !== void 0) {
                    var a = wi(n.default, n.share);
                    if (
                      (a !== `none` &&
                        (ql(e, r, a, null, !1)
                          ? ((a = e.stateNode),
                            (i.paired = a),
                            (a.paired = i),
                            Nd(e, n.onShare))
                          : Yl(e.child, !1)),
                      t.delete(r),
                      t.size === 0)
                    )
                      break;
                  }
                }
              }
              Ql(e);
            }
            e = e.sibling;
          }
      }
    }
    function $l(e) {
      if (e.tag === 30) {
        var t = e.memoizedProps,
          n = Si(t, e.stateNode),
          r = Hl === null ? void 0 : Hl.get(n),
          i = wi(t.default, r === void 0 ? t.exit : t.share);
        i !== `none` &&
          (ql(e, n, i, null, !1)
            ? r === void 0
              ? Nd(e, t.onExit)
              : ((i = e.stateNode),
                (r.paired = i),
                (i.paired = r),
                Hl.delete(n),
                Nd(e, t.onShare))
            : Yl(e.child, !1)),
          Hl !== null && Ql(e);
      } else if (e.subtreeFlags & 33554432)
        for (e = e.child; e !== null; ) $l(e), (e = e.sibling);
      else Hl !== null && Ql(e);
    }
    function eu(e) {
      for (e = e.child; e !== null; ) {
        if (e.tag === 30) {
          var t = e.memoizedProps,
            n = Si(t, e.stateNode);
          (t = wi(t.default, t.update)),
            (e.flags &= -5),
            t !== `none` && ql(e, n, t, (e.memoizedState = []), !1);
        } else e.subtreeFlags & 33554432 && eu(e);
        e = e.sibling;
      }
    }
    function tu(e) {
      if (e.subtreeFlags & 18874368)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && e.flags & 18874368) {
              var t = e.stateNode;
              t.paired !== null && ((t.paired = null), Yl(e.child, !1));
            }
            tu(e);
          }
          e = e.sibling;
        }
    }
    function nu(e) {
      if (e.tag === 30) (e.stateNode.paired = null), Yl(e.child, !1), tu(e);
      else if (e.subtreeFlags & 33554432)
        for (e = e.child; e !== null; ) nu(e), (e = e.sibling);
      else tu(e);
    }
    function ru(e) {
      for (e = e.child; e !== null; )
        e.tag === 30 ? Yl(e.child, !1) : e.subtreeFlags & 33554432 && ru(e),
          (e = e.sibling);
    }
    function iu(e, t, n, r, i, a, o) {
      for (var s = !1; t !== null; ) {
        if (t.tag === 5) {
          var c = t.stateNode;
          if (a !== null && Kl < a.length) {
            var l = a[Kl],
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
          e.flags & 4 && Tp(c, Kl === 0 ? n : n + `_` + Kl, i),
            (s && e.flags & 4) ||
              (Wl === null && (Wl = []),
              Wl.push(c, Kl === 0 ? r : r + `_` + Kl, t.memoizedProps)),
            Kl++;
        } else
          (t.tag !== 22 || t.memoizedState === null) &&
            (t.tag === 30 && o
              ? (e.flags |= t.flags & 32)
              : iu(e, t.child, n, r, i, a, o) && (s = !0));
        t = t.sibling;
      }
      return s;
    }
    function au(e, t) {
      for (e = e.child; e !== null; ) {
        if (e.tag === 30) {
          var n = e.memoizedProps,
            r = e.stateNode,
            i = Si(n, r),
            a = wi(n.default, n.update);
          if (t) {
            r = r.clones;
            var o = r === null ? null : r.map(kp);
          } else (o = e.memoizedState), (e.memoizedState = null);
          r = e;
          var s = e.child;
          (Kl = 0),
            (i = iu(r, s, i, i, a, o, !1)),
            e.flags & 4 && i && (t || Nd(e, n.onUpdate));
        } else e.subtreeFlags & 33554432 && au(e, t);
        e = e.sibling;
      }
    }
    var ou = !1,
      U = !1,
      su = !1,
      cu = !1,
      lu = typeof WeakSet == `function` ? WeakSet : Set,
      uu = null,
      du = !1,
      fu = !1,
      pu = !1,
      mu = !1;
    function hu(e, t, n) {
      if (((e = e.containerInfo), (sp = gh), (e = Qr(e)), $r(e))) {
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
          uu = t,
          t = n ? 9270 : 1024;
        uu !== null;

      ) {
        if (((e = uu), n && ((r = e.deletions), r !== null)))
          for (a = 0; a < r.length; a++) n && $l(r[a]);
        if (e.alternate === null && e.flags & 2) n && Ul(e), gu(n);
        else {
          if (e.tag === 22) {
            if (((r = e.alternate), e.memoizedState !== null)) {
              r !== null && r.memoizedState === null && n && $l(r), gu(n);
              continue;
            }
            if (r !== null && r.memoizedState !== null) {
              n && Ul(e), gu(n);
              continue;
            }
          }
          (r = e.child),
            (e.subtreeFlags & t) !== 0 && r !== null
              ? ((r.return = e), (uu = r))
              : (n && eu(e), gu(n));
        }
      }
      Hl = null;
    }
    function gu(e) {
      for (; uu !== null; ) {
        var t = uu,
          n = e,
          r = t.alternate,
          a = t.flags;
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (a & 1024 && r !== null) {
              (n = void 0), (a = r.memoizedProps), (r = r.memoizedState);
              var o = t.stateNode;
              try {
                var s = Ec(t.type, a);
                (n = o.getSnapshotBeforeUpdate(s, r)),
                  (o.__reactInternalSnapshotBeforeUpdate = n);
              } catch (e) {
                Z(t, t.return, e);
              }
            }
            break;
          case 3:
            if (a & 1024) {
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
              ((n = Si(r.memoizedProps, r.stateNode)),
              (a = t.memoizedProps),
              (a = wi(a.default, a.update)),
              a !== `none` && ql(r, n, a, (r.memoizedState = []), !0));
            break;
          default:
            if (a & 1024) throw Error(i(163));
        }
        if (((r = t.sibling), r !== null)) {
          (r.return = t.return), (uu = r);
          break;
        }
        uu = t.return;
      }
    }
    function _u(e, t, n) {
      var r = n.flags;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          Iu(e, n), r & 4 && Cl(5, n);
          break;
        case 1:
          if ((Iu(e, n), r & 4)) {
            if (((e = n.stateNode), t === null))
              try {
                e.componentDidMount();
              } catch (e) {
                Z(n, n.return, e);
              }
            else {
              var i = Ec(n.type, t.memoizedProps);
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
          r & 64 && Tl(n), r & 512 && Dl(n, n.return);
          break;
        case 3:
          if ((Iu(e, n), r & 64 && ((e = n.updateQueue), e !== null))) {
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
              Oo(e, t);
            } catch (e) {
              Z(n, n.return, e);
            }
          }
          break;
        case 27:
          t === null && r & 4 && Bl(n);
        case 26:
        case 5:
          Iu(e, n), t === null && r & 4 && Pl(n), r & 512 && Dl(n, n.return);
          break;
        case 12:
          Iu(e, n);
          break;
        case 31:
          Iu(e, n), r & 4 && Tu(e, n);
          break;
        case 13:
          Iu(e, n),
            r & 4 && Eu(e, n),
            r & 64 &&
              ((e = n.memoizedState),
              e !== null &&
                ((e = e.dehydrated),
                e !== null && ((n = _f.bind(null, n)), cm(e, n))));
          break;
        case 22:
          if (((r = n.memoizedState !== null || ou), !r)) {
            var a = (t !== null && t.memoizedState !== null) || U;
            (t = ou),
              (i = U),
              (ou = r),
              (U = a) && !i
                ? ((r = 2), n.subtreeFlags & 8772 && (r |= 1), Ru(e, n, r))
                : Iu(e, n),
              (ou = t),
              (U = i);
          }
          break;
        case 30:
          Iu(e, n), r & 512 && Dl(n, n.return);
          break;
        case 7:
          r & 512 && Dl(n, n.return);
        default:
          Iu(e, n);
      }
    }
    function vu(e, t) {
      for (e = e.child; e !== null; ) yu(e, t), (e = e.sibling);
    }
    function yu(e, t) {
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
          bu(e, t);
          break;
        case 6:
          try {
            (e.stateNode.nodeValue = t ? `` : e.memoizedProps), (P = !0);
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
          e.memoizedState === null && vu(e, t);
          break;
        default:
          vu(e, t);
      }
    }
    function bu(e, t) {
      if (e.subtreeFlags & 67108864)
        for (e = e.child; e !== null; ) {
          a: {
            var n = e,
              r = t;
            switch (n.tag) {
              case 4:
                yu(n, r);
                break a;
              case 22:
                n.memoizedState === null && bu(n, r);
                break a;
              default:
                bu(n, r);
            }
          }
          e = e.sibling;
        }
    }
    function xu(e) {
      var t = e.alternate;
      t !== null && ((e.alternate = null), xu(t)),
        (e.child = null),
        (e.deletions = null),
        (e.sibling = null),
        e.tag === 5 && ((t = e.stateNode), t !== null && Lt(t)),
        (e.stateNode = null),
        (e.return = null),
        (e.dependencies = null),
        (e.memoizedProps = null),
        (e.memoizedState = null),
        (e.pendingProps = null),
        (e.stateNode = null),
        (e.updateQueue = null);
    }
    var W = null,
      Su = !1;
    function Cu(e, t, n) {
      for (n = n.child; n !== null; ) wu(e, t, n), (n = n.sibling);
    }
    function wu(e, t, n) {
      if (j && typeof j.onCommitFiberUnmount == `function`)
        try {
          j.onCommitFiberUnmount(rt, n);
        } catch {}
      switch (n.tag) {
        case 26:
          U || Ol(n, t),
            Cu(e, t, n),
            n.memoizedState
              ? n.memoizedState.count--
              : n.stateNode &&
                !U &&
                ((n = n.stateNode), n.parentNode.removeChild(n));
          break;
        case 27:
          U || Ol(n, t), jl(n);
          var r = W,
            i = Su;
          Sp(n.type) && ((W = n.stateNode), (Su = !1)),
            Cu(e, t, n),
            gm(n.stateNode, n.type, n.memoizedProps),
            (W = r),
            (Su = i);
          break;
        case 5:
          U || Ol(n, t), jl(n);
        case 6:
          if (
            (n.tag === 6 && jl(n),
            (r = W),
            (i = Su),
            (W = null),
            Cu(e, t, n),
            (W = r),
            (Su = i),
            W !== null)
          ) {
            if (Su)
              try {
                (W.nodeType === 9
                  ? W.body
                  : W.nodeName === `HTML`
                  ? W.ownerDocument.body
                  : W
                ).removeChild(n.stateNode),
                  (P = !0);
              } catch (e) {
                Z(n, t, e);
              }
            else
              try {
                W.removeChild(n.stateNode), (P = !0);
              } catch (e) {
                Z(n, t, e);
              }
          }
          break;
        case 18:
          W !== null &&
            (Su
              ? ((e = W),
                Cp(
                  e.nodeType === 9
                    ? e.body
                    : e.nodeName === `HTML`
                    ? e.ownerDocument.body
                    : e,
                  n.stateNode
                ),
                Hh(e))
              : Cp(W, n.stateNode));
          break;
        case 4:
          (r = W),
            (i = Su),
            (W = n.stateNode.containerInfo),
            (Su = !0),
            Cu(e, t, n),
            (W = r),
            (Su = i);
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          wl(2, n, t), U || wl(4, n, t), Cu(e, t, n);
          break;
        case 1:
          U ||
            (Ol(n, t),
            (r = n.stateNode),
            typeof r.componentWillUnmount == `function` && El(n, t, r)),
            Cu(e, t, n);
          break;
        case 21:
          Cu(e, t, n);
          break;
        case 22:
          (U = (r = U) || n.memoizedState !== null), Cu(e, t, n), (U = r);
          break;
        case 30:
          Ol(n, t), Cu(e, t, n);
          break;
        case 7:
          U || Ol(n, t), Cu(e, t, n);
          break;
        default:
          Cu(e, t, n);
      }
    }
    function Tu(e, t) {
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
    function Eu(e, t) {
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
    function Du(e) {
      switch (e.tag) {
        case 31:
        case 13:
        case 19:
          var t = e.stateNode;
          return t === null && (t = e.stateNode = new lu()), t;
        case 22:
          return (
            (e = e.stateNode),
            (t = e._retryCache),
            t === null && (t = e._retryCache = new lu()),
            t
          );
        default:
          throw Error(i(435, e.tag));
      }
    }
    function Ou(e, t) {
      var n = Du(e);
      t.forEach(function (t) {
        if (!n.has(t)) {
          n.add(t);
          var r = vf.bind(null, e, t);
          t.then(r, r);
        }
      });
    }
    function ku(e, t, n) {
      var r = t.deletions;
      if (r !== null)
        for (var a = 0; a < r.length; a++) {
          var o = r[a],
            s = e,
            c = t,
            l = c;
          a: for (; l !== null; ) {
            switch (l.tag) {
              case 27:
                if (Sp(l.type)) {
                  (W = l.stateNode), (Su = !1);
                  break a;
                }
                break;
              case 5:
                (W = l.stateNode), (Su = !1);
                break a;
              case 3:
              case 4:
                (W = l.stateNode.containerInfo), (Su = !0);
                break a;
            }
            l = l.return;
          }
          if (W === null) throw Error(i(160));
          wu(s, c, o),
            (W = null),
            (Su = !1),
            (s = o.alternate),
            s !== null && (s.return = null),
            (o.return = null);
        }
      if (t.subtreeFlags & 13886)
        for (t = t.child; t !== null; ) ju(t, e, n), (t = t.sibling);
    }
    var Au = null;
    function ju(e, t, n) {
      var r = e.alternate,
        a = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          if (
            a & 4 &&
            ((r = e.updateQueue),
            (r = r === null ? null : r.events),
            r !== null)
          )
            for (var o = 0; o < r.length; o++) {
              var s = r[o];
              s.ref.impl = s.nextImpl;
            }
          ku(t, e, n),
            Mu(e),
            a & 4 && (wl(3, e, e.return), Cl(3, e), wl(5, e, e.return));
          break;
        case 1:
          ku(t, e, n),
            Mu(e),
            a & 512 && (U || r === null || Ol(r, r.return)),
            a & 64 &&
              ou &&
              ((e = e.updateQueue),
              e !== null &&
                ((t = e.callbacks),
                t !== null &&
                  ((n = e.shared.hiddenCallbacks),
                  (e.shared.hiddenCallbacks = n === null ? t : n.concat(t)))));
          break;
        case 26:
          if (
            ((o = Au),
            ku(t, e, n),
            Mu(e),
            a & 512 && (U || r === null || Ol(r, r.return)),
            a & 4)
          ) {
            if (
              ((a = r === null ? null : r.memoizedState),
              (n = e.memoizedState),
              r === null)
            ) {
              if (n === null) {
                if (e.stateNode === null) {
                  if (ou)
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
                        (a = o.ownerDocument || o);
                      b: switch (t) {
                        case `title`:
                          (r = a.getElementsByTagName(`title`)[0]),
                            (!r ||
                              r[Ft] ||
                              r[kt] ||
                              r.namespaceURI === `http://www.w3.org/2000/svg` ||
                              r.hasAttribute(`itemprop`)) &&
                              ((r = a.createElement(t)),
                              a.head.insertBefore(
                                r,
                                a.querySelector(`head > title`)
                              )),
                            np(r, t, n),
                            (r[kt] = e),
                            Ht(r),
                            (t = r);
                          break a;
                        case `link`:
                          if (
                            (o = Gm(`link`, `href`, a).get(t + (n.href || ``)))
                          ) {
                            for (s = 0; s < o.length; s++)
                              if (
                                ((r = o[s]),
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
                                o.splice(s, 1);
                                break b;
                              }
                          }
                          (r = a.createElement(t)),
                            np(r, t, n),
                            a.head.appendChild(r);
                          break;
                        case `meta`:
                          if (
                            (o = Gm(`meta`, `content`, a).get(
                              t + (n.content || ``)
                            ))
                          ) {
                            for (s = 0; s < o.length; s++)
                              if (
                                ((r = o[s]),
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
                                o.splice(s, 1);
                                break b;
                              }
                          }
                          (r = a.createElement(t)),
                            np(r, t, n),
                            a.head.appendChild(r);
                          break;
                        default:
                          throw Error(i(468, t));
                      }
                      (r[kt] = e), Ht(r), (t = r);
                    }
                    e.stateNode = t;
                  }
                } else ou || Km(o, e.type, e.stateNode);
              } else e.stateNode = Bm(o, n, e.memoizedProps);
            } else
              a === n
                ? n === null &&
                  e.stateNode !== null &&
                  Fl(e, e.memoizedProps, r.memoizedProps)
                : (a === null
                    ? ((t = r.stateNode),
                      t === null || U || t.parentNode.removeChild(t))
                    : a.count--,
                  n === null
                    ? ou || Km(o, e.type, e.stateNode)
                    : Bm(o, n, e.memoizedProps));
          }
          break;
        case 27:
          ku(t, e, n),
            Mu(e),
            a & 512 && (U || r === null || Ol(r, r.return)),
            r !== null && a & 4 && Fl(e, e.memoizedProps, r.memoizedProps);
          break;
        case 5:
          if (
            ((o = su),
            (su = !1),
            ku(t, e, n),
            (su = o),
            Mu(e),
            a & 512 && (U || r === null || Ol(r, r.return)),
            e.flags & 32)
          ) {
            t = e.stateNode;
            try {
              hn(t, ``), (P = !0);
            } catch (t) {
              Z(e, e.return, t);
            }
          }
          a & 4 &&
            e.stateNode != null &&
            ((t = e.memoizedProps), Fl(e, t, r === null ? t : r.memoizedProps)),
            a & 1024 && (cu = !0);
          break;
        case 6:
          if ((ku(t, e, n), Mu(e), a & 4)) {
            if (e.stateNode === null) throw Error(i(162));
            (t = e.memoizedProps), (n = e.stateNode);
            try {
              (n.nodeValue = t), (P = !0);
            } catch (t) {
              Z(e, e.return, t);
            }
          }
          break;
        case 3:
          if (
            ((P = !1),
            (Wm = null),
            (o = Au),
            (Au = bm(t.containerInfo)),
            ku(t, e, n),
            (Au = o),
            Mu(e),
            a & 4 && r !== null && r.memoizedState.isDehydrated)
          )
            try {
              Hh(t.containerInfo);
            } catch (t) {
              Z(e, e.return, t);
            }
          cu && ((cu = !1), Nu(e)), (P = !1);
          break;
        case 4:
          (a = su),
            (su = ou),
            (r = Zt()),
            (o = Au),
            (Au = bm(e.stateNode.containerInfo)),
            ku(t, e, n),
            Mu(e),
            (Au = o),
            P && fu && (pu = !0),
            (P = r),
            (su = a);
          break;
        case 12:
          ku(t, e, n), Mu(e);
          break;
        case 31:
          ku(t, e, n),
            Mu(e),
            a & 4 &&
              ((t = e.updateQueue),
              t !== null && ((e.updateQueue = null), Ou(e, t)));
          break;
        case 13:
          ku(t, e, n),
            Mu(e),
            e.child.flags & 8192 &&
              (e.memoizedState !== null) !=
                (r !== null && r.memoizedState !== null) &&
              (md = Je()),
            a & 4 &&
              ((t = e.updateQueue),
              t !== null && ((e.updateQueue = null), Ou(e, t)));
          break;
        case 22:
          (o = e.memoizedState !== null),
            (s = r !== null && r.memoizedState !== null);
          var c = ou,
            l = U,
            u = su;
          (ou = c || o),
            (su = u || o),
            (U = l || s),
            ku(t, e, n),
            (U = l),
            (su = u),
            (ou = c),
            Mu(e),
            a & 8192 &&
              ((t = e.stateNode),
              (t._visibility = o ? t._visibility & -2 : t._visibility | 1),
              !o ||
                r === null ||
                s ||
                ou ||
                U ||
                ((t = s || U),
                (n = ou),
                (r = U),
                (ou = o || ou),
                (U = t),
                Lu(e, 2),
                (ou = n),
                (U = r)),
              (!o && su) || vu(e, o)),
            a & 4 &&
              ((t = e.updateQueue),
              t !== null &&
                ((n = t.retryQueue),
                n !== null && ((t.retryQueue = null), Ou(e, n))));
          break;
        case 19:
          ku(t, e, n),
            Mu(e),
            a & 4 &&
              ((t = e.updateQueue),
              t !== null && ((e.updateQueue = null), Ou(e, t)));
          break;
        case 30:
          a & 512 && (U || r === null || Ol(r, r.return)),
            (a = Zt()),
            (o = fu),
            (s = (n & 335544064) === n),
            (c = e.memoizedProps),
            (fu = s && wi(c.default, c.update) !== `none`),
            ku(t, e, n),
            Mu(e),
            s && r !== null && P && (e.flags |= 4),
            (fu = o),
            (P = a);
          break;
        case 21:
          break;
        case 7:
          a & 512 && (U || r === null || Ol(r, r.return)),
            r && r.stateNode !== null && (r.stateNode._fragmentFiber = e);
        default:
          ku(t, e, n), Mu(e);
      }
    }
    function Mu(e) {
      var t = e.flags;
      if (t & 2) {
        try {
          for (var n, r = e.return; r !== null; ) {
            if (Il(r)) {
              n = r;
              break;
            }
            r = r.return;
          }
          r = null;
          for (var a = e.return; a !== null; ) {
            if (Nl(a)) {
              var o = a.stateNode;
              r === null ? (r = [o]) : r.push(o);
            }
            if (Ml(a)) break;
            a = a.return;
          }
          var s = r;
          if (n == null) throw Error(i(160));
          switch (n.tag) {
            case 27:
              var c = n.stateNode;
              zl(e, Ll(e), c, s);
              break;
            case 5:
              var l = n.stateNode;
              n.flags & 32 && (hn(l, ``), (n.flags &= -33)), zl(e, Ll(e), l, s);
              break;
            case 3:
            case 4:
              var u = n.stateNode.containerInfo;
              Rl(e, Ll(e), u, s);
              break;
            default:
              throw Error(i(161));
          }
        } catch (t) {
          Z(e, e.return, t);
        }
        e.flags &= -3;
      }
      t & 4096 && (e.flags &= -4097);
    }
    function Nu(e) {
      if (e.subtreeFlags & 1024)
        for (e = e.child; e !== null; ) {
          var t = e;
          Nu(t),
            t.tag === 5 &&
              t.flags & 1024 &&
              ((t = t.stateNode), (gh = !0), t.reset(), (gh = !1)),
            (e = e.sibling);
        }
    }
    function Pu(e, t) {
      if (t.subtreeFlags & 9270)
        for (t = t.child; t !== null; ) Fu(t, e), (t = t.sibling);
      else au(t, !1);
    }
    function Fu(e, t) {
      var n = e.alternate;
      if (n === null) Zl(e, !1);
      else
        switch (e.tag) {
          case 3:
            if (((mu = du = !1), Gl(), Pu(t, e), !du && !pu)) {
              if (((e = Wl), e !== null))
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
                (mu = !0);
            }
            Wl = null;
            break;
          case 5:
            Pu(t, e);
            break;
          case 4:
            (r = du), (du = !1), Pu(t, e), du && (pu = !0), (du = r);
            break;
          case 22:
            e.memoizedState === null &&
              (n.memoizedState === null ? Pu(t, e) : Zl(e, !1));
            break;
          case 30:
            (r = du), (i = Gl()), (du = !1), Pu(t, e), du && (e.flags |= 4);
            var a = e.memoizedProps,
              o = e.stateNode;
            (t = Si(a, o)), (o = Si(n.memoizedProps, o));
            var s = wi(a.default, a.update);
            s === `none`
              ? (t = !1)
              : ((a = n.memoizedState),
                (n.memoizedState = null),
                (n = e.child),
                (Kl = 0),
                (t = iu(e, n, t, o, s, a, !0)),
                Kl !== (a === null ? 0 : a.length) && (e.flags |= 32)),
              e.flags & 4 && t
                ? (Nd(e, e.memoizedProps.onUpdate), (Wl = i))
                : i !== null && (i.push.apply(i, Wl), (Wl = i)),
              (du = e.flags & 32 ? !0 : r);
            break;
          default:
            Pu(t, e);
        }
    }
    function Iu(e, t) {
      if (t.subtreeFlags & 8772)
        for (t = t.child; t !== null; ) _u(e, t.alternate, t), (t = t.sibling);
    }
    function Lu(e, t) {
      for (e = e.child; e !== null; ) {
        var n = e,
          r = t;
        switch (n.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            wl(4, n, n.return), Lu(n, r);
            break;
          case 1:
            Ol(n, n.return);
            var i = n.stateNode;
            typeof i.componentWillUnmount == `function` && El(n, n.return, i),
              Lu(n, r);
            break;
          case 27:
            r & 2 && gm(n.stateNode, n.type, n.memoizedProps);
          case 5:
            Ol(n, n.return), (n.tag !== 5 && n.tag !== 27) || jl(n), Lu(n, r);
            break;
          case 6:
            jl(n);
            break;
          case 26:
            Ol(n, n.return),
              (i = n.stateNode),
              n.memoizedState !== null ||
                i === null ||
                U ||
                i.parentNode.removeChild(i),
              Lu(n, r);
            break;
          case 22:
            n.memoizedState === null && Lu(n, r);
            break;
          case 30:
            Ol(n, n.return), Lu(n, r);
            break;
          case 7:
            Ol(n, n.return);
          default:
            Lu(n, r);
        }
        e = e.sibling;
      }
    }
    function Ru(e, t, n) {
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
            Ru(i, a, n), Cl(4, a);
            break;
          case 1:
            if (
              (Ru(i, a, n),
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
                    Do(l[i], c);
              } catch (e) {
                Z(r, r.return, e);
              }
            }
            s && o & 64 && Tl(a), Dl(a, a.return);
            break;
          case 27:
            n & 2 && Bl(a);
          case 5:
            (a.tag !== 5 && a.tag !== 27) || Al(a),
              Ru(i, a, n),
              s && r === null && o & 4 && Pl(a),
              Dl(a, a.return);
            break;
          case 6:
            Al(a);
            break;
          case 26:
            (c = a.stateNode),
              a.memoizedState !== null ||
                c === null ||
                ou ||
                Km(bm(c.ownerDocument), a.type, c),
              Ru(i, a, n),
              s && r === null && o & 4 && Pl(a),
              Dl(a, a.return);
            break;
          case 12:
            Ru(i, a, n);
            break;
          case 31:
            Ru(i, a, n), s && o & 4 && Tu(i, a);
            break;
          case 13:
            Ru(i, a, n), s && o & 4 && Eu(i, a);
            break;
          case 22:
            a.memoizedState === null && Ru(i, a, n), Dl(a, a.return);
            break;
          case 30:
            Ru(i, a, n), Dl(a, a.return);
            break;
          case 7:
            Dl(a, a.return);
          default:
            Ru(i, a, n);
        }
        t = t.sibling;
      }
    }
    function zu(e, t) {
      var n = null;
      e !== null &&
        e.memoizedState !== null &&
        e.memoizedState.cachePool !== null &&
        (n = e.memoizedState.cachePool.pool),
        (e = null),
        t.memoizedState !== null &&
          t.memoizedState.cachePool !== null &&
          (e = t.memoizedState.cachePool.pool),
        e !== n && (e != null && e.refCount++, n != null && Ia(n));
    }
    function G(e, t) {
      (e = null),
        t.alternate !== null && (e = t.alternate.memoizedState.cache),
        (t = t.memoizedState.cache),
        t !== e && (t.refCount++, e != null && Ia(e));
    }
    function Bu(e, t, n, r) {
      var i = (n & 335544064) === n;
      if (t.subtreeFlags & (i ? 10262 : 10256))
        for (t = t.child; t !== null; ) Vu(e, t, n, r), (t = t.sibling);
      else i && ru(t);
    }
    function Vu(e, t, n, r) {
      var i = (n & 335544064) === n;
      i &&
        t.alternate === null &&
        t.return !== null &&
        t.return.alternate !== null &&
        nu(t);
      var a = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          Bu(e, t, n, r), a & 2048 && Cl(9, t);
          break;
        case 1:
          Bu(e, t, n, r);
          break;
        case 3:
          Bu(e, t, n, r),
            i &&
              mu &&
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
              t !== a && (t.refCount++, a != null && Ia(a)));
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
              ? (i && s !== null && s.memoizedState !== null && nu(t),
                o._visibility & 2
                  ? Bu(e, t, n, r)
                  : ((o._visibility |= 2),
                    Hu(e, t, n, r, !!(t.subtreeFlags & 10256) || !1)))
              : (i && s !== null && s.memoizedState === null && nu(s),
                o._visibility & 2 ? Bu(e, t, n, r) : Uu(e, t)),
            a & 2048 && zu(s, t);
          break;
        case 24:
          Bu(e, t, n, r), a & 2048 && G(t.alternate, t);
          break;
        case 30:
          i &&
            ((a = t.alternate),
            a !== null && (Yl(a.child, !0), Yl(t.child, !0))),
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
            Hu(a, o, s, c, i), Cl(8, o);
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
              i && l & 2048 && zu(o.alternate, o);
            break;
          case 24:
            Hu(a, o, s, c, i), i && l & 2048 && G(o.alternate, o);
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
              Uu(n, r), i & 2048 && zu(r.alternate, r);
              break;
            case 24:
              Uu(n, r), i & 2048 && G(r.alternate, r);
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
                : Qm(n, Au, e.memoizedState, e.memoizedProps));
          break;
        case 5:
          Gu(e, t, n),
            e.flags & Wu &&
              ((e = e.stateNode), (t & 335544128) === t && Zm(n, e));
          break;
        case 3:
        case 4:
          var r = Au;
          (Au = bm(e.stateNode.containerInfo)), Gu(e, t, n), (Au = r);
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
            (i.paired = null), Hl === null && (Hl = new Map()), Hl.set(r, i);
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
            (uu = r), Zu(r, e);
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
          Ju(e), e.flags & 2048 && wl(9, e, e.return);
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
            (uu = r), Zu(r, e);
          }
        qu(e);
      }
      for (e = e.child; e !== null; ) {
        switch (((t = e), t.tag)) {
          case 0:
          case 11:
          case 15:
            wl(8, t, t.return), Xu(t);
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
      for (; uu !== null; ) {
        var n = uu;
        switch (n.tag) {
          case 0:
          case 11:
          case 15:
            wl(8, n, t);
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
            Ia(n.memoizedState.cache);
        }
        if (((r = n.child), r !== null)) (r.return = n), (uu = r);
        else
          a: for (n = e; uu !== null; ) {
            r = uu;
            var i = r.sibling,
              a = r.return;
            if ((xu(r), r === n)) {
              uu = null;
              break a;
            }
            if (i !== null) {
              (i.return = a), (uu = i);
              break a;
            }
            uu = a;
          }
      }
    }
    var Qu = {
        getCacheForType: function (e) {
          var t = L(Pa),
            n = t.data.get(e);
          return n === void 0 && ((n = e()), t.data.set(e, n)), n;
        },
        cacheSignal: function () {
          return L(Pa).controller.signal;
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
      return K & 2 && Y !== 0 ? Y & -Y : E.T === null ? Et() : Pf();
    }
    function Md() {
      if (ld === 0) {
        if (!(Y & 536870912) || I) {
          var e = ut;
          (ut <<= 1), !(ut & 3932160) && (ut = 262144), (ld = e);
        } else ld = 536870912;
      }
      return (e = Po.current), e !== null && (e.flags |= 32), ld;
    }
    function Nd(e, t) {
      if (t != null) {
        var n = e.stateNode,
          r = n.ref;
        r === null && (r = n.ref = Pp(Si(e.memoizedProps, n))),
          Dd === null && (Dd = []),
          Dd.push(t.bind(null, r));
      }
    }
    function Pd(e, t, n) {
      ((e === q && (X === 2 || X === 9)) || e.cancelPendingCommit !== null) &&
        (Vd(e, 0), Rd(e, Y, ld, !1)),
        yt(e, n),
        (K & 2 && e === q) ||
          (e === q && (!(K & 2) && (sd |= n), ad === 4 && Rd(e, Y, ld, !1)),
          Ef(e));
    }
    function Fd(e, t, n) {
      if (K & 6) throw Error(i(327));
      var r = (!n && !(t & 127) && (t & e.expiredLanes) === 0) || mt(e, t),
        a = r ? Yd(e, t) : qd(e, t, !0),
        o = r;
      do {
        if (a === 0) {
          nd && !r && Rd(e, t, 0, !1);
          break;
        }
        if (((n = e.current.alternate), o && !Ld(n)))
          (a = qd(e, t, !1)), (o = !1);
        else {
          if (a === 2) {
            if (((o = t), e.errorRecoveryDisabledLanes & o)) var s = 0;
            else
              (s = e.pendingLanes & -536870913),
                (s = s === 0 ? (s & 536870912 ? 536870912 : 0) : s);
            if (s !== 0) {
              t = s;
              a: {
                var c = e;
                a = dd;
                var l = c.current.memoizedState.isDehydrated;
                if (
                  (l && (Vd(c, s).flags |= 256),
                  (s = qd(c, s, !1)),
                  s !== 2 && s !== 6)
                ) {
                  if (rd && !l) {
                    (c.errorRecoveryDisabledLanes |= o), (sd |= o), (a = 4);
                    break a;
                  }
                  (o = fd),
                    (fd = a),
                    o !== null &&
                      (fd === null ? (fd = o) : fd.push.apply(fd, o));
                }
                a = s;
              }
              if (((o = !1), a !== 2)) continue;
            }
          }
          if (a === 1) {
            Vd(e, 0), Rd(e, t, 0, !0);
            break;
          }
          a: {
            switch (((r = e), (o = a), o)) {
              case 0:
              case 1:
                throw Error(i(345));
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
                throw Error(i(329));
            }
            if ((t & 62914560) === t && ((a = md + 300 - Je()), 10 < a)) {
              if ((Rd(r, t, ld, !td), pt(r, 0, !0) !== 0)) break a;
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
                    o,
                    `Throttled`,
                    -0,
                    0
                  ),
                  a
                ));
              break a;
            }
            Id(r, n, fd, _d, pd, t, ld, sd, ud, td, o, null, -0, 0);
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
          unsuspend: Cn,
        }),
        (Hl = null),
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
            ? md - Je()
            : (a & 4194048) === a
            ? hd - Je()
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
              if (!Kr(a(), i)) return !1;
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
      (t = ht(e, t)),
        (t &= ~cd),
        (t &= ~sd),
        (e.suspendedLanes |= t),
        (e.pingedLanes &= ~t),
        r && (e.warmLanes |= t),
        (r = e.expirationTimes);
      for (var i = t; 0 < i; ) {
        var a = 31 - at(i),
          o = 1 << a;
        (r[a] = -1), (i &= ~o);
      }
      n !== 0 && xt(e, n, t);
    }
    function zd() {
      return K & 6 ? !0 : (Df(0, !1), !1);
    }
    function Bd() {
      if (J !== null) {
        if (X === 0) var e = J.return;
        else (e = J), (xa = ba = null), cs(e), (co = null), (lo = 0), (e = J);
        for (; e !== null; ) Sl(e.alternate, e), (e = e.return);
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
        (J = n = zi(e.current, null)),
        (Y = t),
        (X = 0),
        (ed = null),
        (td = !1),
        (nd = mt(e, t)),
        (rd = !1),
        (ud = ld = cd = sd = od = ad = 0),
        (fd = dd = null),
        (pd = !1),
        (id = ht(e, t)),
        ki(),
        n
      );
    }
    function Hd(e, t) {
      (R = null),
        (E.H = vc),
        t === Qa || t === eo
          ? ((t = oo()), (X = 3))
          : t === $a
          ? ((t = oo()), (X = 4))
          : (X =
              t === Fc
                ? 8
                : typeof t == `object` && t && typeof t.then == `function`
                ? 6
                : 1),
        (ed = t),
        J === null && ((ad = 1), Ac(e, qi(t, e.current)));
    }
    function Ud() {
      var e = Po.current;
      return e === null
        ? !0
        : (Y & 4194048) === Y
        ? Fo === null
        : (Y & 62914560) === Y || Y & 536870912
        ? e === Fo
        : !1;
    }
    function Wd() {
      var e = E.H;
      return (E.H = vc), e === null ? vc : e;
    }
    function Gd() {
      var e = E.A;
      return (E.A = Qu), e;
    }
    function Kd() {
      (ad = 4),
        td || ((Y & 4194048) !== Y && Po.current !== null) || (nd = !0),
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
                Po.current === null && (t = !0);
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
        (xa = ba = null),
        (K = r),
        (E.H = i),
        (E.A = a),
        J === null && ((q = null), (Y = 0), ki()),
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
        a = Gd();
      q !== e || Y !== t
        ? ((_d = null), (gd = Je() + 500), Vd(e, t))
        : (nd = mt(e, t));
      a: do
        try {
          if (X !== 0 && J !== null) {
            t = J;
            var o = ed;
            b: switch (X) {
              case 1:
                (X = 0), (ed = null), $d(e, t, o, 1);
                break;
              case 2:
              case 9:
                if (no(o)) {
                  (X = 0), (ed = null), Qd(t);
                  break;
                }
                (t = function () {
                  (X !== 2 && X !== 9) || q !== e || (X = 7), Ef(e);
                }),
                  o.then(t, t);
                break a;
              case 3:
                X = 7;
                break a;
              case 4:
                X = 5;
                break a;
              case 7:
                no(o)
                  ? ((X = 0), (ed = null), Qd(t))
                  : ((X = 0), (ed = null), $d(e, t, o, 7));
                break;
              case 5:
                var s = null;
                switch (J.tag) {
                  case 26:
                    s = J.memoizedState;
                  case 5:
                  case 27:
                    var c = J;
                    if (s ? Ym(s) : c.stateNode.complete) {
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
                (X = 0), (ed = null), $d(e, t, o, 5);
                break;
              case 6:
                (X = 0), (ed = null), $d(e, t, o, 6);
                break;
              case 8:
                Bd(), (ad = 6);
                break a;
              default:
                throw Error(i(462));
            }
          }
          Xd();
          break;
        } catch (t) {
          Hd(e, t);
        }
      while (1);
      return (
        (xa = ba = null),
        (E.H = r),
        (E.A = a),
        (K = n),
        J === null ? ((q = null), (Y = 0), ki(), ad) : 0
      );
    }
    function Xd() {
      for (; J !== null && !Ke(); ) Zd(J);
    }
    function Zd(e) {
      var t = ml(e.alternate, e, id);
      (e.memoizedProps = e.pendingProps), t === null ? ef(e) : (J = t);
    }
    function Qd(e) {
      var t = e,
        n = t.alternate;
      switch (t.tag) {
        case 15:
        case 0:
          t = Jc(n, t, t.pendingProps, t.type, void 0, Y);
          break;
        case 11:
          t = Jc(n, t, t.pendingProps, t.type.render, t.ref, Y);
          break;
        case 5:
          cs(t);
          var r = t;
          r === ca &&
            (I
              ? (ma(r), r.tag === 5 && r.stateNode != null && (F = r.stateNode))
              : (ma(r), (I = !0)));
        default:
          Sl(n, t), (t = J = Bi(t, id)), (t = ml(n, t, id));
      }
      (e.memoizedProps = e.pendingProps), t === null ? ef(e) : (J = t);
    }
    function $d(e, t, n, r) {
      (xa = ba = null), cs(t), (co = null), (lo = 0);
      var i = t.return;
      try {
        if (Pc(e, i, t, n, Y)) {
          (ad = 1), Ac(e, qi(n, e.current)), (J = null);
          return;
        }
      } catch (t) {
        if (i !== null) throw ((J = i), t);
        (ad = 1), Ac(e, qi(n, e.current)), (J = null);
        return;
      }
      t.flags & 32768
        ? (I || r === 1
            ? (e = !0)
            : nd || Y & 536870912
            ? (e = !1)
            : ((td = e = !0),
              (r === 2 || r === 9 || r === 3 || r === 6) &&
                ((r = Po.current),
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
        var n = bl(t.alternate, t, id);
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
        var n = xl(e.alternate, e);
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
    function nf(e, t, n, r, a, o, s, c, l, u, d, f) {
      e.cancelPendingCommit = null;
      do df();
      while (yd !== 0);
      if (K & 6) throw Error(i(327));
      if (t !== null) {
        if (t === e.current) throw Error(i(177));
        e === q && ((J = q = null), (Y = 0)),
          (xd = t),
          (bd = e),
          (Sd = n),
          (wd = a),
          (Td = r),
          rf(e, t, n, s, c, l, f);
      }
    }
    function rf(e, t, n, r, i, a, o) {
      var s = t.lanes | t.childLanes;
      if (
        ((Cd = s),
        (s |= Oi),
        bt(e, n, s, r, i, a),
        (Dd = null),
        (n & 335544064) === n
          ? ((Od = za(e)), (r = 10262))
          : ((Od = null), (r = 10256)),
        (t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0
          ? ((e.callbackNode = null),
            (e.callbackPriority = 0),
            yf(Qe, function () {
              return ff(), null;
            }))
          : ((e.callbackNode = null), (e.callbackPriority = 0)),
        (Vl = !1),
        (r = !!(t.flags & 13878)),
        t.subtreeFlags & 13878 || r)
      ) {
        (r = E.T), (E.T = null), (i = D.p), (D.p = 2), (a = K), (K |= 4);
        try {
          hu(e, t, n);
        } finally {
          (K = a), (D.p = i), (E.T = r);
        }
      }
      (yd = 1),
        Vl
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
      yd === 3 && ((yd = 0), Fu(xd, bd), (yd = 4));
    }
    function sf() {
      if (yd === 1) {
        yd = 0;
        var e = bd,
          t = xd,
          n = Sd,
          r = !!(t.flags & 13878);
        if (t.subtreeFlags & 13878 || r) {
          (r = E.T), (E.T = null);
          var i = D.p;
          D.p = 2;
          var a = K;
          K |= 4;
          try {
            (fu = pu = !1), ju(t, e, n), (n = cp);
            var o = Qr(e.containerInfo),
              s = n.focusedElem,
              c = n.selectionRange;
            if (
              o !== s &&
              s &&
              s.ownerDocument &&
              Zr(s.ownerDocument.documentElement, s)
            ) {
              if (c !== null && $r(s)) {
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
                    var _ = Xr(s, h),
                      v = Xr(s, g);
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
            (K = a), (D.p = i), (E.T = r);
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
          (n = E.T), (E.T = null);
          var r = D.p;
          D.p = 2;
          var i = K;
          K |= 4;
          try {
            _u(e, t.alternate, t);
          } finally {
            (K = i), (D.p = r), (E.T = n);
          }
        }
        yd = 3;
      }
    }
    function lf() {
      if (yd === 4 || yd === 3) {
        yd = 0;
        var e = Ed;
        (Ed = null), qe();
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
          Tt(r),
          (n = n.stateNode),
          j && typeof j.onCommitFiberRoot == `function`)
        )
          try {
            j.onCommitFiberRoot(rt, n, void 0, (n.current.flags & 128) == 128);
          } catch {}
        if (i !== null) {
          (n = E.T), (a = D.p), (D.p = 2), (E.T = null);
          try {
            for (var o = t.onRecoverableError, s = 0; s < i.length; s++) {
              var c = i[s];
              o(c.value, { componentStack: c.stack });
            }
          } finally {
            (E.T = n), (D.p = a);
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
        ((t = e.pooledCache), t != null && ((e.pooledCache = null), Ia(t)));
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
      var n = Tt(Sd),
        r = E.T,
        a = D.p;
      try {
        (D.p = 32 > n ? 32 : n), (E.T = null), (n = wd), (wd = null);
        var o = bd,
          s = Sd;
        if (((yd = 0), (xd = bd = null), (Sd = 0), K & 6)) throw Error(i(331));
        var c = K;
        if (
          ((K |= 4),
          Yu(o.current),
          Vu(o, o.current, s, n),
          (K = c),
          Df(0, !1),
          j && typeof j.onPostCommitFiberRoot == `function`)
        )
          try {
            j.onPostCommitFiberRoot(rt, o);
          } catch {}
        return !0;
      } finally {
        (D.p = a), (E.T = r), uf(e, t);
      }
    }
    function pf(e, t, n) {
      (t = qi(n, t)),
        (t = jc(e.stateNode, t, 2)),
        (e = xo(e, t, 2)),
        e !== null && (yt(e, 2), Ef(e));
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
              (e = qi(n, e)),
                (n = Mc(2)),
                (r = xo(t, n, 2)),
                r !== null && (Nc(n, r, t, e), yt(r, 2), Ef(r));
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
          (ad === 4 || (ad === 3 && (Y & 62914560) === Y && 300 > Je() - md)
            ? K & 2
              ? (cd |= n)
              : Vd(e, 0)
            : (cd |= n),
          ud === Y && (ud = 0)),
        Ef(e);
    }
    function gf(e, t) {
      t === 0 && (t = _t()), (e = Mi(e, t)), e !== null && (yt(e, t), Ef(e));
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
            a = e.memoizedState;
          a !== null && (n = a.retryLane);
          break;
        case 19:
          r = e.stateNode;
          break;
        case 22:
          r = e.stateNode._retryCache;
          break;
        default:
          throw Error(i(314));
      }
      r !== null && r.delete(t), gf(e, n);
    }
    function yf(e, t) {
      return We(e, t);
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
                  (a = (1 << (31 - at(42 | e) + 1)) - 1),
                    (a &= i & ~(o & ~s)),
                    (a = a & 201326741 ? (a & 201326741) | 1 : a ? a | 2 : 0);
                }
                a !== 0 && ((n = !0), Mf(r, a));
              } else
                (a = Y),
                  (a = pt(
                    r,
                    r === q ? a : 0,
                    r.cancelPendingCommit !== null || r.timeoutHandle !== -1
                  )),
                  !(a & 3) || mt(r, a) || ((n = !0), Mf(r, a));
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
      for (var t = Je(), n = null, r = bf; r !== null; ) {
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
        var o = 31 - at(a),
          s = 1 << o,
          c = i[o];
        c === -1
          ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = gt(s, t))
          : c <= t && (e.expiredLanes |= s),
          (a &= ~s);
      }
      if (
        ((t = q),
        (n = Y),
        (n = pt(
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
          r !== null && r !== null && Ge(r),
          (e.callbackNode = null),
          (e.callbackPriority = 0)
        );
      if (!(n & 3) || mt(e, n)) {
        if (((t = n & -n), t === e.callbackPriority)) return t;
        switch ((r !== null && Ge(r), Tt(n))) {
          case 2:
          case 8:
            n = Ze;
            break;
          case 32:
            n = Qe;
            break;
          case 268435456:
            n = et;
            break;
          default:
            n = Qe;
        }
        return (
          (r = jf.bind(null, e)),
          (n = We(n, r)),
          (e.callbackPriority = t),
          (e.callbackNode = n),
          t
        );
      }
      return (
        r !== null && r !== null && Ge(r),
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
        (r = pt(
          e,
          e === q ? r : 0,
          e.cancelPendingCommit !== null || e.timeoutHandle !== -1
        )),
        r === 0
          ? null
          : (Fd(e, r, t),
            Af(e, Je()),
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
        K & 6 ? We(Xe, Of) : kf();
      });
    }
    function Pf() {
      if (Tf === 0) {
        var e = Ha;
        e === 0 && ((e = lt), (lt <<= 1), !(lt & 261888) && (lt = 256)),
          (Tf = e);
      }
      return Tf;
    }
    function Ff(e) {
      return e == null || typeof e == `symbol` || typeof e == `boolean`
        ? null
        : typeof e == `function`
        ? e
        : Sn(e);
    }
    function If(e, t, n, r, i) {
      if (t === `submit` && n && n.stateNode === i) {
        var a = Ff((i[At] || null).action),
          o = r.submitter;
        o &&
          ((t = (t = o[At] || null)
            ? Ff(t.formAction)
            : o.getAttribute(`formAction`)),
          t !== null && ((a = t), (o = null)));
        var s = new Wn(`action`, `action`, null, r, i);
        e.push({
          event: s,
          listeners: [
            {
              instance: null,
              listener: function () {
                if (r.defaultPrevented) {
                  if (Tf !== 0) {
                    var e = new FormData(i, o);
                    ic(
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
                    ic(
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
    for (var Lf = 0; Lf < yi.length; Lf++) {
      var Rf = yi[Lf];
      bi(Rf.toLowerCase(), `on` + (Rf[0].toUpperCase() + Rf.slice(1)));
    }
    bi(di, `onAnimationEnd`),
      bi(fi, `onAnimationIteration`),
      bi(pi, `onAnimationStart`),
      bi(`dblclick`, `onDoubleClick`),
      bi(`focusin`, `onFocus`),
      bi(`focusout`, `onBlur`),
      bi(mi, `onTransitionRun`),
      bi(hi, `onTransitionStart`),
      bi(gi, `onTransitionCancel`),
      bi(_i, `onTransitionEnd`),
      qt(`onMouseEnter`, [`mouseout`, `mouseover`]),
      qt(`onMouseLeave`, [`mouseout`, `mouseover`]),
      qt(`onPointerEnter`, [`pointerout`, `pointerover`]),
      qt(`onPointerLeave`, [`pointerout`, `pointerover`]),
      Kt(
        `onChange`,
        `change click focusin focusout input keydown keyup selectionchange`.split(
          ` `
        )
      ),
      Kt(
        `onSelect`,
        `focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(
          ` `
        )
      ),
      Kt(`onBeforeInput`, [`compositionend`, `keypress`, `textInput`, `paste`]),
      Kt(
        `onCompositionEnd`,
        `compositionend focusout keydown keypress keyup mousedown`.split(` `)
      ),
      Kt(
        `onCompositionStart`,
        `compositionstart focusout keydown keypress keyup mousedown`.split(` `)
      ),
      Kt(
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
                Ti(e);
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
                Ti(e);
              }
              (i.currentTarget = null), (a = c);
            }
        }
      }
    }
    function Q(e, t) {
      var n = t[jt];
      n === void 0 && (n = t[jt] = new Set());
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
          Wt.forEach(function (t) {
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
        !Nn ||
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
          var s = r.tag;
          if (s === 3 || s === 4) {
            var c = r.stateNode.containerInfo;
            if (c === i) break;
            if (s === 4)
              for (s = r.return; s !== null; ) {
                var l = s.tag;
                if ((l === 3 || l === 4) && s.stateNode.containerInfo === i)
                  return;
                s = s.return;
              }
            for (; c !== null; ) {
              if (((s = Rt(c)), s === null)) return;
              if (((l = s.tag), l === 5 || l === 6 || l === 26 || l === 27)) {
                r = a = s;
                continue a;
              }
              c = c.parentNode;
            }
          }
          r = r.return;
        }
      An(function () {
        var r = a,
          i = Tn(n),
          s = [];
        a: {
          var c = vi.get(e);
          if (c !== void 0) {
            var l = Wn,
              u = e;
            switch (e) {
              case `keypress`:
                if (zn(n) === 0) break a;
              case `keydown`:
              case `keyup`:
                l = cr;
                break;
              case `focusin`:
                (u = `focus`), (l = $n);
                break;
              case `focusout`:
                (u = `blur`), (l = $n);
                break;
              case `beforeblur`:
              case `afterblur`:
                l = $n;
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
                l = Zn;
                break;
              case `drag`:
              case `dragend`:
              case `dragenter`:
              case `dragexit`:
              case `dragleave`:
              case `dragover`:
              case `dragstart`:
              case `drop`:
                l = Qn;
                break;
              case `touchcancel`:
              case `touchend`:
              case `touchmove`:
              case `touchstart`:
                l = dr;
                break;
              case di:
              case fi:
              case pi:
                l = er;
                break;
              case _i:
                l = fr;
                break;
              case `scroll`:
              case `scrollend`:
                l = Kn;
                break;
              case `wheel`:
                l = pr;
                break;
              case `copy`:
              case `cut`:
              case `paste`:
                l = tr;
                break;
              case `gotpointercapture`:
              case `lostpointercapture`:
              case `pointercancel`:
              case `pointerdown`:
              case `pointermove`:
              case `pointerout`:
              case `pointerover`:
              case `pointerup`:
                l = lr;
                break;
              case `submit`:
                l = ur;
                break;
              case `toggle`:
              case `beforetoggle`:
                l = mr;
            }
            var d = !!(t & 4),
              f = !d && (e === `scroll` || e === `scrollend`),
              p = d ? (c === null ? null : c + `Capture`) : c;
            d = [];
            for (var m = r, h; m !== null; ) {
              var g = m;
              if (
                ((h = g.stateNode),
                (g = g.tag),
                (g !== 5 && g !== 26 && g !== 27) ||
                  h === null ||
                  p === null ||
                  ((g = jn(m, p)), g != null && d.push(qf(m, g, h))),
                f)
              )
                break;
              m = m.return;
            }
            0 < d.length &&
              ((c = new l(c, u, null, n, i)),
              s.push({ event: c, listeners: d }));
          }
        }
        if (!(t & 7)) {
          a: {
            if (
              ((l = e === `mouseover` || e === `pointerover`),
              (c = e === `mouseout` || e === `pointerout`),
              l &&
                n !== wn &&
                (u = n.relatedTarget || n.fromElement) &&
                (Rt(u) || u[M]))
            )
              break a;
            (c || l) &&
              ((u =
                i.window === i
                  ? i
                  : (l = i.ownerDocument)
                  ? l.defaultView || l.parentWindow
                  : window),
              c
                ? ((l = n.relatedTarget || n.toElement),
                  (c = r),
                  (l = l ? Rt(l) : null),
                  l !== null &&
                    ((f = o(l)),
                    (d = l.tag),
                    l !== f || (d !== 5 && d !== 27 && d !== 6)) &&
                    (l = null))
                : ((c = null), (l = r)),
              c !== l &&
                ((d = Zn),
                (g = `onMouseLeave`),
                (p = `onMouseEnter`),
                (m = `mouse`),
                (e === `pointerout` || e === `pointerover`) &&
                  ((d = lr),
                  (g = `onPointerLeave`),
                  (p = `onPointerEnter`),
                  (m = `pointer`)),
                (f = c == null ? u : Bt(c)),
                (h = l == null ? u : Bt(l)),
                (u = new d(g, m + `leave`, c, n, i)),
                (u.target = f),
                (u.relatedTarget = h),
                (g = null),
                Rt(i) === r &&
                  ((d = new d(p, m + `enter`, l, n, i)),
                  (d.target = h),
                  (d.relatedTarget = f),
                  (g = d)),
                (f = g),
                (d = c && l ? ne(c, l, Yf) : null),
                c !== null && Xf(s, u, c, d, !1),
                l !== null && f !== null && Xf(s, f, l, d, !0)));
          }
          a: {
            if (
              ((c = r ? Bt(r) : window),
              (l = c.nodeName && c.nodeName.toLowerCase()),
              l === `select` || (l === `input` && c.type === `file`))
            )
              var _ = Pr;
            else if (Or(c)) {
              if (Fr) _ = Wr;
              else {
                _ = Hr;
                var v = Vr;
              }
            } else
              (l = c.nodeName),
                !l ||
                l.toLowerCase() !== `input` ||
                (c.type !== `checkbox` && c.type !== `radio`)
                  ? r && yn(r.elementType) && (_ = Pr)
                  : (_ = Ur);
            if ((_ &&= _(e, r))) {
              kr(s, _, n, i);
              break a;
            }
            v && v(e, c, r);
          }
          switch (((v = r ? Bt(r) : window), e)) {
            case `focusin`:
              (Or(v) || v.contentEditable === `true`) &&
                ((ti = v), (ni = r), (ri = null));
              break;
            case `focusout`:
              ri = ni = ti = null;
              break;
            case `mousedown`:
              ii = !0;
              break;
            case `contextmenu`:
            case `mouseup`:
            case `dragend`:
              (ii = !1), ai(s, n, i);
              break;
            case `selectionchange`:
              if (ei) break;
            case `keydown`:
            case `keyup`:
              ai(s, n, i);
          }
          var y;
          if (gr)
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
            wr
              ? Sr(e, n) && (b = `onCompositionEnd`)
              : e === `keydown` &&
                n.keyCode === 229 &&
                (b = `onCompositionStart`);
          b &&
            (yr &&
              n.locale !== `ko` &&
              (wr || b !== `onCompositionStart`
                ? b === `onCompositionEnd` && wr && (y = Rn())
                : ((Fn = i),
                  (In = `value` in Fn ? Fn.value : Fn.textContent),
                  (wr = !0))),
            (v = Jf(r, b)),
            0 < v.length &&
              ((b = new nr(b, e, null, n, i)),
              s.push({ event: b, listeners: v }),
              y ? (b.data = y) : ((y = Cr(n)), y !== null && (b.data = y)))),
            (y = vr ? Tr(e, n) : Er(e, n)) &&
              ((b = Jf(r, `onBeforeInput`)),
              0 < b.length &&
                ((v = new nr(`onBeforeInput`, `beforeinput`, null, n, i)),
                s.push({ event: v, listeners: b }),
                (v.data = y))),
            If(s, e, r, n, i);
        }
        Vf(s, t);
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
            ((i = jn(e, n)),
            i != null && r.unshift(qf(e, i, a)),
            (i = jn(e, t)),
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
            ? ((l = jn(n, a)), l != null && o.unshift(qf(n, l, c)))
            : i || ((l = jn(n, a)), l != null && o.push(qf(n, l, c)))),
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
    function $(e, t, n, r, a, o) {
      switch (n) {
        case `children`:
          if (typeof r == `string`)
            t === `body` || (t === `textarea` && r === ``) || hn(e, r);
          else if (typeof r == `number` || typeof r == `bigint`)
            t !== `body` && hn(e, `` + r);
          else return;
          break;
        case `className`:
          $t(e, `class`, r);
          break;
        case `tabIndex`:
          $t(e, `tabindex`, r);
          break;
        case `dir`:
        case `role`:
        case `viewBox`:
        case `width`:
        case `height`:
          $t(e, n, r);
          break;
        case `style`:
          vn(e, r, o);
          return;
        case `data`:
          if (t !== `object`) {
            $t(e, `data`, r);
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
          (r = Sn(r)), e.setAttribute(n, r);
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
            (typeof o == `function` &&
              (n === `formAction`
                ? (t !== `input` && $(e, t, `name`, a.name, a, null),
                  $(e, t, `formEncType`, a.formEncType, a, null),
                  $(e, t, `formMethod`, a.formMethod, a, null),
                  $(e, t, `formTarget`, a.formTarget, a, null))
                : ($(e, t, `encType`, a.encType, a, null),
                  $(e, t, `method`, a.method, a, null),
                  $(e, t, `target`, a.target, a, null))),
            r == null || typeof r == `symbol` || typeof r == `boolean`)
          ) {
            e.removeAttribute(n);
            break;
          }
          (r = Sn(r)), e.setAttribute(n, r);
          break;
        case `onClick`:
          r != null && (e.onclick = Cn);
          return;
        case `onScroll`:
          r != null && Q(`scroll`, e);
          return;
        case `onScrollEnd`:
          r != null && Q(`scrollend`, e);
          return;
        case `dangerouslySetInnerHTML`:
          if (r != null) {
            if (typeof r != `object` || !(`__html` in r)) throw Error(i(61));
            if (((n = r.__html), n != null)) {
              if (a.children != null) throw Error(i(60));
              o?.__html !== n && (e.innerHTML = n);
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
          (n = Sn(r)),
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
          Q(`beforetoggle`, e), Q(`toggle`, e), Qt(e, `popover`, r);
          break;
        case `xlinkActuate`:
          en(e, `http://www.w3.org/1999/xlink`, `xlink:actuate`, r);
          break;
        case `xlinkArcrole`:
          en(e, `http://www.w3.org/1999/xlink`, `xlink:arcrole`, r);
          break;
        case `xlinkRole`:
          en(e, `http://www.w3.org/1999/xlink`, `xlink:role`, r);
          break;
        case `xlinkShow`:
          en(e, `http://www.w3.org/1999/xlink`, `xlink:show`, r);
          break;
        case `xlinkTitle`:
          en(e, `http://www.w3.org/1999/xlink`, `xlink:title`, r);
          break;
        case `xlinkType`:
          en(e, `http://www.w3.org/1999/xlink`, `xlink:type`, r);
          break;
        case `xmlBase`:
          en(e, `http://www.w3.org/XML/1998/namespace`, `xml:base`, r);
          break;
        case `xmlLang`:
          en(e, `http://www.w3.org/XML/1998/namespace`, `xml:lang`, r);
          break;
        case `xmlSpace`:
          en(e, `http://www.w3.org/XML/1998/namespace`, `xml:space`, r);
          break;
        case `is`:
          Qt(e, `is`, r);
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
            (n = bn.get(n) || n), Qt(e, n, r);
          else return;
      }
      P = !0;
    }
    function tp(e, t, n, r, a, o) {
      switch (n) {
        case `style`:
          vn(e, r, o);
          return;
        case `dangerouslySetInnerHTML`:
          if (r != null) {
            if (typeof r != `object` || !(`__html` in r)) throw Error(i(61));
            if (((n = r.__html), n != null)) {
              if (a.children != null) throw Error(i(60));
              o?.__html !== n && (e.innerHTML = n);
            }
          }
          break;
        case `children`:
          if (typeof r == `string`) hn(e, r);
          else if (typeof r == `number` || typeof r == `bigint`) hn(e, `` + r);
          else return;
          break;
        case `onScroll`:
          r != null && Q(`scroll`, e);
          return;
        case `onScrollEnd`:
          r != null && Q(`scrollend`, e);
          return;
        case `onClick`:
          r != null && (e.onclick = Cn);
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
          if (!Gt.hasOwnProperty(n))
            a: {
              if (
                n[0] === `o` &&
                n[1] === `n` &&
                ((a = n.endsWith(`Capture`)),
                (o = n.slice(2, a ? n.length - 7 : void 0)),
                (t = e[At] || null),
                (t = t == null ? null : t[n]),
                typeof t == `function` && e.removeEventListener(o, t, a),
                typeof r == `function`)
              ) {
                typeof t != `function` &&
                  t !== null &&
                  (n in e
                    ? (e[n] = null)
                    : e.hasAttribute(n) && e.removeAttribute(n)),
                  e.addEventListener(o, r, a);
                break a;
              }
              (P = !0),
                n in e
                  ? (e[n] = r)
                  : !0 === r
                  ? e.setAttribute(n, ``)
                  : Qt(e, n, r);
            }
          return;
      }
      P = !0;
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
            a = !1,
            o;
          for (o in n)
            if (n.hasOwnProperty(o)) {
              var s = n[o];
              if (s != null)
                switch (o) {
                  case `src`:
                    r = !0;
                    break;
                  case `srcSet`:
                    a = !0;
                    break;
                  case `children`:
                  case `dangerouslySetInnerHTML`:
                    throw Error(i(137, t));
                  default:
                    $(e, t, o, s, n, null);
                }
            }
          a && $(e, t, `srcSet`, n.srcSet, n, null),
            r && $(e, t, `src`, n.src, n, null);
          return;
        case `input`:
          Q(`invalid`, e);
          var c = (o = s = a = null),
            l = null,
            u = null;
          for (r in n)
            if (n.hasOwnProperty(r)) {
              var d = n[r];
              if (d != null)
                switch (r) {
                  case `name`:
                    a = d;
                    break;
                  case `type`:
                    s = d;
                    break;
                  case `checked`:
                    l = d;
                    break;
                  case `defaultChecked`:
                    u = d;
                    break;
                  case `value`:
                    o = d;
                    break;
                  case `defaultValue`:
                    c = d;
                    break;
                  case `children`:
                  case `dangerouslySetInnerHTML`:
                    if (d != null) throw Error(i(137, t));
                    break;
                  default:
                    $(e, t, r, d, n, null);
                }
            }
          un(e, o, c, l, u, s, a, !1);
          return;
        case `select`:
          for (a in (Q(`invalid`, e), (r = s = o = null), n))
            if (n.hasOwnProperty(a) && ((c = n[a]), c != null))
              switch (a) {
                case `value`:
                  o = c;
                  break;
                case `defaultValue`:
                  s = c;
                  break;
                case `multiple`:
                  r = c;
                default:
                  $(e, t, a, c, n, null);
              }
          (t = o),
            (n = s),
            (e.multiple = !!r),
            t == null ? n != null && fn(e, !!r, n, !0) : fn(e, !!r, t, !1);
          return;
        case `textarea`:
          for (s in (Q(`invalid`, e), (o = a = r = null), n))
            if (n.hasOwnProperty(s) && ((c = n[s]), c != null))
              switch (s) {
                case `value`:
                  r = c;
                  break;
                case `defaultValue`:
                  a = c;
                  break;
                case `children`:
                  o = c;
                  break;
                case `dangerouslySetInnerHTML`:
                  if (c != null) throw Error(i(91));
                  break;
                default:
                  $(e, t, s, c, n, null);
              }
          mn(e, r, a, o);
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
                  throw Error(i(137, t));
                default:
                  $(e, t, u, r, n, null);
              }
          return;
        default:
          if (yn(t)) {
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
          var a = null,
            o = null,
            s = null,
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
                  m !== f && (P = !0), (o = m);
                  break;
                case `name`:
                  m !== f && (P = !0), (a = m);
                  break;
                case `checked`:
                  m !== f && (P = !0), (u = m);
                  break;
                case `defaultChecked`:
                  m !== f && (P = !0), (d = m);
                  break;
                case `value`:
                  m !== f && (P = !0), (s = m);
                  break;
                case `defaultValue`:
                  m !== f && (P = !0), (c = m);
                  break;
                case `children`:
                case `dangerouslySetInnerHTML`:
                  if (m != null) throw Error(i(137, t));
                  break;
                default:
                  m !== f && $(e, t, p, m, r, f);
              }
          }
          ln(e, s, c, l, u, d, o, a);
          return;
        case `select`:
          for (o in ((m = s = c = p = null), n))
            if (((l = n[o]), n.hasOwnProperty(o) && l != null))
              switch (o) {
                case `value`:
                  break;
                case `multiple`:
                  m = l;
                default:
                  r.hasOwnProperty(o) || $(e, t, o, null, r, l);
              }
          for (a in r)
            if (
              ((o = r[a]),
              (l = n[a]),
              r.hasOwnProperty(a) && (o != null || l != null))
            )
              switch (a) {
                case `value`:
                  o !== l && (P = !0), (p = o);
                  break;
                case `defaultValue`:
                  o !== l && (P = !0), (c = o);
                  break;
                case `multiple`:
                  o !== l && (P = !0), (s = o);
                default:
                  o !== l && $(e, t, a, o, r, l);
              }
          (t = c),
            (n = s),
            (r = m),
            p == null
              ? !!r != !!n &&
                (t == null ? fn(e, !!n, n ? [] : ``, !1) : fn(e, !!n, t, !0))
              : fn(e, !!n, p, !1);
          return;
        case `textarea`:
          for (c in ((m = p = null), n))
            if (
              ((a = n[c]),
              n.hasOwnProperty(c) && a != null && !r.hasOwnProperty(c))
            )
              switch (c) {
                case `value`:
                  break;
                case `children`:
                  break;
                default:
                  $(e, t, c, null, r, a);
              }
          for (s in r)
            if (
              ((a = r[s]),
              (o = n[s]),
              r.hasOwnProperty(s) && (a != null || o != null))
            )
              switch (s) {
                case `value`:
                  a !== o && (P = !0), (p = a);
                  break;
                case `defaultValue`:
                  a !== o && (P = !0), (m = a);
                  break;
                case `children`:
                  break;
                case `dangerouslySetInnerHTML`:
                  if (a != null) throw Error(i(91));
                  break;
                default:
                  a !== o && $(e, t, s, a, r, o);
              }
          pn(e, p, m);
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
                  p !== m && (P = !0),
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
                  if (p != null) throw Error(i(137, t));
                  break;
                default:
                  $(e, t, u, p, r, m);
              }
          return;
        default:
          if (yn(t)) {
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
        (n[kt] = r),
        (n[At] = t),
        np(n, e, t),
        Ht(n),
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
              a[Ft] ||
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
        (t = typeof t == `number` ? { duration: t } : w({}, t)),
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
      var a = Rt(i);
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
            ((t = ne(n, a, C)),
            t === null
              ? (t = !1)
              : (h(t, !0, ee, a, n), (a = x), (x = null), (t = a !== null))),
          t)
        : e & Node.DOCUMENT_POSITION_FOLLOWING
        ? ((t = !!a) &&
            !(t = a === r) &&
            ((t = ne(r, a, C)),
            t === null
              ? (t = !1)
              : (h(t, !0, te, a, r),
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
      if (typeof e == `object`) throw Error(i(566));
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
        var a = t[r];
        a.tag === 6 ? ((a = b(a)), Zp(a, n)) : b(a).scrollIntoView(e),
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
            nm(n), Lt(n);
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
        } else if (!e[Ft])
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
          if (((e = t.documentElement), !e)) throw Error(i(452));
          return e;
        case `head`:
          if (((e = t.head), !e)) throw Error(i(453));
          return e;
        case `body`:
          if (((e = t.body), !e)) throw Error(i(454));
          return e;
        default:
          throw Error(i(451));
      }
    }
    function gm(e, t, n) {
      for (var r in n) {
        var i = n[r];
        n.hasOwnProperty(r) && i != null && $(e, t, r, null, rp, i);
      }
      n.dangerouslySetInnerHTML != null && (e.textContent = ``),
        e.onclick === Cn && (e.onclick = null),
        Lt(e);
    }
    function _m(e) {
      for (var t = e.attributes; t.length; ) e.removeAttributeNode(t[0]);
      Lt(e);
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
    var xm = D.d;
    D.d = { f: Sm, r: Cm, D: Em, C: Dm, L: Om, m: km, X: jm, S: Am, M: Mm };
    function Sm() {
      var e = xm.f(),
        t = zd();
      return e || t;
    }
    function Cm(e) {
      var t = zt(e);
      t !== null && t.tag === 5 && t.type === `form` ? oc(t) : xm.r(e);
    }
    var wm = typeof document > `u` ? null : document;
    function Tm(e, t, n) {
      var r = wm;
      if (r && typeof t == `string` && t) {
        var i = cn(t);
        (i = `link[rel="` + e + `"][href="` + i + `"]`),
          typeof n == `string` && (i += `[crossorigin="` + n + `"]`),
          ym.has(i) ||
            (ym.add(i),
            (e = { rel: e, crossOrigin: n, href: t }),
            r.querySelector(i) === null &&
              ((t = r.createElement(`link`)),
              np(t, `link`, e),
              Ht(t),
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
        var i = `link[rel="preload"][as="` + cn(t) + `"]`;
        t === `image` && n && n.imageSrcSet
          ? ((i += `[imagesrcset="` + cn(n.imageSrcSet) + `"]`),
            typeof n.imageSizes == `string` &&
              (i += `[imagesizes="` + cn(n.imageSizes) + `"]`))
          : (i += `[href="` + cn(e) + `"]`);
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
            ((e = w(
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
              ((o[It] = !0),
              (o.onload = o.onerror =
                function () {
                  Ut(o);
                })),
            Ht(o),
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
            cn(r) +
            `"][href="` +
            cn(e) +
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
          ((e = w({ rel: `modulepreload`, href: e }, t)),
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
            Ht(r),
            n.head.appendChild(r);
        }
      }
    }
    function Am(e, t, n) {
      xm.S(e, t, n);
      var r = wm;
      if (r && e) {
        var i = Vt(r).hoistableStyles,
          a = Pm(e);
        t ||= `default`;
        var o = i.get(a);
        if (!o) {
          var s = { loading: 0, preload: null };
          if ((o = r.querySelector(Fm(a)))) s.loading = 5;
          else {
            (e = w({ rel: `stylesheet`, href: e, "data-precedence": t }, n)),
              (n = vm.get(a)) && Hm(e, n);
            var c = (o = r.createElement(`link`));
            Ht(c),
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
        var r = Vt(n).hoistableScripts,
          i = Rm(e),
          a = r.get(i);
        a ||
          ((a = n.querySelector(zm(i))),
          a ||
            ((e = w({ src: e, async: !0 }, t)),
            (t = vm.get(i)) && Um(e, t),
            (a = n.createElement(`script`)),
            Ht(a),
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
        var r = Vt(n).hoistableScripts,
          i = Rm(e),
          a = r.get(i);
        a ||
          ((a = n.querySelector(zm(i))),
          a ||
            ((e = w({ src: e, async: !0, type: `module` }, t)),
            (t = vm.get(i)) && Um(e, t),
            (a = n.createElement(`script`)),
            Ht(a),
            np(a, `link`, e),
            n.head.appendChild(a)),
          (a = { type: `script`, instance: a, count: 1, state: null }),
          r.set(i, a));
      }
    }
    function Nm(e, t, n, r) {
      var a = (a = je.current) ? bm(a) : null;
      if (!a) throw Error(i(446));
      switch (e) {
        case `meta`:
        case `title`:
          return null;
        case `style`:
          return typeof n.precedence == `string` && typeof n.href == `string`
            ? ((n = Pm(n.href)),
              (t = Vt(a).hoistableStyles),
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
            var o = Vt(a).hoistableStyles,
              s = o.get(e);
            if (
              (s ||
                ((a = a.ownerDocument || a),
                (s = {
                  type: `stylesheet`,
                  instance: null,
                  count: 0,
                  state: { loading: 0, preload: null },
                }),
                o.set(e, s),
                (o = a.querySelector(Fm(e)))
                  ? o._p || ((s.instance = o), (s.state.loading = 5))
                  : ((o = vm.get(e)),
                    o ||
                      ((o = {
                        rel: `preload`,
                        as: `style`,
                        href: n.href,
                        crossOrigin: n.crossOrigin,
                        integrity: n.integrity,
                        media: n.media,
                        hrefLang: n.hrefLang,
                        referrerPolicy: n.referrerPolicy,
                      }),
                      vm.set(e, o)),
                    Lm(a, e, o, s.state))),
              t && r === null)
            )
              throw Error(i(528, ``));
            return s;
          }
          if (t && r !== null) throw Error(i(529, ``));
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
                (t = Vt(a).hoistableScripts),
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
          throw Error(i(444, e));
      }
    }
    function Pm(e) {
      return `href="` + cn(e) + `"`;
    }
    function Fm(e) {
      return `link[rel="stylesheet"][` + e + `]`;
    }
    function Im(e) {
      return w({}, e, { "data-precedence": e.precedence, precedence: null });
    }
    function Lm(e, t, n, r) {
      if ((t = e.querySelector(`link[rel="preload"][as="style"][` + t + `]`))) {
        if (!0 !== t[It]) {
          r.loading = 1;
          return;
        }
      } else
        (t = e.createElement(`link`)),
          (t[It] = !0),
          (t.onload = t.onerror = Ut.bind(null, t)),
          np(t, `link`, n),
          Ht(t),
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
      return `[src="` + cn(e) + `"]`;
    }
    function zm(e) {
      return `script[async]` + e;
    }
    function Bm(e, t, n) {
      if ((t.count++, t.instance === null))
        switch (t.type) {
          case `style`:
            var r = e.querySelector(`style[data-href~="` + cn(n.href) + `"]`);
            if (r) return (t.instance = r), Ht(r), r;
            var a = w({}, n, {
              "data-href": n.href,
              "data-precedence": n.precedence,
              href: null,
              precedence: null,
            });
            return (
              (r = (e.ownerDocument || e).createElement(`style`)),
              Ht(r),
              np(r, `style`, a),
              Vm(r, n.precedence, e),
              (t.instance = r)
            );
          case `stylesheet`:
            a = Pm(n.href);
            var o = e.querySelector(Fm(a));
            if (o) return (t.state.loading |= 4), (t.instance = o), Ht(o), o;
            (r = Im(n)),
              (a = vm.get(a)) && Hm(r, a),
              (o = (e.ownerDocument || e).createElement(`link`)),
              Ht(o);
            var s = o;
            return (
              (s._p = new Promise(function (e, t) {
                (s.onload = e), (s.onerror = t);
              })),
              np(o, `link`, r),
              (t.state.loading |= 4),
              Vm(o, n.precedence, e),
              (t.instance = o)
            );
          case `script`:
            return (
              (o = Rm(n.src)),
              (a = e.querySelector(zm(o)))
                ? ((t.instance = a), Ht(a), a)
                : ((r = n),
                  (a = vm.get(o)) && ((r = w({}, n)), Um(r, a)),
                  (e = e.ownerDocument || e),
                  (a = e.createElement(`script`)),
                  Ht(a),
                  np(a, `link`, r),
                  e.head.appendChild(a),
                  (t.instance = a))
            );
          case `void`:
            return null;
          default:
            throw Error(i(443, t.type));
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
            a[Ft] ||
            a[kt] ||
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
              Ht(a);
            return;
          }
          (a = t.ownerDocument || t),
            (r = Im(r)),
            (i = vm.get(i)) && Hm(r, i),
            (a = a.createElement(`link`)),
            Ht(a);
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
      $$typeof: T,
      Provider: null,
      Consumer: null,
      _currentValue: Te,
      _currentValue2: Te,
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
        (this.expirationTimes = vt(-1)),
        (this.entangledLanes =
          this.shellSuspendCounter =
          this.errorRecoveryDisabledLanes =
          this.expiredLanes =
          this.warmLanes =
          this.pingedLanes =
          this.suspendedLanes =
          this.pendingLanes =
            0),
        (this.entanglements = vt(0)),
        (this.hiddenUpdates = vt(null)),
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
        (a = Li(3, null, null, t)),
        (e.current = a),
        (a.stateNode = e),
        (t = Fa()),
        t.refCount++,
        (e.pooledCache = t),
        t.refCount++,
        (a.memoizedState = { element: r, isDehydrated: n, cache: t }),
        vo(a),
        e
      );
    }
    function uh(e) {
      return e ? ((e = Fi), e) : Fi;
    }
    function dh(e, t, n, r, i, a) {
      (i = uh(i)),
        r.context === null ? (r.context = i) : (r.pendingContext = i),
        (r = bo(t)),
        (r.payload = { element: n }),
        (a = a === void 0 ? null : a),
        a !== null && (r.callback = a),
        (n = xo(e, r, t)),
        n !== null && (Pd(n, e, t), So(n, e, t));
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
        var t = Mi(e, 67108864);
        t !== null && Pd(t, e, 67108864), ph(e, 67108864);
      }
    }
    function hh(e) {
      if (e.tag === 13 || e.tag === 31) {
        var t = jd();
        t = wt(t);
        var n = Mi(e, t);
        n !== null && Pd(n, e, t), ph(e, t);
      }
    }
    var gh = !0;
    function _h(e, t, n, r) {
      var i = E.T;
      E.T = null;
      var a = D.p;
      try {
        (D.p = 2), yh(e, t, n, r);
      } finally {
        (D.p = a), (E.T = i);
      }
    }
    function vh(e, t, n, r) {
      var i = E.T;
      E.T = null;
      var a = D.p;
      try {
        (D.p = 8), yh(e, t, n, r);
      } finally {
        (D.p = a), (E.T = i);
      }
    }
    function yh(e, t, n, r) {
      if (gh) {
        var i = bh(r);
        if (i === null) Kf(e, t, r, xh, n), Mh(e, r);
        else if (Ph(i, e, t, n, r)) r.stopPropagation();
        else if ((Mh(e, r), t & 4 && -1 < jh.indexOf(e))) {
          for (; i !== null; ) {
            var a = zt(i);
            if (a !== null)
              switch (a.tag) {
                case 3:
                  if (
                    ((a = a.stateNode), a.current.memoizedState.isDehydrated)
                  ) {
                    var o = ft(a.pendingLanes);
                    if (o !== 0) {
                      var s = a;
                      for (s.pendingLanes |= 2, s.entangledLanes |= 2; o; ) {
                        var c = 1 << (31 - at(o));
                        (s.entanglements[1] |= c), (o &= ~c);
                      }
                      Ef(a), !(K & 6) && ((gd = Je() + 500), Df(0, !1));
                    }
                  }
                  break;
                case 31:
                case 13:
                  (s = Mi(a, 2)), s !== null && Pd(s, a, 2), zd(), ph(a, 2);
              }
            if (((a = bh(r)), a === null && Kf(e, t, r, xh, n), a === i)) break;
            i = a;
          }
          i !== null && r.stopPropagation();
        } else Kf(e, t, r, null, n);
      }
    }
    function bh(e) {
      return (e = Tn(e)), Sh(e);
    }
    var xh = null;
    function Sh(e) {
      if (((xh = null), (e = Rt(e)), e !== null)) {
        var t = o(e);
        if (t === null) e = null;
        else {
          var n = t.tag;
          if (n === 13) {
            if (((e = s(t)), e !== null)) return e;
            e = null;
          } else if (n === 31) {
            if (((e = c(t)), e !== null)) return e;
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
          switch (Ye()) {
            case Xe:
              return 2;
            case Ze:
              return 8;
            case Qe:
            case $e:
              return 32;
            case et:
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
          t !== null && ((t = zt(t)), t !== null && mh(t)),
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
      var t = Rt(e.target);
      if (t !== null) {
        var n = o(t);
        if (n !== null) {
          if (((t = n.tag), t === 13)) {
            if (((t = s(n)), t !== null)) {
              (e.blockedOn = t),
                Dt(e.priority, function () {
                  hh(n);
                });
              return;
            }
          } else if (t === 31) {
            if (((t = c(n)), t !== null)) {
              (e.blockedOn = t),
                Dt(e.priority, function () {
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
          (wn = r), n.target.dispatchEvent(r), (wn = null);
        } else return (t = zt(n)), t !== null && mh(t), (e.blockedOn = n), !1;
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
            var a = zt(n);
            a !== null &&
              (e.splice(t, 3),
              (t -= 3),
              ic(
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
            o = i[At] || null;
          if (typeof a == `function`) o || Vh(n);
          else if (o) {
            var s = null;
            if (a && a.hasAttribute(`formAction`)) {
              if (((i = a), (o = a[At] || null))) s = o.formAction;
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
        if (t === null) throw Error(i(409));
        var n = t.current;
        dh(n, jd(), e, t, null, null);
      }),
      (Gh.prototype.unmount = Wh.prototype.unmount =
        function () {
          var e = this._internalRoot;
          if (e !== null) {
            this._internalRoot = null;
            var t = e.containerInfo;
            dh(e.current, 2, null, e, null, null), zd(), (t[M] = null);
          }
        });
    function Gh(e) {
      this._internalRoot = e;
    }
    Gh.prototype.unstable_scheduleHydration = function (e) {
      if (e) {
        var t = Et();
        e = { blockedOn: null, target: e, priority: t };
        for (var n = 0; n < Ah.length && t !== 0 && t < Ah[n].priority; n++);
        Ah.splice(n, 0, e), n === 0 && Fh(e);
      }
    };
    var Kh = n.version;
    if (Kh !== `19.3.1`) throw Error(i(527, Kh, `19.3.1`));
    D.findDOMNode = function (e) {
      var t = e._reactInternals;
      if (t === void 0)
        throw typeof e.render == `function`
          ? Error(i(188))
          : ((e = Object.keys(e).join(`,`)), Error(i(268, e)));
      return (
        (e = d(t)),
        (e = e === null ? null : p(e)),
        (e = e === null ? null : e.stateNode),
        e
      );
    };
    var qh = {
      bundleType: 0,
      version: `19.3.1`,
      rendererPackageName: `react-dom`,
      currentDispatcherRef: E,
      reconcilerVersion: `19.3.1`,
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u`) {
      var Jh = __REACT_DEVTOOLS_GLOBAL_HOOK__;
      if (!Jh.isDisabled && Jh.supportsFiber)
        try {
          (rt = Jh.inject(qh)), (j = Jh);
        } catch {}
    }
    e.createRoot = function (e, t) {
      if (!a(e)) throw Error(i(299));
      var n = !1,
        r = ``,
        o = Dc,
        s = Oc,
        c = kc;
      return (
        t != null &&
          (!0 === t.unstable_strictMode && (n = !0),
          t.identifierPrefix !== void 0 && (r = t.identifierPrefix),
          t.onUncaughtError !== void 0 && (o = t.onUncaughtError),
          t.onCaughtError !== void 0 && (s = t.onCaughtError),
          t.onRecoverableError !== void 0 && (c = t.onRecoverableError)),
        (t = lh(e, 1, !1, null, null, n, r, null, o, s, c, Uh)),
        (e[M] = t.current),
        Wf(e),
        new Wh(t)
      );
    };
  }),
  g = o((e, t) => {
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
    n(), (t.exports = h());
  }),
  _ = c(u(), 1),
  v = g(),
  y = o((e) => {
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
  b = o((e, t) => {
    t.exports = y();
  }),
  x = (0, _.createContext)({});
function S(e) {
  let t = (0, _.useRef)(null);
  return t.current === null && (t.current = e()), t.current;
}
var ee = typeof window < `u` ? _.useLayoutEffect : _.useEffect,
  te = (0, _.createContext)(null);
function C(e, t) {
  e.indexOf(t) === -1 && e.push(t);
}
function ne(e, t) {
  let n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}
var w = (e, t, n) => (n > t ? t : n < e ? e : n),
  re = {},
  ie = (e) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e),
  ae = (e) => typeof e == `object` && !!e,
  oe = (e) => /^0[^.\s]+$/u.test(e);
function se(e) {
  let t;
  return () => (t === void 0 && (t = e()), t);
}
var ce = (e) => e,
  le = (...e) => e.reduce((e, t) => (n) => t(e(n))),
  T = (e, t, n) => {
    let r = t - e;
    return r ? (n - e) / r : 1;
  },
  ue = class {
    constructor() {
      this.subscriptions = [];
    }
    add(e) {
      return C(this.subscriptions, e), () => this.remove(e);
    }
    remove(e) {
      ne(this.subscriptions, e);
    }
    notify(e, t, n) {
      let r = this.subscriptions.length;
      if (r) {
        if (r === 1) this.subscriptions[0](e, t, n);
        else
          for (let i = 0; i < r; i++) {
            let r = this.subscriptions[i];
            r && r(e, t, n);
          }
      }
    }
    getSize() {
      return this.subscriptions.length;
    }
    clear() {
      this.subscriptions.length = 0;
    }
  },
  de = (e) => e * 1e3,
  fe = (e) => e / 1e3,
  pe = (e, t) => (t ? (1e3 / t) * e : 0),
  me = (e, t, n) =>
    (((1 - 3 * n + 3 * t) * e + (3 * n - 6 * t)) * e + 3 * t) * e,
  he = 1e-7,
  ge = 12;
function _e(e, t, n, r, i) {
  let a,
    o,
    s = 0;
  do (o = t + (n - t) / 2), (a = me(o, r, i) - e), a > 0 ? (n = o) : (t = o);
  while (Math.abs(a) > he && ++s < ge);
  return o;
}
function ve(e, t, n, r) {
  if (e === t && n === r) return ce;
  let i = (t) => _e(t, 0, 1, e, n);
  return (e) => (e === 0 || e === 1 ? e : me(i(e), t, r));
}
var ye = (e) => (t) => t <= 0.5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2,
  be = (e) => (t) => 1 - e(1 - t),
  xe = ve(0.33, 1.53, 0.69, 0.99),
  Se = be(xe),
  Ce = ye(Se),
  we = (e) =>
    e >= 1 ? 1 : (e *= 2) < 1 ? 0.5 * Se(e) : 0.5 * (2 - 2 ** (-10 * (e - 1))),
  E = (e) => 1 - Math.sin(Math.acos(e)),
  D = be(E),
  Te = ye(E),
  Ee = ve(0.42, 0, 1, 1),
  De = ve(0, 0, 0.58, 1),
  Oe = ve(0.42, 0, 0.58, 1),
  ke = (e) => Array.isArray(e) && typeof e[0] != `number`,
  O = (e) => Array.isArray(e) && typeof e[0] == `number`,
  k = {
    linear: ce,
    easeIn: Ee,
    easeInOut: Oe,
    easeOut: De,
    circIn: E,
    circInOut: Te,
    circOut: D,
    backIn: Se,
    backInOut: Ce,
    backOut: xe,
    anticipate: we,
  },
  Ae = (e) => typeof e == `string`,
  je = (e) => {
    if (O(e)) {
      e.length;
      let [t, n, r, i] = e;
      return ve(t, n, r, i);
    }
    return Ae(e) ? (k[e], `${e}`, k[e]) : e;
  },
  A = { delta: 0, timestamp: 0, isProcessing: !1 },
  Me;
function Ne() {
  Me = void 0;
}
var Pe = {
    now: () => (
      Me === void 0 &&
        Pe.set(
          A.isProcessing || re.useManualTiming ? A.timestamp : performance.now()
        ),
      Me
    ),
    set: (e) => {
      (Me = e), queueMicrotask(Ne);
    },
  },
  Fe = (e) => Math.round(e * 1e5) / 1e5,
  Ie = (e) => (t) => typeof t == `string` && t.startsWith(e),
  Le = Ie(`--`),
  Re = Ie(`var(--`),
  ze = (e) => (Re(e) ? Be.test(e.split(`/*`)[0].trim()) : !1),
  Be =
    /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function Ve(e) {
  return typeof e == `string` && e.split(`/*`)[0].includes(`var(--`);
}
var He = {
    test: (e) => typeof e == `number`,
    parse: parseFloat,
    transform: (e) => e,
  },
  Ue = { ...He, transform: (e) => w(0, 1, e) },
  We = { ...He, default: 1 },
  Ge = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function Ke(e) {
  return e == null;
}
var qe =
    /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,
  Je = (e, t) => (n) =>
    !!(
      (typeof n == `string` && qe.test(n) && n.startsWith(e)) ||
      (t && !Ke(n) && Object.prototype.hasOwnProperty.call(n, t))
    ),
  Ye = (e, t, n) => (r) => {
    if (typeof r != `string`) return r;
    let [i, a, o, s] = r.match(Ge);
    return {
      [e]: parseFloat(i),
      [t]: parseFloat(a),
      [n]: parseFloat(o),
      alpha: s === void 0 ? 1 : parseFloat(s),
    };
  },
  Xe = (e) => w(0, 255, e),
  Ze = { ...He, transform: (e) => Math.round(Xe(e)) },
  Qe = {
    test: Je(`rgb`, `red`),
    parse: Ye(`red`, `green`, `blue`),
    transform: ({ red: e, green: t, blue: n, alpha: r = 1 }) =>
      `rgba(` +
      Ze.transform(e) +
      `, ` +
      Ze.transform(t) +
      `, ` +
      Ze.transform(n) +
      `, ` +
      Fe(Ue.transform(r)) +
      `)`,
  };
function $e(e) {
  let t = ``,
    n = ``,
    r = ``,
    i = ``;
  return (
    e.length > 5
      ? ((t = e.substring(1, 3)),
        (n = e.substring(3, 5)),
        (r = e.substring(5, 7)),
        (i = e.substring(7, 9)))
      : ((t = e.substring(1, 2)),
        (n = e.substring(2, 3)),
        (r = e.substring(3, 4)),
        (i = e.substring(4, 5)),
        (t += t),
        (n += n),
        (r += r),
        (i += i)),
    {
      red: parseInt(t, 16),
      green: parseInt(n, 16),
      blue: parseInt(r, 16),
      alpha: i ? parseInt(i, 16) / 255 : 1,
    }
  );
}
var et = { test: Je(`#`), parse: $e, transform: Qe.transform },
  tt = (e) => ({
    test: (t) =>
      typeof t == `string` && t.endsWith(e) && t.split(` `).length === 1,
    parse: parseFloat,
    transform: (t) => `${t}${e}`,
  }),
  nt = tt(`deg`),
  rt = tt(`%`),
  j = tt(`px`),
  it = tt(`vh`),
  at = tt(`vw`),
  ot = {
    ...rt,
    parse: (e) => rt.parse(e) / 100,
    transform: (e) => rt.transform(e * 100),
  },
  st = {
    test: Je(`hsl`, `hue`),
    parse: Ye(`hue`, `saturation`, `lightness`),
    transform: ({ hue: e, saturation: t, lightness: n, alpha: r = 1 }) =>
      `hsla(` +
      Math.round(e) +
      `, ` +
      rt.transform(Fe(t)) +
      `, ` +
      rt.transform(Fe(n)) +
      `, ` +
      Fe(Ue.transform(r)) +
      `)`,
  },
  ct = {
    test: (e) => Qe.test(e) || et.test(e) || st.test(e),
    parse: (e) =>
      Qe.test(e) ? Qe.parse(e) : st.test(e) ? st.parse(e) : et.parse(e),
    transform: (e) =>
      typeof e == `string`
        ? e
        : e.hasOwnProperty(`red`)
        ? Qe.transform(e)
        : st.transform(e),
    getAnimatableNone: (e) => {
      let t = ct.parse(e);
      return (t.alpha = 0), ct.transform(t);
    },
  },
  lt =
    /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu,
  ut = new RegExp(Ge.source),
  dt = new RegExp(lt.source, `i`);
function ft(e) {
  return isNaN(e) && typeof e == `string` && (ut.test(e) || dt.test(e));
}
var pt = `number`,
  mt = `color`,
  ht = `var`,
  gt = `var(`,
  _t = "${}",
  vt =
    /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function yt(e) {
  let t = e.toString();
  return ut.test(t) || dt.test(t);
}
function bt(e) {
  let t = e.toString(),
    n = [],
    r = { color: [], number: [], var: [] },
    i = [],
    a = 0;
  return {
    values: n,
    split: t
      .replace(
        vt,
        (e) => (
          ct.test(e)
            ? (r.color.push(a), i.push(mt), n.push(ct.parse(e)))
            : e.startsWith(gt)
            ? (r.var.push(a), i.push(ht), n.push(e))
            : (r.number.push(a), i.push(pt), n.push(parseFloat(e))),
          ++a,
          _t
        )
      )
      .split(_t),
    indexes: r,
    types: i,
  };
}
function xt(e) {
  return bt(e).values;
}
function St({ split: e, types: t }) {
  let n = e.length;
  return (r) => {
    let i = ``;
    for (let a = 0; a < n; a++)
      if (((i += e[a]), r[a] !== void 0)) {
        let e = t[a];
        i += e === pt ? Fe(r[a]) : e === mt ? ct.transform(r[a]) : r[a];
      }
    return i;
  };
}
function Ct(e) {
  return St(bt(e));
}
var wt = (e) =>
    typeof e == `number` ? 0 : ct.test(e) ? ct.getAnimatableNone(e) : e,
  Tt = (e, t) =>
    typeof e == `number` ? (t?.trim().endsWith(`/`) ? e : 0) : wt(e);
function Et(e) {
  let t = bt(e);
  return St(t)(t.values.map((e, n) => Tt(e, t.split[n])));
}
var Dt = { test: ft, parse: xt, createTransformer: Ct, getAnimatableNone: Et };
function Ot(e, t, n) {
  return (
    n < 0 && (n += 1),
    n > 1 && --n,
    n < 1 / 6
      ? e + (t - e) * 6 * n
      : n < 1 / 2
      ? t
      : n < 2 / 3
      ? e + (t - e) * (2 / 3 - n) * 6
      : e
  );
}
function kt({ hue: e, saturation: t, lightness: n, alpha: r }) {
  (e /= 360), (t /= 100), (n /= 100);
  let i = 0,
    a = 0,
    o = 0;
  if (!t) i = a = o = n;
  else {
    let r = n < 0.5 ? n * (1 + t) : n + t - n * t,
      s = 2 * n - r;
    (i = Ot(s, r, e + 1 / 3)), (a = Ot(s, r, e)), (o = Ot(s, r, e - 1 / 3));
  }
  return {
    red: Math.round(i * 255),
    green: Math.round(a * 255),
    blue: Math.round(o * 255),
    alpha: r,
  };
}
function At(e, t) {
  return (n) => (n > 0 ? t : e);
}
var M = (e, t, n) => e + (t - e) * n,
  jt = (e, t, n) => {
    let r = e * e,
      i = n * (t * t - r) + r;
    return i < 0 ? 0 : Math.sqrt(i);
  },
  Mt = [et, Qe, st],
  Nt = (e) => Mt.find((t) => t.test(e));
function Pt(e) {
  let t = Nt(e);
  if (!t) return `${e}`, !1;
  let n = t.parse(e);
  return t === st && (n = kt(n)), n;
}
var Ft = (e, t) => {
    let n = Pt(e),
      r = Pt(t);
    if (!n || !r) return At(e, t);
    let i = { ...n };
    return (e) => (
      (i.red = jt(n.red, r.red, e)),
      (i.green = jt(n.green, r.green, e)),
      (i.blue = jt(n.blue, r.blue, e)),
      (i.alpha = M(n.alpha, r.alpha, e)),
      Qe.transform(i)
    );
  },
  It = new Set([`none`, `hidden`]);
function Lt(e, t) {
  return It.has(e) ? (n) => (n <= 0 ? e : t) : (n) => (n >= 1 ? t : e);
}
function Rt(e, t) {
  return (n) => M(e, t, n);
}
function zt(e) {
  return typeof e == `number`
    ? Rt
    : typeof e == `string`
    ? ze(e)
      ? At
      : ct.test(e)
      ? Ft
      : Ut
    : Array.isArray(e)
    ? Bt
    : typeof e == `object`
    ? ct.test(e)
      ? Ft
      : Vt
    : At;
}
function Bt(e, t) {
  let n = [...e],
    r = n.length,
    i = e.map((e, n) => zt(e)(e, t[n]));
  return (e) => {
    for (let t = 0; t < r; t++) n[t] = i[t](e);
    return n;
  };
}
function Vt(e, t) {
  let n = { ...e, ...t },
    r = {};
  for (let i in n)
    e[i] !== void 0 && t[i] !== void 0 && (r[i] = zt(e[i])(e[i], t[i]));
  return (e) => {
    for (let t in r) n[t] = r[t](e);
    return n;
  };
}
function Ht(e, t) {
  let n = [],
    r = { color: 0, var: 0, number: 0 };
  for (let i = 0; i < t.values.length; i++) {
    let a = t.types[i],
      o = e.indexes[a][r[a]],
      s = e.values[o] ?? 0;
    (n[i] = s), r[a]++;
  }
  return n;
}
var Ut = (e, t) => {
    let n = Dt.createTransformer(t),
      r = bt(e),
      i = bt(t);
    return r.indexes.var.length === i.indexes.var.length &&
      r.indexes.color.length === i.indexes.color.length &&
      r.indexes.number.length >= i.indexes.number.length
      ? (It.has(e) && !i.values.length) || (It.has(t) && !r.values.length)
        ? Lt(e, t)
        : le(Bt(Ht(r, i), i.values), n)
      : (`${e}${t}`, At(e, t));
  },
  Wt = /^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/iu;
function Gt(e, t) {
  let n = Wt.exec(e);
  if (!n) return;
  let r = Wt.exec(t);
  if (!r || n[2] !== r[2]) return;
  let i = n[2],
    a = parseFloat(n[1]),
    o = parseFloat(r[1]);
  return (e) => Fe(M(a, o, e)) + i;
}
function Kt(e, t, n) {
  if (typeof e == `number` && typeof t == `number` && typeof n == `number`)
    return M(e, t, n);
  if (typeof e == `string` && typeof t == `string`) {
    let n = Gt(e, t);
    if (n) return n;
  }
  return zt(e)(e, t);
}
var qt = [
  `setup`,
  `read`,
  `resolveKeyframes`,
  `preUpdate`,
  `update`,
  `preRender`,
  `render`,
  `postRender`,
];
function Jt(e) {
  let t = new Set(),
    n = new Set(),
    r = !1,
    i = !1,
    a = new Set(),
    o = { delta: 0, timestamp: 0, isProcessing: !1 };
  function s(t) {
    a.has(t) && (n.add(t), e()), t(o);
  }
  let c = {
    schedule: (e, i = !1, o = !1) => {
      let s = o && r ? t : n;
      return i && a.add(e), s.add(e), e;
    },
    cancel: (e) => {
      n.delete(e), a.delete(e);
    },
    process: (e) => {
      if (((o = e), r)) {
        i = !0;
        return;
      }
      r = !0;
      let a = t;
      (t = n),
        (n = a),
        t.forEach(s),
        t.clear(),
        (r = !1),
        i && ((i = !1), c.process(e));
    },
  };
  return c;
}
var Yt = 40;
function Xt(e, t, n = { delta: 0, timestamp: 0, isProcessing: !1 }) {
  let r = !1,
    i = !0,
    a = () => (r = !0),
    o = qt.reduce((e, t) => ((e[t] = Jt(a)), e), {}),
    {
      setup: s,
      read: c,
      resolveKeyframes: l,
      preUpdate: u,
      update: d,
      preRender: f,
      render: p,
      postRender: m,
    } = o,
    h = () => {
      let a = re.useManualTiming,
        o = a ? n.timestamp : performance.now();
      (r = !1),
        a ||
          (n.delta = i ? 1e3 / 60 : Math.max(Math.min(o - n.timestamp, Yt), 1)),
        (n.timestamp = o),
        (n.isProcessing = !0),
        s.process(n),
        c.process(n),
        l.process(n),
        u.process(n),
        d.process(n),
        f.process(n),
        p.process(n),
        m.process(n),
        (n.isProcessing = !1),
        r && t && ((i = !1), e(h));
    },
    g = () => {
      (r = !0), (i = !0), n.isProcessing || e(h);
    };
  return {
    schedule: qt.reduce((e, t) => {
      let n = o[t];
      return (e[t] = (e, t = !1, i = !1) => (r || g(), n.schedule(e, t, i))), e;
    }, {}),
    cancel: (e) => {
      for (let t = 0; t < qt.length; t++) o[qt[t]].cancel(e);
    },
    state: n,
    steps: o,
  };
}
var {
    schedule: N,
    cancel: P,
    steps: Zt,
  } = Xt(
    typeof requestAnimationFrame < `u` ? requestAnimationFrame : ce,
    !0,
    A
  ),
  Qt = (e) => {
    let t = ({ timestamp: t }) => e(t);
    return {
      start: (e = !0) => N.update(t, e),
      stop: () => P(t),
      now: () => (A.isProcessing ? A.timestamp : Pe.now()),
    };
  },
  $t = (e, t, n = 10) => {
    let r = ``,
      i = Math.max(Math.round(t / n), 2);
    for (let t = 0; t < i; t++)
      r += Math.round(e(t / (i - 1)) * 1e4) / 1e4 + `, `;
    return `linear(${r.substring(0, r.length - 2)})`;
  },
  en = 2e4;
function tn(e, t = 50, n = en, r) {
  let i = 0,
    a = e.next(i);
  for (r?.push(a.value); !a.done && i < n; )
    (i += t), (a = e.next(i)), r?.push(a.value);
  return i >= n ? 1 / 0 : i;
}
function nn(e, t = 100, n) {
  let r = n({ ...e, keyframes: [0, t] }),
    i = Math.min(tn(r), en);
  return {
    type: `keyframes`,
    ease: (e) => r.next(i * e).value / t,
    duration: fe(i),
  };
}
var rn = {
    stiffness: 100,
    damping: 10,
    mass: 1,
    duration: 800,
    bounce: 0.3,
    visualDuration: 0.3,
    restSpeed: { granular: 0.01, default: 2 },
    restDelta: { granular: 0.005, default: 0.5 },
    minDuration: 0.01,
    maxDuration: 10,
    minDamping: 0.05,
  },
  an = (e) =>
    e < 0 ? 1 / Math.max(1 + e, rn.minDamping) : Math.max(1 - e, rn.minDamping);
function on(e, t) {
  if (!(e > 1)) return 1;
  let n = Math.sqrt(e * e - 1),
    r = e - n,
    i = e + n,
    a = 2 * n * Math.exp(-t) * (1 + t);
  return (
    ln(
      (e) => i * Math.exp(-r * e) - r * Math.exp(-i * e) - a,
      (e) => Math.exp(-i * e) - Math.exp(-r * e),
      t
    ) / t
  );
}
function sn(e, t) {
  return e * Math.sqrt(1 - t * t);
}
var cn = 12;
function ln(e, t, n) {
  let r = n;
  for (let n = 1; n < cn; n++) r -= e(r) / t(r);
  return r;
}
var un = 0.001;
function dn({ duration: e = rn.duration, bounce: t = rn.bounce }) {
  let n, r;
  rn.maxDuration;
  let i = an(t);
  (e = w(rn.minDuration, rn.maxDuration, fe(e))),
    i < 1
      ? ((n = (t) => {
          let n = t * i,
            r = n * e,
            a = sn(t, i),
            o = Math.exp(-r);
          return un - (n / a) * o;
        }),
        (r = (t) => {
          let r = t * i * e,
            a = i * i * t * t * e,
            o = Math.exp(-r),
            s = sn(t * t, i);
          return ((-n(t) + un > 0 ? -1 : 1) * -a * o) / s;
        }))
      : ((n = (t) => -0.001 + Math.exp(-t * e) * (t * e + 1)),
        (r = (t) => Math.exp(-t * e) * (-t * (e * e))));
  let a = 5 / e,
    o = ln(n, r, a),
    s = o * on(i, o * e),
    c = s * s;
  return { stiffness: c, damping: i * 2 * Math.sqrt(c), duration: de(e) };
}
var fn = (e, t) => (t ? e >= 0 : e > 0) && e < 1 / 0;
function pn(e, t) {
  if (fn(e, t)) return e;
}
function mn(e) {
  let t = pn(e.stiffness),
    n = pn(e.damping, !0),
    r = pn(e.mass),
    i = {
      ...e,
      stiffness: t ?? rn.stiffness,
      damping: n ?? rn.damping,
      mass: r ?? rn.mass,
      isResolvedFromDuration: !1,
      isTimeDefined:
        (t ?? n ?? r) === void 0 &&
        (e.duration !== void 0 || e.bounce !== void 0),
    };
  if (i.isTimeDefined) {
    if (e.visualDuration) {
      let t = an(e.bounce || 0),
        n =
          ((2 * Math.PI) / (e.visualDuration * 1.2)) *
          on(t, (2 * Math.PI) / 1.2);
      (i.stiffness = n * n), (i.damping = 2 * t * Math.sqrt(i.stiffness));
    } else Object.assign(i, dn(i)), (i.isResolvedFromDuration = !0);
    (fn(i.stiffness) && fn(i.damping, !0)) ||
      ((i.stiffness = rn.stiffness), (i.damping = rn.damping));
  }
  return i;
}
function hn(e = rn.visualDuration, t = rn.bounce) {
  let n =
      typeof e == `object`
        ? e
        : { visualDuration: e, keyframes: [0, 1], bounce: t },
    r = n.keyframes[0],
    i = n.keyframes[n.keyframes.length - 1],
    a = { done: !1, value: r },
    {
      stiffness: o,
      damping: s,
      mass: c,
      duration: l,
      isResolvedFromDuration: u,
      isTimeDefined: d,
    } = mn({ ...n }),
    f = (e) => (d ? 0 : -fe(e)),
    p = s / (2 * Math.sqrt(o * c)),
    m = fe(Math.sqrt(o / c)),
    h = p * m,
    g = {
      target: i,
      delta: i - r,
      velocity: f(n.velocity || 0) || 0,
      restSpeed: 0,
      restDelta: 0,
    },
    _ = () => {
      let e = Math.abs(g.delta) < 5;
      (g.restSpeed =
        n.restSpeed || (e ? rn.restSpeed.granular : rn.restSpeed.default)),
        (g.restDelta =
          n.restDelta || (e ? rn.restDelta.granular : rn.restDelta.default));
    };
  _();
  let v, y, b;
  if (p < 1) {
    let e = sn(m, p),
      t = { A: 0, sinC: 0, cosC: 0, t: -1, env: 0, sin: 0, cos: 0 };
    b = () => {
      (t.A = (g.velocity + h * g.delta) / e),
        (t.sinC = h * t.A + g.delta * e),
        (t.cosC = h * g.delta - t.A * e);
    };
    let n = (n) => {
      n !== t.t &&
        ((t.t = n),
        (t.env = Math.exp(-h * n)),
        (t.sin = Math.sin(e * n)),
        (t.cos = Math.cos(e * n)));
    };
    (v = (e) => (n(e), g.target - t.env * (t.A * t.sin + g.delta * t.cos))),
      (y = (e) => (n(e), t.env * (t.sinC * t.sin + t.cosC * t.cos)));
  } else if (p === 1) {
    v = (e) =>
      g.target - Math.exp(-m * e) * (g.delta + (g.velocity + m * g.delta) * e);
    let e = { C: 0 };
    (b = () => {
      e.C = g.velocity + m * g.delta;
    }),
      (y = (t) => Math.exp(-m * t) * (m * e.C * t - g.velocity));
  } else {
    let e = m * Math.sqrt(p * p - 1),
      t = h - e,
      n = h + e,
      r = d ? 1 / 0 : 300 / e,
      i = (e, t) => Math.exp(t > r ? -e * r - h * (t - r) : -e * t),
      a = { S: 0, F: 0 };
    (b = () => {
      let t = (g.velocity + h * g.delta) / e;
      (a.S = (g.delta + t) / 2), (a.F = (g.delta - t) / 2);
    }),
      (v = (e) => g.target - a.S * i(t, e) - a.F * i(n, e)),
      (y = (e) => t * a.S * i(t, e) + n * a.F * i(n, e));
  }
  b();
  let x = (u && l) || null,
    S = {
      calculatedDuration: x,
      retarget: (e, t) => {
        (g.target = e[e.length - 1]),
          (g.delta = g.target - e[0]),
          (g.velocity = f(t)),
          (n.restSpeed && n.restDelta) || _(),
          (S.calculatedDuration = x),
          (a.done = !1),
          b();
      },
      velocity: (e) => de(y(e)),
      next: (e) => {
        let t = v(e);
        if (u) a.done = e >= l;
        else {
          let n = de(y(e));
          a.done =
            Math.abs(n) <= g.restSpeed && Math.abs(g.target - t) <= g.restDelta;
        }
        return (a.value = a.done ? g.target : t), a;
      },
      toString: () => {
        let e = Math.min(tn(S), en),
          t = $t((t) => S.next(e * t).value, e, 30);
        return e + `ms ` + t;
      },
      toTransition: () => {},
    };
  return S;
}
hn.applyToOptions = (e) => {
  let t = nn(e, 100, hn);
  return (
    (e.ease = t.ease), (e.duration = de(t.duration)), (e.type = `keyframes`), e
  );
};
function gn({
  keyframes: e,
  velocity: t = 0,
  power: n = 0.8,
  timeConstant: r = 325,
  bounceDamping: i = 10,
  bounceStiffness: a = 500,
  modifyTarget: o,
  min: s,
  max: c,
  restDelta: l = 0.5,
  restSpeed: u,
}) {
  let d = e[0],
    f = { done: !1, value: d },
    p = (e) => e < s || e > c,
    m = (e) =>
      s === void 0
        ? c
        : c === void 0 || Math.abs(s - e) < Math.abs(c - e)
        ? s
        : c,
    h = n * t,
    g = d + h,
    _ = o === void 0 ? g : o(g);
  _ !== g && (h = _ - d);
  let v = (e) => -h * Math.exp(-e / r),
    y = (e) => {
      let t = v(e);
      (f.done = Math.abs(t) <= l), (f.value = f.done ? _ : _ + t);
    },
    b,
    x,
    S = (e) => {
      p(f.value) &&
        ((b = e),
        (x = hn({
          keyframes: [f.value, m(f.value)],
          velocity: (-v(e) / r) * 1e3,
          damping: i,
          stiffness: a,
          restDelta: l,
          restSpeed: u,
        })));
    };
  return (
    S(0),
    {
      calculatedDuration: null,
      next: (e) => {
        let t = !1;
        return (
          !x && b === void 0 && ((t = !0), y(e), S(e)),
          b !== void 0 && e >= b ? x.next(e - b) : (!t && y(e), f)
        );
      },
    }
  );
}
function _n(e, t, n) {
  let r = [],
    i = n || re.mix || Kt,
    a = e.length - 1;
  for (let n = 0; n < a; n++) {
    let a = i(e[n], e[n + 1]);
    t && (a = le(Array.isArray(t) ? t[n] || ce : t, a)), r.push(a);
  }
  return r;
}
function vn(e, t, { clamp: n = !0, ease: r, mixer: i } = {}) {
  let a = e.length;
  if ((t.length, a === 1)) return () => t[0];
  if (a === 2 && t[0] === t[1]) return () => t[1];
  let o = e[0] === e[1];
  e[0] > e[a - 1] && ((e = [...e].reverse()), (t = [...t].reverse()));
  let s = _n(t, r, i),
    c = s.length,
    l = (n) => {
      if (o && n < e[0]) return t[0];
      let r = 0;
      if (c > 1) for (; r < e.length - 2 && !(n < e[r + 1]); r++);
      let i = T(e[r], e[r + 1], n);
      return s[r](i);
    };
  return n ? (t) => l(w(e[0], e[a - 1], t)) : l;
}
function yn(e, t) {
  let n = e[e.length - 1];
  for (let r = 1; r <= t; r++) {
    let i = T(0, t, r);
    e.push(M(n, 1, i));
  }
}
function bn(e) {
  let t = [0];
  return yn(t, e.length - 1), t;
}
function xn(e, t) {
  return e.map((e) => e * t);
}
function Sn(e, t) {
  return e.map(() => t || Oe).splice(0, e.length - 1);
}
function Cn({
  duration: e = 300,
  keyframes: t,
  times: n,
  ease: r = `easeInOut`,
}) {
  let i = ke(r) ? r.map(je) : je(r) || Oe,
    a = { done: !1, value: t[0] };
  if (
    t.length === 2 &&
    !Array.isArray(i) &&
    (!n || n.length !== 2 || (n[0] === 0 && n[1] === 1))
  ) {
    let [n, r] = t,
      o = n === r ? void 0 : (re.mix || Kt)(n, r);
    return {
      calculatedDuration: e,
      next: (t) => (
        (a.value = o ? o(i(e > 0 ? w(0, 1, t / e) : 1)) : r),
        (a.done = t >= e),
        a
      ),
    };
  }
  let o = vn(xn(n && n.length === t.length ? n : bn(t), e), t, {
    ease: Array.isArray(i) ? i : Sn(t, i),
  });
  return {
    calculatedDuration: e,
    next: (t) => ((a.value = o(t)), (a.done = t >= e), a),
  };
}
var wn = 5;
function Tn(e, t, n) {
  let r = Math.max(t - wn, 0);
  return pe(n - e(r), t - r);
}
function En(e, t, n = 0) {
  return t <= 0
    ? n
    : e.velocity
    ? e.velocity(t)
    : Tn((t) => e.next(t).value, t, e.next(t).value);
}
var Dn = (e) => e !== null;
function On(e, { repeat: t, repeatType: n = `loop` }, r, i = 1) {
  let a = e.filter(Dn),
    o = i < 0 || (t && n !== `loop` && t % 2 == 1) ? 0 : a.length - 1;
  return !o || r === void 0 ? a[o] : r;
}
var kn = { decay: gn, inertia: gn, tween: Cn, keyframes: Cn, spring: hn };
function An(e) {
  typeof e.type == `string` && (e.type = kn[e.type]);
}
function jn(e, t) {
  return {
    kind: e,
    animation: t,
    timestamp: Pe.now(),
    frameTimestamp: A.timestamp,
    frameIsProcessing: A.isProcessing,
  };
}
function Mn(e, t, n) {
  let r = globalThis.__MOTION_INSPECT__;
  if (r)
    try {
      r({ ...jn(`animation-start`, e), options: n ? { ...t, ...n } : t });
    } catch {}
}
function Nn(e, t) {
  let n = globalThis.__MOTION_INSPECT__;
  if (n)
    try {
      n({ ...jn(`layout-animation-start`, e), node: t });
    } catch {}
}
var Pn = class {
    constructor() {
      this.isResolved = !1;
    }
    get finished() {
      return (
        (this._finished ||= this.isResolved
          ? Promise.resolve()
          : new Promise((e) => {
              this._resolve = e;
            })),
        this._finished
      );
    }
    updateFinished() {
      (this._finished = this._resolve = void 0), (this.isResolved = !1);
    }
    notifyFinished() {
      (this.isResolved = !0), this._resolve?.();
    }
    then(e, t) {
      return this.finished.then(e, t);
    }
  },
  Fn = (e) => e / 100,
  In = class extends Pn {
    constructor(e) {
      super(),
        (this.state = `idle`),
        (this.startTime = null),
        (this.isStopped = !1),
        (this.currentTime = 0),
        (this.holdTime = null),
        (this.playbackSpeed = 1),
        (this.delayState = { done: !1, value: void 0 }),
        (this.stop = () => {
          let { motionValue: e } = this.options;
          e && e.updatedAt !== Pe.now() && this.tick(Pe.now()),
            (this.isStopped = !0),
            this.state !== `idle` && (this.teardown(), this.options.onStop?.());
        }),
        (this.options = e),
        this.initAnimation(),
        this.play(),
        e.autoplay === !1 && this.pause(),
        Mn(this, this.options);
    }
    initAnimation() {
      let { options: e } = this;
      An(e);
      let {
          type: t = Cn,
          repeat: n = 0,
          repeatDelay: r = 0,
          repeatType: i,
          velocity: a = 0,
        } = e,
        { keyframes: o } = e,
        s = t || Cn;
      s !== Cn &&
        typeof o[0] != `number` &&
        ((this.mixKeyframes = le(Fn, Kt(o[0], o[1]))), (o = [0, 100]));
      let c = s(o === e.keyframes ? e : { ...e, keyframes: o });
      i === `mirror` &&
        (this.mirroredGenerator = s({
          ...e,
          keyframes: [...o].reverse(),
          velocity: -a,
        })),
        c.calculatedDuration === null && (c.calculatedDuration = tn(c));
      let { calculatedDuration: l } = c;
      (this.calculatedDuration = l),
        (this.resolvedDuration = l + r),
        (this.totalDuration = this.resolvedDuration * (n + 1) - r),
        (this.generator = c);
    }
    updateTime(e) {
      let t = Math.round(e - this.startTime) * this.playbackSpeed;
      this.currentTime = this.holdTime === null ? t : this.holdTime;
    }
    tick(e, t = !1) {
      let {
        generator: n,
        totalDuration: r,
        mixKeyframes: i,
        mirroredGenerator: a,
        resolvedDuration: o,
        calculatedDuration: s,
      } = this;
      if (this.startTime === null) return n.next(0);
      let {
        delay: c = 0,
        keyframes: l,
        repeat: u,
        repeatType: d,
        repeatDelay: f,
        type: p,
        onUpdate: m,
        finalKeyframe: h,
      } = this.options;
      this.speed > 0
        ? (this.startTime = Math.min(this.startTime, e))
        : this.speed < 0 &&
          (this.startTime = Math.min(e - r / this.speed, this.startTime)),
        t ? (this.currentTime = e) : this.updateTime(e);
      let g = this.currentTime - c * (this.playbackSpeed >= 0 ? 1 : -1),
        _ = this.playbackSpeed >= 0 ? g < 0 : g > r;
      (this.currentTime = Math.max(g, 0)),
        this.state === `finished` &&
          this.holdTime === null &&
          (this.currentTime = r);
      let v = this.currentTime,
        y = n;
      if (u) {
        let e = Math.min(this.currentTime, r) / o,
          t = Math.floor(e),
          n = e % 1;
        !n && e >= 1 && (n = 1),
          n === 1 && t--,
          (t = Math.min(t, u + 1)),
          t % 2 &&
            (d === `reverse`
              ? ((n = 1 - n), f && (n -= f / o))
              : d === `mirror` && (y = a)),
          (v = w(0, 1, n) * o);
      }
      let b;
      _
        ? ((this.delayState.value = l[0]), (b = this.delayState))
        : (b = y.next(v)),
        i && !_ && (b.value = i(b.value));
      let { done: x } = b;
      !_ &&
        s !== null &&
        (x =
          this.playbackSpeed >= 0
            ? this.currentTime >= r
            : this.currentTime <= 0);
      let S =
        this.holdTime === null &&
        (this.state === `finished` || (this.state === `running` && x));
      return (
        S && p !== gn && (b.value = On(l, this.options, h, this.speed)),
        m && m(b.value),
        S && this.finish(),
        b
      );
    }
    then(e, t) {
      return this.finished.then(e, t);
    }
    get duration() {
      return fe(this.calculatedDuration);
    }
    get iterationDuration() {
      let { delay: e = 0 } = this.options || {};
      return this.duration + fe(e);
    }
    get time() {
      return fe(this.currentTime);
    }
    set time(e) {
      (e = de(e)),
        (this.currentTime = e),
        this.startTime === null ||
        this.holdTime !== null ||
        this.playbackSpeed === 0
          ? (this.holdTime = e)
          : this.driver &&
            (this.startTime = this.driver.now() - e / this.playbackSpeed),
        this.driver
          ? this.driver.start(!1)
          : ((this.startTime = 0),
            (this.state = `paused`),
            (this.holdTime = e),
            this.tick(e));
    }
    getGeneratorVelocity() {
      return En(this.generator, this.currentTime, this.options.velocity);
    }
    get speed() {
      return this.playbackSpeed;
    }
    set speed(e) {
      let t = this.playbackSpeed !== e;
      t && this.driver && this.updateTime(Pe.now()),
        (this.playbackSpeed = e),
        t && this.driver && (this.time = fe(this.currentTime));
    }
    play() {
      if (this.isStopped) return;
      let { driver: e = Qt, startTime: t } = this.options;
      (this.driver ||= e((e) => this.tick(e))), this.options.onPlay?.();
      let n = this.driver.now();
      this.state === `finished`
        ? (this.updateFinished(), (this.startTime = n))
        : this.holdTime === null
        ? (this.startTime ||= t ?? n)
        : (this.startTime = n - this.holdTime),
        this.state === `finished` &&
          this.speed < 0 &&
          (this.startTime += this.calculatedDuration),
        (this.holdTime = null),
        (this.state = `running`),
        this.driver.start();
    }
    pause() {
      (this.state = `paused`),
        this.updateTime(Pe.now()),
        (this.holdTime = this.currentTime);
    }
    complete() {
      this.state !== `running` && this.play(),
        (this.state = `finished`),
        (this.holdTime = null);
    }
    finish() {
      this.notifyFinished(),
        this.teardown(),
        (this.state = `finished`),
        this.options.onComplete?.();
    }
    cancel() {
      (this.holdTime = null),
        (this.startTime = 0),
        this.tick(0),
        this.teardown(),
        this.options.onCancel?.();
    }
    teardown() {
      (this.state = `idle`),
        this.stopDriver(),
        (this.startTime = this.holdTime = null);
    }
    stopDriver() {
      this.driver &&= (this.driver.stop(), void 0);
    }
    sample(e) {
      return (this.startTime = 0), this.tick(e, !0);
    }
    attachTimeline(e) {
      return (
        this.options.allowFlatten &&
          ((this.options.type = `keyframes`),
          (this.options.ease = `linear`),
          this.initAnimation()),
        this.driver?.stop(),
        e.observe(this)
      );
    }
  },
  Ln = new Set([`brightness`, `contrast`, `saturate`, `opacity`]);
function Rn(e) {
  let [t, n] = e.slice(0, -1).split(`(`);
  if (t === `drop-shadow`) return e;
  let [r] = n.match(Ge) || [];
  if (!r) return e;
  let i = n.replace(r, ``),
    a = +!!Ln.has(t);
  return r !== n && (a *= 100), t + `(` + a + i + `)`;
}
var zn = /\b([a-z-]*)\(.*?\)/gu,
  Bn = {
    ...Dt,
    getAnimatableNone: (e) => {
      let t = e.match(zn);
      return t ? t.map(Rn).join(` `) : e;
    },
  },
  Vn = {
    ...Dt,
    getAnimatableNone: (e) => {
      let t = Dt.parse(e);
      return Dt.createTransformer(e)(
        t.map((e) =>
          typeof e == `number`
            ? 0
            : typeof e == `object`
            ? { ...e, alpha: 1 }
            : e
        )
      );
    },
  },
  Hn = { ...He, transform: Math.round },
  Un = {
    borderWidth: j,
    borderTopWidth: j,
    borderRightWidth: j,
    borderBottomWidth: j,
    borderLeftWidth: j,
    borderRadius: j,
    borderTopLeftRadius: j,
    borderTopRightRadius: j,
    borderBottomRightRadius: j,
    borderBottomLeftRadius: j,
    width: j,
    maxWidth: j,
    height: j,
    maxHeight: j,
    top: j,
    right: j,
    bottom: j,
    left: j,
    inset: j,
    insetBlock: j,
    insetBlockStart: j,
    insetBlockEnd: j,
    insetInline: j,
    insetInlineStart: j,
    insetInlineEnd: j,
    padding: j,
    paddingTop: j,
    paddingRight: j,
    paddingBottom: j,
    paddingLeft: j,
    paddingBlock: j,
    paddingBlockStart: j,
    paddingBlockEnd: j,
    paddingInline: j,
    paddingInlineStart: j,
    paddingInlineEnd: j,
    margin: j,
    marginTop: j,
    marginRight: j,
    marginBottom: j,
    marginLeft: j,
    marginBlock: j,
    marginBlockStart: j,
    marginBlockEnd: j,
    marginInline: j,
    marginInlineStart: j,
    marginInlineEnd: j,
    fontSize: j,
    backgroundPositionX: j,
    backgroundPositionY: j,
    rotate: nt,
    pathRotation: nt,
    rotateX: nt,
    rotateY: nt,
    rotateZ: nt,
    scale: We,
    scaleX: We,
    scaleY: We,
    scaleZ: We,
    skew: nt,
    skewX: nt,
    skewY: nt,
    distance: j,
    translateX: j,
    translateY: j,
    translateZ: j,
    x: j,
    y: j,
    z: j,
    perspective: j,
    transformPerspective: j,
    opacity: Ue,
    originX: ot,
    originY: ot,
    originZ: j,
    zIndex: Hn,
    fillOpacity: Ue,
    strokeOpacity: Ue,
    numOctaves: Hn,
  },
  Wn = {
    ...Un,
    color: ct,
    backgroundColor: ct,
    outlineColor: ct,
    fill: ct,
    stroke: ct,
    borderColor: ct,
    borderTopColor: ct,
    borderRightColor: ct,
    borderBottomColor: ct,
    borderLeftColor: ct,
    filter: Bn,
    WebkitFilter: Bn,
    mask: Vn,
    WebkitMask: Vn,
  },
  Gn = (e) => Wn[e],
  Kn = new Set([Bn, Vn]);
function qn(e, t) {
  let n = Gn(e);
  return (
    Kn.has(n) || (n = Dt), n.getAnimatableNone ? n.getAnimatableNone(t) : void 0
  );
}
function Jn(e) {
  for (let t = 1; t < e.length; t++) e[t] ?? (e[t] = e[t - 1]);
}
var Yn = (e) => (e * 180) / Math.PI,
  Xn = (e) => Qn(Yn(Math.atan2(e[1], e[0]))),
  Zn = {
    x: 4,
    y: 5,
    translateX: 4,
    translateY: 5,
    scaleX: 0,
    scaleY: 3,
    scale: (e) => (Math.abs(e[0]) + Math.abs(e[3])) / 2,
    rotate: Xn,
    rotateZ: Xn,
    skewX: (e) => Yn(Math.atan(e[1])),
    skewY: (e) => Yn(Math.atan(e[2])),
    skew: (e) => (Math.abs(e[1]) + Math.abs(e[2])) / 2,
  },
  Qn = (e) => ((e %= 360), e < 0 && (e += 360), e),
  $n = Xn,
  er = (e) => Math.sqrt(e[0] * e[0] + e[1] * e[1]),
  tr = (e) => Math.sqrt(e[4] * e[4] + e[5] * e[5]),
  nr = {
    x: 12,
    y: 13,
    z: 14,
    translateX: 12,
    translateY: 13,
    translateZ: 14,
    scaleX: er,
    scaleY: tr,
    scale: (e) => (er(e) + tr(e)) / 2,
    rotateX: (e) => Qn(Yn(Math.atan2(e[6], e[5]))),
    rotateY: (e) => Qn(Yn(Math.atan2(-e[2], e[0]))),
    rotateZ: $n,
    rotate: $n,
    skewX: (e) => Yn(Math.atan(e[4])),
    skewY: (e) => Yn(Math.atan(e[1])),
    skew: (e) => (Math.abs(e[1]) + Math.abs(e[4])) / 2,
  };
function rr(e) {
  return +!!e.includes(`scale`);
}
function ir(e, t) {
  if (!e || e === `none`) return rr(t);
  let n = e.match(/^matrix3d\(([-\d.e\s,]+)\)$/u),
    r,
    i;
  if (n) (r = nr), (i = n);
  else {
    let t = e.match(/^matrix\(([-\d.e\s,]+)\)$/u);
    (r = Zn), (i = t);
  }
  if (!i) return rr(t);
  let a = r[t],
    o = i[1].split(`,`).map(or);
  return typeof a == `function` ? a(o) : o[a];
}
var ar = (e, t) => {
  let { transform: n = `none` } = getComputedStyle(e);
  return ir(n, t);
};
function or(e) {
  return parseFloat(e.trim());
}
var sr = [
    `transformPerspective`,
    `x`,
    `y`,
    `z`,
    `translateX`,
    `translateY`,
    `translateZ`,
    `scale`,
    `scaleX`,
    `scaleY`,
    `rotate`,
    `rotateX`,
    `rotateY`,
    `rotateZ`,
    `skew`,
    `skewX`,
    `skewY`,
  ],
  cr = new Set([...sr, `pathRotation`]),
  lr = (e) => e === He || e === j,
  ur = new Set([`x`, `y`, `z`]),
  dr = sr.filter((e) => !ur.has(e));
function fr(e) {
  let t = [];
  return (
    dr.forEach((n) => {
      let r = e.getValue(n);
      if (r !== void 0) {
        let e = r.get(),
          i = +!!n.startsWith(`scale`);
        if (e === i) return;
        t.push([n, e]), r.set(i);
      }
    }),
    t
  );
}
var pr = new Set([`bottom`, `right`]);
function mr(e, t, n, r, i, a) {
  let o = parseFloat(e);
  if (!isNaN(o)) return o;
  let { min: s, max: c } = t()[n],
    l = c - s;
  return a === `border-box` ? l : l - parseFloat(r) - parseFloat(i);
}
var hr = {
  width: (
    { width: e, paddingLeft: t = `0`, paddingRight: n = `0`, boxSizing: r },
    i
  ) => mr(e, i, `x`, t, n, r),
  height: (
    { height: e, paddingTop: t = `0`, paddingBottom: n = `0`, boxSizing: r },
    i
  ) => mr(e, i, `y`, t, n, r),
  top: ({ top: e }) => parseFloat(e),
  left: ({ left: e }) => parseFloat(e),
  bottom: ({ top: e }, t) => {
    let { y: n } = t();
    return parseFloat(e) + (n.max - n.min);
  },
  right: ({ left: e }, t) => {
    let { x: n } = t();
    return parseFloat(e) + (n.max - n.min);
  },
  x: ({ transform: e }) => ir(e, `x`),
  y: ({ transform: e }) => ir(e, `y`),
};
(hr.translateX = hr.x), (hr.translateY = hr.y);
var gr = new Set(),
  _r = !1,
  vr = !1,
  yr = !1;
function br() {
  if (vr) {
    let e = [],
      t = new Set(),
      n = new Set();
    gr.forEach((r) => {
      r.needsMeasurement &&
        (e.push(r), t.add(r.element), pr.has(r.name) && n.add(r.element));
    });
    let r = new Map();
    n.forEach((e) => {
      let t = fr(e);
      t.length && (r.set(e, t), e.render());
    }),
      e.forEach((e) => e.measureInitialState()),
      t.forEach((e) => {
        e.render();
        let t = r.get(e);
        t &&
          t.forEach(([t, n]) => {
            e.getValue(t)?.set(n);
          });
      }),
      e.forEach((e) => e.measureEndState()),
      e.forEach((e) => {
        e.suspendedScrollY !== void 0 && window.scrollTo(0, e.suspendedScrollY);
      });
  }
  (vr = !1), (_r = !1), gr.forEach((e) => e.complete(yr)), gr.clear();
}
function xr() {
  gr.forEach((e) => {
    e.readKeyframes(), e.needsMeasurement && (vr = !0);
  });
}
function Sr() {
  (yr = !0), xr(), br(), (yr = !1);
}
function Cr(e, t, n) {
  if (typeof e == `string`) {
    if (ie(e) || oe(e)) return parseFloat(e);
    if (!Dt.test(e) && Dt.test(n)) return qn(t, n);
  }
  return e ?? void 0;
}
var wr = class {
    constructor(e, t, n, r, i, a = !1) {
      (this.state = `pending`),
        (this.isAsync = !1),
        (this.needsMeasurement = !1),
        (this.unresolvedKeyframes = [...e]),
        (this.onComplete = t),
        (this.name = n),
        (this.motionValue = r),
        (this.element = i),
        (this.isAsync = a);
    }
    scheduleResolve() {
      (this.state = `scheduled`),
        this.isAsync
          ? (gr.add(this),
            _r || ((_r = !0), N.read(xr), N.resolveKeyframes(br)))
          : (this.readKeyframes(), this.complete());
    }
    readKeyframes() {
      let {
        unresolvedKeyframes: e,
        name: t,
        element: n,
        motionValue: r,
      } = this;
      if (e[0] === null) {
        let i = r?.get(),
          a = e[e.length - 1];
        if (i !== void 0) e[0] = i;
        else if (n && t) {
          let r = Cr(n.readValue(t, a), t, a);
          r !== void 0 && (e[0] = r);
        }
        e[0] === void 0 && (e[0] = a), r && i === void 0 && r.set(e[0]);
      }
      Jn(e);
    }
    setFinalKeyframe() {}
    measureInitialState() {}
    renderEndStyles() {}
    measureEndState() {}
    complete(e = !1) {
      (this.state = `complete`),
        this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, e),
        gr.delete(this);
    }
    cancel() {
      this.state === `scheduled` && (gr.delete(this), (this.state = `pending`));
    }
    resume() {
      this.state === `pending` && this.scheduleResolve();
    }
  },
  Tr = (e) => e.startsWith(`--`);
function Er(e, t, n) {
  Tr(t) ? e.style.setProperty(t, n) : (e.style[t] = n);
}
var Dr = {};
function Or(e, t) {
  let n = se(e);
  return () => Dr[t] ?? n();
}
var kr = Or(() => window.ScrollTimeline !== void 0, `scrollTimeline`),
  Ar = Or(() => {
    try {
      document
        .createElement(`div`)
        .animate({ opacity: 0 }, { easing: `linear(0, 1)` });
    } catch {
      return !1;
    }
    return !0;
  }, `linearEasing`),
  jr = ([e, t, n, r]) => `cubic-bezier(${e}, ${t}, ${n}, ${r})`,
  Mr = {
    linear: `linear`,
    ease: `ease`,
    easeIn: `ease-in`,
    easeOut: `ease-out`,
    easeInOut: `ease-in-out`,
    circIn: jr([0, 0.65, 0.55, 1]),
    circOut: jr([0.55, 0, 1, 0.45]),
    backIn: jr([0.31, 0.01, 0.66, -0.59]),
    backOut: jr([0.33, 1.53, 0.69, 0.99]),
  };
function Nr(e, t) {
  if (e)
    return typeof e == `function`
      ? Ar()
        ? $t(e, t)
        : `ease-out`
      : O(e)
      ? jr(e)
      : Array.isArray(e)
      ? e.map((e) => Nr(e, t) || Mr.easeOut)
      : Mr[e];
}
function Pr(
  e,
  t,
  n,
  {
    delay: r = 0,
    duration: i = 300,
    repeat: a = 0,
    repeatType: o = `loop`,
    ease: s = `easeOut`,
    times: c,
  } = {},
  l = void 0
) {
  let u = { [t]: n };
  c && (u.offset = c);
  let d = Nr(s, i);
  Array.isArray(d) && (u.easing = d);
  let f = {
    delay: r,
    duration: i,
    easing: Array.isArray(d) ? `linear` : d,
    fill: `both`,
    iterations: a + 1,
    direction: o === `reverse` ? `alternate` : `normal`,
  };
  return l && (f.pseudoElement = l), e.animate(u, f);
}
function Fr(e) {
  return typeof e == `function` && `applyToOptions` in e;
}
function Ir({ type: e, ...t }) {
  return Fr(e) && Ar()
    ? e.applyToOptions(t)
    : ((t.duration ??= 300), (t.ease ??= `easeOut`), t);
}
var Lr = class extends Pn {
    constructor(e) {
      if (
        (super(),
        (this.finishedTime = null),
        (this.isStopped = !1),
        (this.manualStartTime = null),
        !e)
      )
        return;
      let {
        element: t,
        name: n,
        keyframes: r,
        pseudoElement: i,
        allowFlatten: a = !1,
        finalKeyframe: o,
        onComplete: s,
      } = e;
      (this.isPseudoElement = !!i),
        (this.allowFlatten = a),
        (this.options = e),
        e.type;
      let c = Ir(e);
      (this.animation = Pr(t, n, r, c, i)),
        c.autoplay === !1 && this.animation.pause(),
        (this.animation.onfinish = () => {
          if (((this.finishedTime = this.time), !i)) {
            let e = On(r, this.options, o, this.speed);
            this.updateMotionValue && this.updateMotionValue(e),
              Er(t, n, e),
              this.animation.cancel();
          }
          s?.(), this.notifyFinished();
        }),
        Mn(this, e, c);
    }
    play() {
      this.isStopped ||
        ((this.manualStartTime = null),
        this.animation.play(),
        this.state === `finished` && this.updateFinished());
    }
    pause() {
      this.animation.pause();
    }
    complete() {
      this.animation.finish?.();
    }
    cancel() {
      try {
        this.animation.cancel();
      } catch {}
    }
    stop() {
      if (this.isStopped) return;
      this.isStopped = !0;
      let { state: e } = this;
      e !== `idle` &&
        e !== `finished` &&
        (this.updateMotionValue
          ? this.updateMotionValue()
          : this.commitStyles(),
        this.isPseudoElement || this.cancel());
    }
    commitStyles() {
      let e = this.options?.element;
      !this.isPseudoElement &&
        e?.isConnected &&
        this.animation.commitStyles?.();
    }
    get duration() {
      let e = this.animation.effect?.getComputedTiming?.().duration || 0;
      return fe(Number(e));
    }
    get iterationDuration() {
      let { delay: e = 0 } = this.options || {};
      return this.duration + fe(e);
    }
    get time() {
      return fe(Number(this.animation.currentTime) || 0);
    }
    set time(e) {
      let t = this.finishedTime !== null;
      (this.manualStartTime = null),
        (this.finishedTime = null),
        (this.animation.currentTime = de(e)),
        t && this.animation.pause();
    }
    get speed() {
      return this.animation.playbackRate;
    }
    set speed(e) {
      e < 0 && (this.finishedTime = null), (this.animation.playbackRate = e);
    }
    get state() {
      return this.finishedTime === null ? this.animation.playState : `finished`;
    }
    get startTime() {
      return this.manualStartTime ?? Number(this.animation.startTime);
    }
    set startTime(e) {
      this.manualStartTime = this.animation.startTime = e;
    }
    attachTimeline({ timeline: e, onAttach: t, observe: n, ...r }) {
      return (
        this.allowFlatten &&
          this.animation.effect?.updateTiming({ easing: `linear` }),
        (this.animation.onfinish = null),
        e && kr()
          ? ((this.animation.timeline = e),
            Object.assign(this.animation, r),
            t?.(this.animation),
            ce)
          : n(this)
      );
    }
  },
  Rr = { anticipate: we, backInOut: Ce, circInOut: Te };
function zr(e) {
  return e in Rr;
}
function Br(e) {
  typeof e.ease == `string` && zr(e.ease) && (e.ease = Rr[e.ease]);
}
var Vr = 10,
  Hr = class extends Lr {
    constructor(e) {
      Br(e),
        An(e),
        super(e),
        e.startTime !== void 0 &&
          e.autoplay !== !1 &&
          (this.startTime = e.startTime),
        (this.options = e);
    }
    updateMotionValue(e) {
      let {
        motionValue: t,
        onUpdate: n,
        onComplete: r,
        element: i,
        ...a
      } = this.options;
      if (!t) return;
      if (e !== void 0) {
        t.set(e);
        return;
      }
      let o = new In({ ...a, autoplay: !1 }),
        s = Math.max(Vr, Pe.now() - this.startTime),
        c = w(0, Vr, s - Vr),
        l = o.sample(s).value,
        { name: u } = this.options;
      i && u && Er(i, u, l),
        t.setWithVelocity(o.sample(Math.max(0, s - c)).value, l, c),
        o.stop();
    }
  },
  Ur = (e, t) =>
    t !== `zIndex` &&
    !!(
      typeof e == `number` ||
      Array.isArray(e) ||
      (typeof e == `string` &&
        (Dt.test(e) || e === `0`) &&
        !e.startsWith(`url(`))
    );
function Wr(e) {
  let t = e[0];
  if (e.length === 1) return !0;
  for (let n = 0; n < e.length; n++) if (e[n] !== t) return !0;
}
function Gr(e, t, n, r) {
  let i = e[0];
  if (i === null) return !1;
  if (t === `display` || t === `visibility`) return !0;
  let a = e[e.length - 1],
    o = Ur(i, t),
    s = Ur(a, t);
  return !o || !s
    ? (o !== s && `${t}${i}${a}${o ? a : i}`, !1)
    : Wr(e) || ((n === `spring` || Fr(n)) && r);
}
function Kr(e) {
  (e.duration = 0), (e.type = `keyframes`);
}
var qr = new Set([
    `opacity`,
    `clipPath`,
    `filter`,
    `transform`,
    `backgroundColor`,
  ]),
  Jr = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;
function Yr(e) {
  for (let t = 0; t < e.length; t++)
    if (typeof e[t] == `string` && Jr.test(e[t])) return !0;
  return !1;
}
var Xr = new Set([
    `color`,
    `backgroundColor`,
    `outlineColor`,
    `fill`,
    `stroke`,
    `borderColor`,
    `borderTopColor`,
    `borderRightColor`,
    `borderBottomColor`,
    `borderLeftColor`,
  ]),
  Zr = se(() => Object.hasOwnProperty.call(Element.prototype, `animate`));
function Qr(e) {
  let {
    motionValue: t,
    name: n,
    repeatDelay: r,
    repeatType: i,
    damping: a,
    type: o,
    keyframes: s,
  } = e;
  if (!n || !(qr.has(n) || Xr.has(n))) return !1;
  let c = t?.owner?.current;
  if (!(c instanceof HTMLElement) && !(c instanceof SVGElement)) return !1;
  let { onUpdate: l, transformTemplate: u } = t.owner.getProps();
  return (
    Zr() &&
    (qr.has(n) || (Xr.has(n) && Yr(s))) &&
    (n !== `transform` || !u) &&
    !l &&
    !r &&
    i !== `mirror` &&
    a !== 0 &&
    o !== `inertia`
  );
}
var $r = 40,
  ei = class extends Pn {
    constructor(e) {
      super(),
        (this.stop = () => {
          this._animation && (this._animation.stop(), this.stopTimeline?.()),
            this.keyframeResolver?.cancel();
        }),
        (this.createdAt = Pe.now());
      let { keyframes: t, name: n, motionValue: r, element: i } = e,
        a = e;
      (a.autoplay ??= !0),
        (a.delay ??= 0),
        (a.type ??= `keyframes`),
        (a.repeat ??= 0),
        (a.repeatDelay ??= 0),
        (a.repeatType ??= `loop`);
      let o = i?.KeyframeResolver || wr;
      (this.keyframeResolver = new o(
        t,
        (e, t, n) => this.onKeyframesResolved(e, t, a, !n),
        n,
        r,
        i
      )),
        this.keyframeResolver?.scheduleResolve();
    }
    onKeyframesResolved(e, t, n, r) {
      this.keyframeResolver = void 0;
      let {
        name: i,
        type: a,
        velocity: o,
        delay: s,
        isHandoff: c,
        onUpdate: l,
      } = n;
      this.resolvedAt = Pe.now();
      let u = !0;
      Gr(e, i, a, o) ||
        ((u = !1),
        (re.instantAnimations || !s) && l?.(On(e, n, t)),
        (e[0] = e[e.length - 1]),
        Kr(n),
        (n.repeat = 0));
      let d = r
          ? this.resolvedAt && this.resolvedAt - this.createdAt > $r
            ? this.resolvedAt
            : this.createdAt
          : void 0,
        { onComplete: f } = n;
      (n.startTime ??= d),
        (n.finalKeyframe = t),
        (n.keyframes = e),
        (n.onComplete = () => {
          f?.(), this.notifyFinished();
        });
      let p = u && !c && Qr(n),
        m;
      if (p) {
        n.element = n.motionValue?.owner?.current;
        try {
          m = new Hr(n);
        } catch {
          m = new In(n);
        }
      } else m = new In(n);
      (this.pendingTimeline &&=
        ((this.stopTimeline = m.attachTimeline(this.pendingTimeline)), void 0)),
        (this._animation = m);
    }
    get finished() {
      return this._animation ? this._animation.finished : super.finished;
    }
    then(e, t) {
      return this.finished.finally(e).then(() => {});
    }
    get animation() {
      return (
        this._animation || (this.keyframeResolver?.resume(), Sr()),
        this._animation
      );
    }
    get duration() {
      return this.animation.duration;
    }
    get iterationDuration() {
      return this.animation.iterationDuration;
    }
    get time() {
      return this.animation.time;
    }
    set time(e) {
      this.animation.time = e;
    }
    get speed() {
      return this.animation.speed;
    }
    get state() {
      return this.animation.state;
    }
    set speed(e) {
      this.animation.speed = e;
    }
    get startTime() {
      return this.animation.startTime;
    }
    attachTimeline(e) {
      return (
        this._animation
          ? (this.stopTimeline = this.animation.attachTimeline(e))
          : (this.pendingTimeline = e),
        () => this.stop()
      );
    }
    play() {
      this.animation.play();
    }
    pause() {
      this.animation.pause();
    }
    complete() {
      this.animation.complete();
    }
    cancel() {
      this._animation && this.animation.cancel(),
        this.keyframeResolver?.cancel();
    }
  };
function ti(e, t, n, r = 0, i = 1) {
  let a = Array.from(e)
      .sort((e, t) => e.sortNodePosition(t))
      .indexOf(t),
    o = e.size,
    s = (o - 1) * r;
  return typeof n == `function` ? n(a, o) : i === 1 ? a * r : s - a * r;
}
var ni = 30,
  ri = (e) => !isNaN(parseFloat(e)),
  ii = { current: void 0 },
  ai = class {
    constructor(e, t = {}) {
      (this.canTrackVelocity = null),
        (this.events = {}),
        (this.updateAndNotify = (e) => {
          let t = Pe.now();
          if (
            (this.updatedAt !== t && this.setPrevFrameValue(),
            (this.prev = this.current),
            this.setCurrent(e),
            this.current !== this.prev &&
              (this.notifyChange(), this.dependents))
          )
            for (let e of this.dependents) e.dirty();
        }),
        (this.hasAnimated = !1),
        this.setCurrent(e),
        (this.owner = t.owner);
    }
    setCurrent(e) {
      (this.current = e),
        (this.updatedAt = Pe.now()),
        this.canTrackVelocity === null &&
          e !== void 0 &&
          (this.canTrackVelocity = ri(this.current));
    }
    setPrevFrameValue(e = this.current) {
      (this.prevFrameValue = e), (this.prevUpdatedAt = this.updatedAt);
    }
    onChange(e) {
      return this.on(`change`, e);
    }
    on(e, t) {
      var n;
      return e === `change`
        ? this.onChangeSubscribe(t)
        : ((n = this.events)[e] || (n[e] = new ue())).add(t);
    }
    onChangeSubscribe(e) {
      let { events: t } = this;
      return (
        !t.change && !this.changeSubscriber
          ? (this.changeSubscriber = e)
          : (t.change ||
              ((t.change = new ue()),
              t.change.add(this.changeSubscriber),
              (this.changeSubscriber = void 0)),
            t.change.add(e)),
        () => {
          this.changeSubscriber === e
            ? (this.changeSubscriber = void 0)
            : t.change?.remove(e),
            this.stopIfUnobserved();
        }
      );
    }
    stopIfUnobserved() {
      N.read(() => {
        !this.changeSubscriber && !this.events.change?.getSize() && this.stop();
      });
    }
    clearListeners() {
      this.changeSubscriber = void 0;
      for (let e in this.events) this.events[e].clear();
    }
    attach(e, t) {
      (this.passiveEffect = e), (this.stopPassiveEffect = t);
    }
    set(e) {
      this.passiveEffect
        ? this.passiveEffect(e, this.updateAndNotify)
        : this.updateAndNotify(e);
    }
    setWithVelocity(e, t, n) {
      this.set(t),
        (this.prev = void 0),
        (this.prevFrameValue = e),
        (this.prevUpdatedAt = this.updatedAt - n);
    }
    jump(e, t = !0) {
      this.updateAndNotify(e),
        (this.prev = e),
        (this.prevUpdatedAt = this.prevFrameValue = void 0),
        t && this.stop(),
        this.stopPassiveEffect && this.stopPassiveEffect();
    }
    dirty() {
      this.notifyChange();
    }
    notifyChange() {
      let { current: e, changeSubscriber: t } = this;
      t ? t(e) : this.events.change?.notify(e);
    }
    addDependent(e) {
      (this.dependents ||= new Set()), this.dependents.add(e);
    }
    removeDependent(e) {
      this.dependents && this.dependents.delete(e);
    }
    get() {
      return ii.current && ii.current.push(this), this.current;
    }
    getPrevious() {
      return this.prev;
    }
    getVelocity() {
      let e = Pe.now();
      if (
        !this.canTrackVelocity ||
        this.prevFrameValue === void 0 ||
        e - this.updatedAt > ni
      )
        return 0;
      let t = Math.min(this.updatedAt - this.prevUpdatedAt, ni);
      return pe(parseFloat(this.current) - parseFloat(this.prevFrameValue), t);
    }
    start(e) {
      return (
        this.stop(),
        new Promise((t) => {
          this.hasAnimated = !0;
          let n = !1,
            r;
          (r = e(() => {
            (n = !0),
              this.events.animationComplete?.notify(),
              this.animation === r && this.clearAnimation(),
              t();
          })),
            n || (this.animation = r),
            this.events.animationStart?.notify();
        })
      );
    }
    stop() {
      this.animation &&
        (this.animation.stop(),
        this.events.animationCancel && this.events.animationCancel.notify()),
        this.clearAnimation();
    }
    isAnimating() {
      return !!this.animation;
    }
    clearAnimation() {
      this.animation = void 0;
    }
    destroy() {
      this.dependents?.clear(),
        this.events.destroy?.notify(),
        this.clearListeners(),
        this.stop(),
        this.stopPassiveEffect && this.stopPassiveEffect();
    }
  };
function oi(e, t) {
  return new ai(e, t);
}
function si(e, t) {
  if (e?.inherit && t) {
    let { inherit: n, ...r } = e;
    return { ...t, ...r };
  }
  return e;
}
function ci(e, t) {
  let n = e?.[t] ?? e?.default ?? e;
  return n === e ? n : si(n, e);
}
var li = { type: `spring`, stiffness: 500, damping: 25, restSpeed: 10 },
  ui = (e) => ({
    type: `spring`,
    stiffness: 550,
    damping: e === 0 ? 2 * Math.sqrt(550) : 30,
    restSpeed: 10,
  }),
  di = { type: `keyframes`, duration: 0.8 },
  fi = { type: `keyframes`, ease: [0.25, 0.1, 0.35, 1], duration: 0.3 },
  pi = (e, { keyframes: t }) =>
    t.length > 2
      ? di
      : cr.has(e)
      ? e.startsWith(`scale`)
        ? ui(t[1])
        : li
      : fi,
  mi = new Set([
    `when`,
    `delay`,
    `delayChildren`,
    `staggerChildren`,
    `staggerDirection`,
    `repeat`,
    `repeatType`,
    `repeatDelay`,
    `from`,
    `elapsed`,
  ]);
function hi(e) {
  for (let t in e) if (!mi.has(t)) return !0;
  return !1;
}
var gi =
    (e, t, n, r = {}, i, a) =>
    (o) => {
      let s = ci(r, e) || {},
        c = s.delay || r.delay || 0,
        { elapsed: l = 0 } = r;
      l -= de(c);
      let u = {
        keyframes: Array.isArray(n) ? n : [null, n],
        ease: `easeOut`,
        velocity: t.getVelocity(),
        ...s,
        delay: -l,
        onUpdate: (e) => {
          t.set(e), s.onUpdate && s.onUpdate(e);
        },
        onComplete: () => {
          o(), s.onComplete && s.onComplete();
        },
        name: e,
        motionValue: t,
        element: a ? void 0 : i,
      };
      hi(s) || Object.assign(u, pi(e, u)),
        (u.duration &&= de(u.duration)),
        (u.repeatDelay &&= de(u.repeatDelay)),
        u.from !== void 0 && (u.keyframes[0] = u.from);
      let d = !1;
      if (
        ((u.type === !1 || (u.duration === 0 && !u.repeatDelay)) &&
          (Kr(u), u.delay === 0 && (d = !0)),
        (re.instantAnimations ||
          re.skipAnimations ||
          i?.shouldSkipAnimations ||
          s.skipAnimations) &&
          ((d = !0), Kr(u), (u.delay = 0)),
        (u.allowFlatten = !s.type && !s.ease),
        d && !a && t.get() !== void 0)
      ) {
        let e = On(u.keyframes, s);
        if (e !== void 0) {
          N.update(() => {
            u.onUpdate(e), u.onComplete();
          });
          return;
        }
      }
      return s.isSync ? new In(u) : new ei(u);
    },
  _i = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function vi(e) {
  let t = _i.exec(e);
  if (!t) return [,];
  let [, n, r, i] = t;
  return [`--${n ?? r}`, i];
}
function yi(e, t, n = 1) {
  `${e}`;
  let [r, i] = vi(e);
  if (!r) return;
  let a = window.getComputedStyle(t).getPropertyValue(r);
  if (a) {
    let e = a.trim();
    return ie(e) ? parseFloat(e) : e;
  }
  return ze(i) ? yi(i, t, n + 1) : i;
}
function bi(e) {
  let t = [{}, {}];
  return (
    e?.values.forEach((e, n) => {
      (t[0][n] = e.get()), (t[1][n] = e.getVelocity());
    }),
    t
  );
}
function xi(e, t, n, r) {
  let i = (t) =>
    typeof t == `function` ? t(n === void 0 ? e.custom : n, ...bi(r)) : t;
  return (
    (t = i(t)), typeof t == `string` && (t = e.variants && e.variants[t]), i(t)
  );
}
function Si(e, t, n) {
  return xi(e.getProps(), t, n, e);
}
var Ci = (e, t) => (t === `exit` ? e.presenceContext?.custom : void 0),
  wi = new Set([`width`, `height`, `top`, `left`, `right`, `bottom`, ...sr]),
  Ti = (e) => Array.isArray(e);
function Ei(e, t, n) {
  e.hasValue(t) ? e.getValue(t).set(n) : e.addValue(t, oi(n));
}
function Di(e) {
  return Ti(e) ? e[e.length - 1] || 0 : e;
}
function Oi(e, t) {
  let { transitionEnd: n = {}, transition: r = {}, ...i } = Si(e, t) || {};
  i = { ...i, ...n };
  for (let t in i) Ei(e, t, Di(i[t]));
}
var ki = (e) => !!(e && e.getVelocity);
function Ai(e) {
  return !!(ki(e) && e.add);
}
function ji(e, t) {
  let n = e.getValue(`willChange`);
  if (Ai(n)) return n.add(t);
  if (!n && re.WillChange) {
    let n = new re.WillChange(`auto`);
    e.addValue(`willChange`, n), n.add(t);
  }
}
function Mi(e) {
  return e.replace(/([A-Z])/g, (e) => `-${e.toLowerCase()}`);
}
var Ni = `data-` + Mi(`framerAppearId`);
function Pi(e) {
  return e.props[Ni];
}
var Fi = typeof window < `u`;
function Ii({ protectedKeys: e, needsAnimating: t }, n) {
  let r = n in e && !t[n];
  return (t[n] = !1), r;
}
function Li(e, t, { delay: n = 0, transitionOverride: r, type: i } = {}) {
  let { transition: a, transitionEnd: o, ...s } = t,
    c = e.getDefaultTransition();
  a = a ? si(a, c) : c;
  let l = a?.reduceMotion,
    u = a?.skipAnimations;
  r && (a = r);
  let d = [],
    f = i && e.animationState?.getState()[i],
    p = a?.path;
  p && p.animateVisualElement(e, s, a, n, d);
  for (let t in s) {
    let r = e.getValue(t, e.latestValues[t] ?? null),
      i = s[t];
    if (i === void 0 || (f && Ii(f, t))) continue;
    let o = { delay: n, ...ci(a || {}, t) };
    u && (o.skipAnimations = !0);
    let c = r.get();
    if (
      c !== void 0 &&
      !r.isAnimating() &&
      !Array.isArray(i) &&
      i === c &&
      !o.velocity
    ) {
      N.update(() => r.set(i));
      continue;
    }
    let p = !1;
    if (Fi && window.MotionHandoffAnimation) {
      let n = Pi(e);
      if (n) {
        let e = window.MotionHandoffAnimation(n, t, N);
        e !== null && ((o.startTime = e), (p = !0));
      }
    }
    ji(e, t);
    let m = l ?? e.shouldReduceMotion;
    r.start(gi(t, r, i, m && wi.has(t) ? { type: !1 } : o, e, p));
    let h = r.animation;
    h && d.push(h);
  }
  if (o) {
    let t = () =>
      N.update(() => {
        o && Oi(e, o);
      });
    d.length ? Promise.all(d).then(t) : t();
  }
  return d;
}
function Ri(e, t, n = {}) {
  let r = Si(e, t, Ci(e, n.type)),
    i =
      n.transitionOverride ||
      (r?.transition ?? (e.getDefaultTransition() || {})),
    a = () => Promise.all(r ? Li(e, r, n) : []),
    o = (r = 0) => {
      let { variantChildren: a } = e,
        { delayChildren: o = 0, staggerChildren: s, staggerDirection: c } = i,
        l = [];
      return (
        a?.forEach((e) => {
          e.notify(`AnimationStart`, t),
            l.push(
              Ri(e, t, {
                ...n,
                delay: r + (typeof o == `function` ? 0 : o) + ti(a, e, o, s, c),
              }).then(() => e.notify(`AnimationComplete`, t))
            );
        }),
        Promise.all(l)
      );
    },
    { when: s } = i;
  return s
    ? s === `beforeChildren`
      ? a().then(() => o())
      : o().then(a)
    : Promise.all([a(), o(n.delay)]);
}
function zi(e, t, n = {}) {
  return (
    e.notify(`AnimationStart`, t),
    (Array.isArray(t)
      ? Promise.all(t.map((t) => Ri(e, t, n)))
      : typeof t == `string`
      ? Ri(e, t, n)
      : Promise.all(Li(e, Si(e, t, n.custom), n))
    ).then(() => {
      e.notify(`AnimationComplete`, t);
    })
  );
}
var Bi = { test: (e) => e === `auto`, parse: (e) => e },
  Vi = (e) => (t) => t.test(e),
  Hi = [He, j, rt, nt, at, it, Bi],
  Ui = (e) => Hi.find(Vi(e));
function Wi(e) {
  return typeof e == `number`
    ? e === 0
    : e === null || e === `none` || e === `0` || oe(e);
}
var Gi = new Set([`auto`, `none`, `0`]);
function Ki(e, t, n) {
  let r = 0,
    i;
  for (; r < e.length && !i; ) {
    let t = e[r];
    typeof t == `string` && !Gi.has(t) && yt(t) && (i = e[r]), r++;
  }
  if (i && n) for (let r of t) e[r] !== i && (e[r] = qn(n, i));
}
var qi = class extends wr {
    constructor(e, t, n, r, i) {
      super(e, t, n, r, i, !0);
    }
    readKeyframes() {
      let { unresolvedKeyframes: e, element: t, name: n } = this;
      if (!t || !t.current) return;
      super.readKeyframes();
      for (let n = 0; n < e.length; n++) {
        let r = e[n];
        if (typeof r == `string` && ((r = r.trim()), ze(r))) {
          let i = yi(r, t.current);
          i !== void 0 && (e[n] = i),
            n === e.length - 1 && (this.finalKeyframe = r);
        }
      }
      if ((this.resolveNoneKeyframes(), !wi.has(n) || e.length !== 2)) return;
      let [r, i] = e;
      if (typeof r == `number` && typeof i == `number`) return;
      let a = Ui(r),
        o = Ui(i);
      if (Ve(r) !== Ve(i) && hr[n]) this.needsMeasurement = !0;
      else if (a !== o) {
        if (lr(a) && lr(o))
          for (let t = 0; t < e.length; t++) {
            let n = e[t];
            typeof n == `string` && (e[t] = parseFloat(n));
          }
        else hr[n] && (this.needsMeasurement = !0);
      }
    }
    resolveNoneKeyframes() {
      let { unresolvedKeyframes: e, name: t } = this,
        n = [];
      for (let t = 0; t < e.length; t++)
        (e[t] === null || Wi(e[t])) && n.push(t);
      n.length && Ki(e, n, t);
    }
    measure() {
      let { element: e, name: t } = this;
      return hr[t](window.getComputedStyle(e.current), () =>
        e.measureViewportBox()
      );
    }
    measureInitialState() {
      let { element: e, unresolvedKeyframes: t, name: n } = this;
      if (!e || !e.current) return;
      n === `height` && (this.suspendedScrollY = window.pageYOffset),
        (this.measuredOrigin = this.measure()),
        (t[0] = this.measuredOrigin);
      let r = t[t.length - 1];
      r !== void 0 && this.motionValue?.jump(r, !1);
    }
    measureEndState() {
      let { element: e, unresolvedKeyframes: t } = this;
      if (!e || !e.current) return;
      this.motionValue?.jump(this.measuredOrigin, !1);
      let n = t.length - 1,
        r = t[n];
      (t[n] = this.measure()),
        r !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = r),
        this.removedTransforms?.length &&
          this.removedTransforms.forEach(([t, n]) => {
            e.getValue(t).set(n);
          }),
        this.resolveNoneKeyframes();
    }
  },
  Ji = [
    `borderTopLeftRadius`,
    `borderTopRightRadius`,
    `borderBottomRightRadius`,
    `borderBottomLeftRadius`,
  ];
function Yi(e) {
  return ae(e) && `offsetHeight` in e && !(`ownerSVGElement` in e);
}
function Xi(e) {
  return ae(e) && `ownerSVGElement` in e;
}
var Zi = (e, t) => (t && typeof e == `number` ? t.transform(e) : e);
function Qi(e, t, n) {
  if (e == null) return [];
  if (e instanceof EventTarget) return [e];
  if (typeof e == `string`) {
    let r = document;
    t && (r = t.current);
    let i = n?.[e] ?? r.querySelectorAll(e);
    return i ? Array.from(i) : [];
  }
  return Array.from(e).filter((e) => e != null);
}
var $i = {
    x: `translateX`,
    y: `translateY`,
    z: `translateZ`,
    transformPerspective: `perspective`,
  },
  ea = sr.length;
function ta(e, t, n) {
  let r = ``,
    i = !0;
  for (let a = 0; a < ea; a++) {
    let o = sr[a],
      s = e[o];
    if (s === void 0) continue;
    let c = !0;
    if (typeof s == `number`) c = s === +!!o.startsWith(`scale`);
    else {
      let e = parseFloat(s);
      c = o.startsWith(`scale`) ? e === 1 : e === 0;
    }
    if (!c || n) {
      let e = Zi(s, Un[o]);
      if (!c) {
        i = !1;
        let t = $i[o] || o;
        r += `${t}(${e}) `;
      }
      n && (t[o] = e);
    }
  }
  let a = e.pathRotation;
  return (
    a && ((i = !1), (r += `rotate(${Zi(a, Un.pathRotation)}) `)),
    (r = r.trim()),
    n ? (r = n(t, i ? `` : r)) : i && (r = `none`),
    r
  );
}
function na(e, t, n) {
  let { style: r, vars: i, transformOrigin: a } = e,
    o = !1,
    s = !1;
  for (let e in t) {
    let n = t[e];
    if (cr.has(e)) o = !0;
    else if (Le(e)) i[e] = n;
    else {
      let t = Zi(n, Un[e]);
      e.startsWith(`origin`) ? ((s = !0), (a[e] = t)) : (r[e] = t);
    }
  }
  if (
    (t.transform ||
      (o || n
        ? (r.transform = ta(t, e.transform, n))
        : (r.transform &&= `none`)),
    s)
  ) {
    let { originX: e = `50%`, originY: t = `50%`, originZ: n = 0 } = a;
    r.transformOrigin = `${e} ${t} ${n}`;
  }
}
var ra = { offset: `stroke-dashoffset`, array: `stroke-dasharray` },
  ia = { offset: `strokeDashoffset`, array: `strokeDasharray` };
function aa(e, t, n = 1, r = 0, i = !0) {
  e.pathLength = 1;
  let a = i ? ra : ia;
  (e[a.offset] = `${-r}`), (e[a.array] = `${t} ${n}`);
}
var oa = [
  `transform`,
  `opacity`,
  `offsetDistance`,
  `offsetPath`,
  `offsetRotate`,
  `offsetAnchor`,
];
function sa(
  e,
  {
    attrX: t,
    attrY: n,
    attrScale: r,
    pathLength: i,
    pathSpacing: a = 1,
    pathOffset: o = 0,
    ...s
  },
  c,
  l,
  u
) {
  if ((na(e, s, l), c)) {
    e.style.viewBox && (e.attrs.viewBox = e.style.viewBox);
    return;
  }
  (e.attrs = e.style), (e.style = {});
  let { attrs: d, style: f } = e;
  for (let e of oa) d[e] !== void 0 && ((f[e] = d[e]), delete d[e]);
  (f.transform || d.transformOrigin) &&
    ((f.transformOrigin = d.transformOrigin ?? `50% 50%`),
    delete d.transformOrigin),
    f.transform &&
      ((f.transformBox = u?.transformBox ?? `fill-box`), delete d.transformBox),
    t !== void 0 && (d.x = t),
    n !== void 0 && (d.y = n),
    r !== void 0 && (d.scale = r),
    i !== void 0 && aa(d, i, a, o, !1);
}
function ca({ top: e, left: t, right: n, bottom: r }) {
  return { x: { min: t, max: n }, y: { min: e, max: r } };
}
function F({ x: e, y: t }) {
  return { top: t.min, right: e.max, bottom: t.max, left: e.min };
}
function I(e, t) {
  if (!t) return e;
  let n = t({ x: e.left, y: e.top }),
    r = t({ x: e.right, y: e.bottom });
  return { top: n.y, left: n.x, bottom: r.y, right: r.x };
}
function la(e) {
  return e === void 0 || e === 1;
}
function ua({ scale: e, scaleX: t, scaleY: n }) {
  return !la(e) || !la(t) || !la(n);
}
function da(e) {
  return (
    ua(e) ||
    fa(e) ||
    e.z ||
    e.rotate ||
    e.rotateX ||
    e.rotateY ||
    e.skewX ||
    e.skewY
  );
}
function fa(e) {
  return pa(e.x) || pa(e.y);
}
function pa(e) {
  return e && e !== `0%`;
}
function ma(e, t, n) {
  return n + t * (e - n);
}
function ha(e, t, n, r, i) {
  return i !== void 0 && (e = ma(e, i, r)), ma(e, n, r) + t;
}
function ga(e, t = 0, n = 1, r, i) {
  (e.min = ha(e.min, t, n, r, i)), (e.max = ha(e.max, t, n, r, i));
}
function _a(e, { x: t, y: n }) {
  ga(e.x, t.translate, t.scale, t.originPoint),
    ga(e.y, n.translate, n.scale, n.originPoint);
}
var va = 0.999999999999,
  ya = 1.0000000000001;
function ba(e, t, n, r = !1) {
  let i = n.length;
  if (!i) return;
  t.x = t.y = 1;
  let a, o;
  for (let s = 0; s < i; s++) {
    (a = n[s]), (o = a.projectionDelta);
    let { visualElement: i } = a.options;
    (i && i.props.style && i.props.style.display === `contents`) ||
      (r &&
        a.options.layoutScroll &&
        a.scroll &&
        a !== a.root &&
        (xa(e.x, -a.scroll.offset.x), xa(e.y, -a.scroll.offset.y)),
      o && ((t.x *= o.x.scale), (t.y *= o.y.scale), _a(e, o)),
      r && da(a.latestValues) && wa(e, a.latestValues, a.layout?.layoutBox));
  }
  t.x < ya && t.x > va && (t.x = 1), t.y < ya && t.y > va && (t.y = 1);
}
function xa(e, t) {
  (e.min += t), (e.max += t);
}
function Sa(e, t, n, r, i = 0.5) {
  ga(e, t, n, M(e.min, e.max, i), r);
}
function Ca(e, t) {
  return typeof e == `string` ? (parseFloat(e) / 100) * (t.max - t.min) : e;
}
function wa(e, t, n) {
  let r = n ?? e;
  Sa(e.x, Ca(t.x, r.x), t.scaleX, t.scale, t.originX),
    Sa(e.y, Ca(t.y, r.y), t.scaleY, t.scale, t.originY);
}
function Ta(e, t) {
  return ca(I(e.getBoundingClientRect(), t));
}
function Ea(e, t, n) {
  let r = Ta(e, n),
    { scroll: i } = t;
  return i && (xa(r.x, i.offset.x), xa(r.y, i.offset.y)), r;
}
var { schedule: Da, cancel: Oa } = Xt(queueMicrotask, !1),
  L = { x: !1, y: !1 };
function ka() {
  return L.x || L.y;
}
function Aa(e) {
  return e === `x` || e === `y`
    ? L[e]
      ? null
      : ((L[e] = !0),
        () => {
          L[e] = !1;
        })
    : L.x || L.y
    ? null
    : ((L.x = L.y = !0),
      () => {
        L.x = L.y = !1;
      });
}
function ja(e, t) {
  let n = Qi(e),
    r = new AbortController();
  return [n, { passive: !0, ...t, signal: r.signal }, () => r.abort()];
}
function Ma(e) {
  return !(e.pointerType === `touch` || ka());
}
function Na(e, t, n = {}) {
  let [r, i, a] = ja(e, n);
  return (
    r.forEach((e) => {
      let n = !1,
        r = !1,
        a,
        o = () => {
          e.removeEventListener(`pointerleave`, u);
        },
        s = (e) => {
          (a &&= (a(e), void 0)), o();
        },
        c = (e) => {
          (n = !1),
            window.removeEventListener(`pointerup`, c),
            window.removeEventListener(`pointercancel`, c),
            r && ((r = !1), s(e));
        },
        l = () => {
          (n = !0),
            window.addEventListener(`pointerup`, c, i),
            window.addEventListener(`pointercancel`, c, i);
        },
        u = (e) => {
          e.pointerType !== `touch` && (n ? (r = !0) : s(e));
        };
      e.addEventListener(
        `pointerenter`,
        (n) => {
          if (!Ma(n)) return;
          r = !1;
          let o = t(e, n);
          typeof o == `function` &&
            ((a = o), e.addEventListener(`pointerleave`, u, i));
        },
        i
      ),
        e.addEventListener(`pointerdown`, l, i);
    }),
    a
  );
}
var Pa = (e, t) => (t ? e === t || Pa(e, t.parentElement) : !1),
  Fa = (e) =>
    e.pointerType === `mouse`
      ? typeof e.button != `number` || e.button <= 0
      : e.isPrimary !== !1,
  Ia = new Set([`BUTTON`, `INPUT`, `SELECT`, `TEXTAREA`, `A`]);
function La(e) {
  return Ia.has(e.tagName) || e.isContentEditable === !0;
}
var Ra = new Set([`INPUT`, `SELECT`, `TEXTAREA`]);
function za(e) {
  return Ra.has(e.tagName) || e.isContentEditable === !0;
}
var Ba = new WeakSet();
function Va(e) {
  return (t) => {
    t.key === `Enter` && e(t);
  };
}
function Ha(e, t) {
  e.dispatchEvent(
    new PointerEvent(`pointer` + t, { isPrimary: !0, bubbles: !0 })
  );
}
var Ua = (e, t) => {
  let n = e.currentTarget;
  if (!n) return;
  let r = Va(() => {
    if (Ba.has(n)) return;
    Ha(n, `down`);
    let e = Va(() => {
      Ha(n, `up`);
    });
    n.addEventListener(`keyup`, e, t),
      n.addEventListener(`blur`, () => Ha(n, `cancel`), t);
  });
  n.addEventListener(`keydown`, r, t),
    n.addEventListener(`blur`, () => n.removeEventListener(`keydown`, r), t);
};
function Wa(e) {
  return Fa(e) && !ka();
}
var Ga = new WeakSet();
function Ka(e, t, n = {}) {
  let [r, i, a] = ja(e, n),
    o = (e) => {
      let r = e.currentTarget;
      if (!Wa(e) || Ga.has(e)) return;
      Ba.add(r), n.stopPropagation && Ga.add(e);
      let a = t(r, e),
        o = { ...i, capture: !0 },
        s = (e, t) => {
          window.removeEventListener(`pointerup`, c, o),
            window.removeEventListener(`pointercancel`, l, o),
            Ba.has(r) && Ba.delete(r),
            Wa(e) && typeof a == `function` && a(e, { success: t });
        },
        c = (e) => {
          s(
            e,
            r === window ||
              r === document ||
              n.useGlobalTarget ||
              Pa(r, e.target)
          );
        },
        l = (e) => {
          s(e, !1);
        };
      window.addEventListener(`pointerup`, c, o),
        window.addEventListener(`pointercancel`, l, o);
    };
  return (
    r.forEach((e) => {
      (n.useGlobalTarget ? window : e).addEventListener(`pointerdown`, o, i),
        Yi(e) &&
          (e.addEventListener(`focus`, (e) => Ua(e, i)),
          !La(e) && !e.hasAttribute(`tabindex`) && (e.tabIndex = 0));
    }),
    a
  );
}
var qa = new WeakMap(),
  Ja,
  Ya = (e, t, n) => (r, i) =>
    i && i[0]
      ? i[0][e + `Size`]
      : Xi(r) && `getBBox` in r
      ? r.getBBox()[t]
      : r[n],
  Xa = Ya(`inline`, `width`, `offsetWidth`),
  Za = Ya(`block`, `height`, `offsetHeight`);
function Qa({ target: e, borderBoxSize: t }) {
  qa.get(e)?.forEach((n) => {
    n(e, {
      get width() {
        return Xa(e, t);
      },
      get height() {
        return Za(e, t);
      },
    });
  });
}
function $a(e) {
  e.forEach(Qa);
}
function eo() {
  typeof ResizeObserver < `u` && (Ja = new ResizeObserver($a));
}
function to(e, t) {
  Ja || eo();
  let n = Qi(e);
  return (
    n.forEach((e) => {
      let n = qa.get(e);
      n || ((n = new Set()), qa.set(e, n)), n.add(t), Ja?.observe(e);
    }),
    () => {
      n.forEach((e) => {
        let n = qa.get(e);
        n?.delete(t), n?.size || Ja?.unobserve(e);
      });
    }
  );
}
var no = new Set(),
  ro;
function io() {
  (ro = () => {
    let e = {
      get width() {
        return window.innerWidth;
      },
      get height() {
        return window.innerHeight;
      },
    };
    no.forEach((t) => t(e));
  }),
    window.addEventListener(`resize`, ro);
}
function ao(e) {
  return (
    no.add(e),
    ro || io(),
    () => {
      no.delete(e),
        !no.size &&
          typeof ro == `function` &&
          (window.removeEventListener(`resize`, ro), (ro = void 0));
    }
  );
}
function oo(e, t) {
  return typeof e == `function` ? ao(e) : to(e, t);
}
var so = { value: null, addProjectionMetrics: null };
function co(e) {
  return Xi(e) && e.tagName === `svg`;
}
var lo = (e) => (typeof e == `number` ? e : parseFloat(e)),
  uo = () => ({ translate: 0, scale: 1, origin: 0, originPoint: 0 }),
  fo = () => ({ x: uo(), y: uo() }),
  po = () => ({ min: 0, max: 0 }),
  mo = () => ({ x: po(), y: po() }),
  ho = new WeakMap();
function go(e) {
  return typeof e == `object` && !!e && typeof e.start == `function`;
}
function _o(e) {
  return typeof e == `string` || Array.isArray(e);
}
var vo = [
    `animate`,
    `whileInView`,
    `whileFocus`,
    `whileHover`,
    `whileTap`,
    `whileDrag`,
    `exit`,
  ],
  yo = [`initial`, ...vo];
function bo(e) {
  if (go(e.animate)) return !0;
  for (let t = 0; t < yo.length; t++) if (_o(e[yo[t]])) return !0;
  return !1;
}
function xo(e) {
  return !!(bo(e) || e.variants);
}
function So(e, t, n) {
  for (let r in t) {
    let i = t[r],
      a = n[r];
    if (ki(i)) e.addValue(r, i);
    else if (ki(a)) e.addValue(r, oi(i, { owner: e }));
    else if (a !== i) {
      if (e.hasValue(r)) {
        let t = e.getValue(r);
        t.liveStyle === !0 ? t.jump(i) : t.hasAnimated || t.set(i);
      } else {
        let t = e.getStaticValue(r);
        e.addValue(r, oi(t === void 0 ? i : t, { owner: e }));
      }
    }
  }
  for (let r in n) t[r] === void 0 && e.removeValue(r);
  return t;
}
var Co = { current: null },
  wo = { current: !1 },
  To = typeof window < `u`;
function Eo() {
  if (((wo.current = !0), To)) {
    if (window.matchMedia) {
      let e = window.matchMedia(`(prefers-reduced-motion)`),
        t = () => (Co.current = e.matches);
      e.addEventListener(`change`, t), t();
    } else Co.current = !1;
  }
}
var Do = [
    `AnimationStart`,
    `AnimationComplete`,
    `Update`,
    `BeforeLayoutMeasure`,
    `LayoutMeasure`,
    `LayoutAnimationStart`,
    `LayoutAnimationComplete`,
  ],
  Oo = {};
function ko(e) {
  Oo = e;
}
function Ao() {
  return Oo;
}
var jo = class {
    scrapeMotionValuesFromProps(e, t, n) {
      return {};
    }
    constructor(
      {
        parent: e,
        props: t,
        presenceContext: n,
        reducedMotionConfig: r,
        skipAnimations: i,
        blockInitialAnimation: a,
        visualState: o,
      },
      s = {}
    ) {
      (this.current = null),
        (this.children = new Set()),
        (this.isVariantNode = !1),
        (this.isControllingVariants = !1),
        (this.shouldReduceMotion = null),
        (this.shouldSkipAnimations = !1),
        (this.values = new Map()),
        (this.KeyframeResolver = wr),
        (this.features = {}),
        (this.valueSubscriptions = new Map()),
        (this.prevMotionValues = {}),
        (this.hasBeenMounted = !1),
        (this.events = {}),
        (this.propEventSubscriptions = {}),
        (this.notifyUpdate = () => this.notify(`Update`, this.latestValues)),
        (this.render = () => {
          this.current &&
            (this.triggerBuild(),
            this.renderInstance(
              this.current,
              this.renderState,
              this.props.style,
              this.projection
            ));
        }),
        (this.renderScheduledAt = 0),
        (this.scheduleRender = () => {
          let e = Pe.now();
          this.renderScheduledAt < e &&
            ((this.renderScheduledAt = e), N.render(this.render, !1, !0));
        });
      let { latestValues: c, renderState: l } = o;
      (this.latestValues = c),
        (this.baseTarget = { ...c }),
        (this.initialValues = t.initial ? { ...c } : {}),
        (this.renderState = l),
        (this.parent = e),
        (this.props = t),
        (this.presenceContext = n),
        (this.depth = e ? e.depth + 1 : 0),
        (this.reducedMotionConfig = r),
        (this.skipAnimationsConfig = i),
        (this.options = s),
        (this.blockInitialAnimation = !!a),
        (this.isControllingVariants = bo(t)),
        (this.isVariantNode = xo(t)),
        this.isVariantNode && (this.variantChildren = new Set()),
        (this.manuallyAnimateOnMount = !!(e && e.current));
      let { willChange: u, ...d } = this.scrapeMotionValuesFromProps(
        t,
        {},
        this
      );
      for (let e in d) {
        let t = d[e];
        c[e] !== void 0 && ki(t) && t.set(c[e]);
      }
    }
    mount(e) {
      if (this.hasBeenMounted)
        for (let e in this.initialValues)
          this.values.get(e)?.jump(this.initialValues[e]),
            (this.latestValues[e] = this.initialValues[e]);
      if (
        ((this.current = e),
        ho.set(e, this),
        this.projection &&
          !this.projection.instance &&
          this.projection.mount(e),
        this.isVariantNode && !this.isControllingVariants)
      ) {
        let e = this;
        do e = e.props.inherit !== !1 && e.parent;
        while (e && !e.isVariantNode);
        if (e) {
          let { variantChildren: t } = e;
          t.add(this), (this.removeFromVariantTree = () => t.delete(this));
        }
      }
      this.values.forEach((e, t) => this.bindToMotionValue(t, e)),
        this.reducedMotionConfig === `never`
          ? (this.shouldReduceMotion = !1)
          : this.reducedMotionConfig === `always`
          ? (this.shouldReduceMotion = !0)
          : (wo.current || Eo(), (this.shouldReduceMotion = Co.current)),
        (this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1),
        this.parent?.addChild(this),
        this.update(this.props, this.presenceContext),
        (this.hasBeenMounted = !0);
    }
    unmount() {
      this.projection && this.projection.unmount(),
        P(this.notifyUpdate),
        P(this.render),
        this.valueSubscriptions.forEach((e) => e()),
        this.valueSubscriptions.clear(),
        this.removeFromVariantTree && this.removeFromVariantTree(),
        this.parent?.removeChild(this);
      for (let e in this.events) this.events[e].clear();
      for (let e in this.features) {
        let t = this.features[e];
        t && (t.unmount(), (t.isMounted = !1));
      }
      this.current = null;
    }
    addChild(e) {
      this.children.add(e),
        (this.enteringChildren ??= new Set()),
        this.enteringChildren.add(e);
    }
    removeChild(e) {
      this.children.delete(e),
        this.enteringChildren && this.enteringChildren.delete(e);
    }
    bindToMotionValue(e, t) {
      if (
        (this.valueSubscriptions.has(e) && this.valueSubscriptions.get(e)(),
        t.accelerate && qr.has(e) && this.current instanceof HTMLElement)
      ) {
        let {
            factory: n,
            keyframes: r,
            times: i,
            ease: a,
            duration: o,
          } = t.accelerate,
          s = new Lr({
            element: this.current,
            name: e,
            keyframes: r,
            times: i,
            ease: a,
            duration: de(o),
          }),
          c = n(s);
        this.valueSubscriptions.set(e, () => {
          c(), s.cancel();
        });
        return;
      }
      let n = cr.has(e);
      n && this.onBindTransform && this.onBindTransform();
      let r = t.on(`change`, (t) => {
          (this.latestValues[e] = t),
            this.props.onUpdate && N.preRender(this.notifyUpdate),
            n && this.projection && (this.projection.isTransformDirty = !0),
            this.scheduleRender();
        }),
        i;
      typeof window < `u` &&
        window.MotionCheckAppearSync &&
        (i = window.MotionCheckAppearSync(this, e, t)),
        this.valueSubscriptions.set(e, () => {
          r(), i && i();
        });
    }
    sortNodePosition(e) {
      return !this.current ||
        !e.current ||
        !this.sortInstanceNodePosition ||
        this.type !== e.type
        ? 0
        : this.sortInstanceNodePosition(this.current, e.current);
    }
    updateFeatures() {
      let e = `animation`;
      for (e in Oo) {
        let t = Oo[e];
        if (!t) continue;
        let { isEnabled: n, Feature: r } = t;
        if (
          (!this.features[e] &&
            r &&
            n(this.props) &&
            (this.features[e] = new r(this)),
          this.features[e])
        ) {
          let t = this.features[e];
          t.isMounted ? t.update() : (t.mount(), (t.isMounted = !0));
        }
      }
    }
    triggerBuild() {
      this.build(this.renderState, this.latestValues, this.props);
    }
    measureViewportBox() {
      return this.current
        ? this.measureInstanceViewportBox(this.current, this.props)
        : mo();
    }
    getStaticValue(e) {
      return this.latestValues[e];
    }
    setStaticValue(e, t) {
      this.latestValues[e] = t;
    }
    update(e, t) {
      (e.transformTemplate || this.props.transformTemplate) &&
        this.scheduleRender(),
        (this.prevProps = this.props),
        (this.props = e),
        (this.prevPresenceContext = this.presenceContext),
        (this.presenceContext = t);
      for (let t = 0; t < Do.length; t++) {
        let n = Do[t];
        this.propEventSubscriptions[n] &&
          (this.propEventSubscriptions[n](),
          delete this.propEventSubscriptions[n]);
        let r = e[`on` + n];
        r && (this.propEventSubscriptions[n] = this.on(n, r));
      }
      (this.prevMotionValues = So(
        this,
        this.scrapeMotionValuesFromProps(e, this.prevProps || {}, this),
        this.prevMotionValues
      )),
        this.handleChildMotionValue && this.handleChildMotionValue();
    }
    getProps() {
      return this.props;
    }
    getVariant(e) {
      return this.props.variants ? this.props.variants[e] : void 0;
    }
    getDefaultTransition() {
      return this.props.transition;
    }
    getTransformPagePoint() {
      return this.props.transformPagePoint;
    }
    addValue(e, t) {
      let n = this.values.get(e);
      if (t !== n) {
        n && this.removeValue(e),
          this.bindToMotionValue(e, t),
          this.values.set(e, t);
        let r = t.get();
        r !== void 0 && (this.latestValues[e] = r);
      }
    }
    removeValue(e) {
      this.values.delete(e);
      let t = this.valueSubscriptions.get(e);
      t && (t(), this.valueSubscriptions.delete(e)),
        delete this.latestValues[e],
        this.removeValueFromRenderState(e, this.renderState);
    }
    hasValue(e) {
      return this.values.has(e);
    }
    getValue(e, t) {
      if (this.props.values && this.props.values[e])
        return this.props.values[e];
      let n = this.values.get(e);
      return (
        n === void 0 &&
          t !== void 0 &&
          ((n = oi(t ?? this.getDefaultValue?.(e), { owner: this })),
          this.addValue(e, n)),
        n
      );
    }
    readValue(e, t) {
      let n =
        this.latestValues[e] !== void 0 || !this.current
          ? this.latestValues[e]
          : this.getBaseTargetFromProps(this.props, e) ??
            this.readValueFromInstance(this.current, e, this.options);
      return (
        n != null &&
          (typeof n == `string` && (ie(n) || oe(n))
            ? (n = parseFloat(n))
            : typeof n != `number` &&
              !Dt.test(n) &&
              Dt.test(t) &&
              (n = qn(e, t)),
          this.setBaseTarget(e, ki(n) ? n.get() : n)),
        ki(n) ? n.get() : n
      );
    }
    setBaseTarget(e, t) {
      this.baseTarget[e] = t;
    }
    on(e, t) {
      return (
        this.events[e] || (this.events[e] = new ue()), this.events[e].add(t)
      );
    }
    notify(e, ...t) {
      this.events[e] && this.events[e].notify(...t);
    }
    scheduleRenderMicrotask() {
      Da.render(this.render);
    }
  },
  Mo = class extends jo {
    constructor() {
      super(...arguments), (this.KeyframeResolver = qi);
    }
    sortInstanceNodePosition(e, t) {
      return e.compareDocumentPosition(t) & 2 ? 1 : -1;
    }
    getBaseTargetFromProps(e, t) {
      let n = e.style;
      return n ? n[t] : void 0;
    }
    removeValueFromRenderState(e, { vars: t, style: n }) {
      delete t[e], delete n[e];
    }
    handleChildMotionValue() {
      this.childSubscription &&
        (this.childSubscription(), delete this.childSubscription);
      let { children: e } = this.props;
      ki(e) &&
        (this.childSubscription = e.on(`change`, (e) => {
          this.current && (this.current.textContent = `${e}`);
        }));
    }
  },
  No = class {
    constructor(e) {
      (this.isMounted = !1), (this.node = e);
    }
    update() {}
  };
function Po(e, { style: t, vars: n }, r, i) {
  let a = e.style,
    o;
  for (o in t) a[o] = t[o];
  for (o in (i?.applyProjectionStyles(a, r), n)) a.setProperty(o, n[o]);
}
var Fo = {};
function Io(e, { layout: t, layoutId: n }) {
  return (
    cr.has(e) ||
    e.startsWith(`origin`) ||
    ((t || n !== void 0) && (!!Fo[e] || e === `opacity`))
  );
}
function Lo(e, t, n) {
  let r = e.style,
    i = t?.style,
    a = {};
  if (!r) return a;
  for (let t in r)
    (ki(r[t]) ||
      (i && ki(i[t])) ||
      Io(t, e) ||
      n?.getValue(t)?.liveStyle !== void 0) &&
      (a[t] = r[t]);
  return a;
}
function Ro(e) {
  return window.getComputedStyle(e);
}
var zo = class extends Mo {
    constructor() {
      super(...arguments), (this.type = `html`), (this.renderInstance = Po);
    }
    mount(e) {
      e.style, super.mount(e);
    }
    readValueFromInstance(e, t) {
      if (cr.has(t)) return this.projection?.isProjecting ? rr(t) : ar(e, t);
      {
        let n = Ro(e),
          r = (Le(t) ? n.getPropertyValue(t) : n[t]) || 0;
        return typeof r == `string` ? r.trim() : r;
      }
    }
    measureInstanceViewportBox(e, { transformPagePoint: t }) {
      return Ta(e, t);
    }
    build(e, t, n) {
      na(e, t, n.transformTemplate);
    }
    scrapeMotionValuesFromProps(e, t, n) {
      return Lo(e, t, n);
    }
  },
  Bo = new Set([
    `baseFrequency`,
    `diffuseConstant`,
    `kernelMatrix`,
    `kernelUnitLength`,
    `keySplines`,
    `keyTimes`,
    `limitingConeAngle`,
    `markerHeight`,
    `markerWidth`,
    `numOctaves`,
    `targetX`,
    `targetY`,
    `surfaceScale`,
    `specularConstant`,
    `specularExponent`,
    `stdDeviation`,
    `tableValues`,
    `viewBox`,
    `gradientTransform`,
    `pathLength`,
    `startOffset`,
    `textLength`,
    `lengthAdjust`,
  ]),
  Vo = (e) => typeof e == `string` && e.toLowerCase() === `svg`;
function Ho(e, t, n, r) {
  Po(e, t, void 0, r);
  for (let n in t.attrs) e.setAttribute(Bo.has(n) ? n : Mi(n), t.attrs[n]);
}
function Uo(e, t, n) {
  let r = Lo(e, t, n);
  for (let n in e)
    if (ki(e[n]) || ki(t[n])) {
      let t =
        sr.indexOf(n) === -1
          ? n
          : `attr` + n.charAt(0).toUpperCase() + n.substring(1);
      r[t] = e[n];
    }
  return r;
}
var Wo = class extends Mo {
  constructor() {
    super(...arguments),
      (this.type = `svg`),
      (this.isSVGTag = !1),
      (this.measureInstanceViewportBox = mo);
  }
  getBaseTargetFromProps(e, t) {
    return cr.has(t) ? super.getBaseTargetFromProps(e, t) ?? rr(t) : e[t];
  }
  getDefaultValue(e) {
    return cr.has(e) ? this.latestValues[e] ?? rr(e) : void 0;
  }
  readValueFromInstance(e, t) {
    if (cr.has(t)) {
      let e = Gn(t);
      return (e && e.default) || 0;
    }
    if (oa.includes(t)) {
      let n = getComputedStyle(e)[t];
      if (typeof n == `string` && n) return n.trim();
    }
    return (t = Bo.has(t) ? t : Mi(t)), e.getAttribute(t);
  }
  scrapeMotionValuesFromProps(e, t, n) {
    return Uo(e, t, n);
  }
  build(e, t, n) {
    sa(e, t, this.isSVGTag, n.transformTemplate, n.style);
  }
  renderInstance(e, t, n, r) {
    Ho(e, t, n, r);
  }
  mount(e) {
    (this.isSVGTag = Vo(e.tagName)), super.mount(e);
  }
};
function Go(e, t) {
  if (!Array.isArray(t)) return !1;
  let n = t.length;
  if (n !== e.length) return !1;
  for (let r = 0; r < n; r++) if (t[r] !== e[r]) return !1;
  return !0;
}
var R = [...vo].reverse();
function z(e) {
  let t = (t) =>
      Promise.all(t.map(({ animation: t, options: n }) => zi(e, t, n))),
    n = qo(),
    r = !0,
    i = !1;
  function a(a) {
    let { props: o, parent: s, manuallyAnimateOnMount: c } = e,
      l = r || i,
      u = [],
      d = new Set(),
      f = {},
      p = 1 / 0,
      m = e;
    do m = m.props.inherit !== !1 && m.parent;
    while (m && !m.isControllingVariants);
    if (
      (R.forEach((t, r) => {
        let i = n[t],
          h = o[t],
          g = m && m.props[t],
          _ = h === void 0 ? (_o(g) || g === !1 ? g : void 0) : h,
          v = _o(_),
          y = t === a ? i.isActive : null;
        y === !1 && (p = r);
        let b = v && h === void 0 && !(l && c);
        if (
          ((i.protectedKeys = { ...f }),
          (!i.isActive && y === null) ||
            (!_ && !i.prevProp) ||
            go(_) ||
            typeof _ == `boolean`)
        )
          return;
        if (t === `exit` && i.isActive && y !== !0) {
          f = { ...f, ...i.prevResolvedValues };
          return;
        }
        let x = Ko(i.prevProp, _),
          S = x || (v && ((y && !b) || r > p)),
          ee = !1,
          te = Array.isArray(_) ? _ : [_],
          C = {};
        if (y !== !1)
          for (let n of te) {
            let {
              transition: r,
              transitionEnd: i,
              ...a
            } = Si(e, n, Ci(e, t)) || {};
            C = { ...C, ...a, ...i };
          }
        let { prevResolvedValues: ne } = i;
        for (let t in { ...ne, ...C }) {
          if (t in f) continue;
          let n = C[t],
            r = ne[t],
            a = Array.isArray(n) && Array.isArray(r) ? !Go(n, r) || x : n !== r;
          if (a && n == null) d.add(t);
          else if (a || (n !== void 0 && d.has(t))) {
            (S = !0), d.delete(t) && (ee = !0), (i.needsAnimating[t] = !0);
            let n = e.getValue(t);
            n && (n.liveStyle = !1);
          } else i.protectedKeys[t] = !0;
        }
        if (
          ((i.prevProp = _),
          (i.prevResolvedValues = C),
          i.isActive && (f = { ...f, ...C }),
          S && (!(b && x) || ee))
        )
          for (let n of te) {
            let r = { type: t };
            if (typeof n == `string` && l && c && s?.enteringChildren) {
              let t = Si(s, n)?.transition?.delayChildren;
              r.delay = ti(s.enteringChildren, e, t);
            }
            u.push({ animation: n, options: r });
          }
      }),
      d.size)
    ) {
      let { initial: t } = o,
        n = {},
        r =
          typeof t != `boolean` &&
          Si(e, Array.isArray(t) ? t[0] : t, e.presenceContext?.custom);
      r && r.transition && (n.transition = r.transition),
        d.forEach((i) => {
          let a = e.getValue(i);
          a && (a.liveStyle = !0);
          let s = r && !Array.isArray(t) ? r[i] : void 0,
            c = e.getBaseTargetFromProps(o, i);
          n[i] =
            (s === void 0
              ? c !== void 0 && !ki(c)
                ? c
                : e.initialValues[i] === void 0
                ? e.baseTarget[i]
                : void 0
              : s) ?? null;
        }),
        u.push({ animation: n });
    }
    let h =
      (l && e.blockInitialAnimation) ||
      (r && !c && (o.initial === !1 || o.initial === o.animate));
    return (r = i = !1), !h && u.length ? t(u) : Promise.resolve();
  }
  function o(t, r) {
    if (n[t].isActive === r) return Promise.resolve();
    e.variantChildren?.forEach((e) => e.animationState?.setActive(t, r)),
      (n[t].isActive = r);
    let i = a(t);
    for (let e in n) n[e].protectedKeys = {};
    return i;
  }
  return {
    animateChanges: a,
    setActive: o,
    setAnimateFunction: (n) => {
      t = n(e);
    },
    getState: () => n,
    reset: () => {
      (n = qo()), (i = !0);
    },
  };
}
function Ko(e, t) {
  return typeof t == `string` ? t !== e : Array.isArray(t) ? !Go(t, e) : !1;
}
function qo() {
  let e = {};
  for (let t of vo)
    e[t] = {
      isActive: t === `animate`,
      protectedKeys: {},
      needsAnimating: {},
      prevResolvedValues: {},
    };
  return e;
}
function Jo(e, t) {
  (e.min = t.min), (e.max = t.max);
}
function Yo(e, t) {
  Jo(e.x, t.x), Jo(e.y, t.y);
}
function Xo(e, t) {
  (e.translate = t.translate),
    (e.scale = t.scale),
    (e.originPoint = t.originPoint),
    (e.origin = t.origin);
}
var Zo = 0.9999,
  Qo = 1.0001,
  $o = -0.01,
  es = 0.01;
function ts(e) {
  return e.max - e.min;
}
function ns(e, t, n) {
  return Math.abs(e - t) <= n;
}
function rs(e, t, n, r = 0.5) {
  (e.origin = r),
    (e.originPoint = M(t.min, t.max, e.origin)),
    (e.scale = ts(n) / ts(t)),
    (e.translate = M(n.min, n.max, e.origin) - e.originPoint),
    ((e.scale >= Zo && e.scale <= Qo) || isNaN(e.scale)) && (e.scale = 1),
    ((e.translate >= $o && e.translate <= es) || isNaN(e.translate)) &&
      (e.translate = 0);
}
function is(e, t, n, r) {
  rs(e.x, t.x, n.x, r ? r.originX : void 0),
    rs(e.y, t.y, n.y, r ? r.originY : void 0);
}
function as(e, t, n, r = 0) {
  (e.min = (r ? M(n.min, n.max, r) : n.min) + t.min), (e.max = e.min + ts(t));
}
function os(e, t, n, r) {
  as(e.x, t.x, n.x, r?.x), as(e.y, t.y, n.y, r?.y);
}
function ss(e, t, n, r = 0) {
  let i = r ? M(n.min, n.max, r) : n.min;
  (e.min = t.min - i), (e.max = e.min + ts(t));
}
function cs(e, t, n, r) {
  ss(e.x, t.x, n.x, r?.x), ss(e.y, t.y, n.y, r?.y);
}
function ls(e, t, n, r, i) {
  return (
    (e -= t), (e = ma(e, 1 / n, r)), i !== void 0 && (e = ma(e, 1 / i, r)), e
  );
}
function us(e, t = 0, n = 1, r = 0.5, i, a = e, o = e) {
  if (
    (rt.test(t) &&
      ((t = parseFloat(t)), (t = M(o.min, o.max, t / 100) - o.min)),
    typeof t != `number`)
  )
    return;
  let s = M(a.min, a.max, r);
  e === a && (s -= t),
    (e.min = ls(e.min, t, n, s, i)),
    (e.max = ls(e.max, t, n, s, i));
}
function ds(e, t, [n, r, i], a, o) {
  us(e, t[n], t[r], t[i], t.scale, a, o);
}
var fs = [`x`, `scaleX`, `originX`],
  ps = [`y`, `scaleY`, `originY`];
function ms(e, t, n, r) {
  ds(e.x, t, fs, n ? n.x : void 0, r ? r.x : void 0),
    ds(e.y, t, ps, n ? n.y : void 0, r ? r.y : void 0);
}
function hs(e) {
  return e.translate === 0 && e.scale === 1;
}
function gs(e) {
  return hs(e.x) && hs(e.y);
}
function _s(e, t) {
  return e.min === t.min && e.max === t.max;
}
function vs(e, t) {
  return _s(e.x, t.x) && _s(e.y, t.y);
}
function ys(e, t) {
  return (
    Math.round(e.min) === Math.round(t.min) &&
    Math.round(e.max) === Math.round(t.max)
  );
}
function bs(e, t) {
  return ys(e.x, t.x) && ys(e.y, t.y);
}
function xs(e) {
  return ts(e.x) / ts(e.y);
}
function Ss(e, t) {
  return (
    e.translate === t.translate &&
    e.scale === t.scale &&
    e.originPoint === t.originPoint
  );
}
function Cs(e) {
  return [e(`x`), e(`y`)];
}
function ws(e, t) {
  return t.max === t.min ? 0 : (e / (t.max - t.min)) * 100;
}
var Ts = {
    correct: (e, t) => {
      if (!t.target) return e;
      if (typeof e == `string`) {
        if (j.test(e)) e = parseFloat(e);
        else return e;
      }
      return `${ws(e, t.target.x)}% ${ws(e, t.target.y)}%`;
    },
  },
  Es = {
    correct: (e, { treeScale: t, projectionDelta: n }) => {
      let r = e,
        i = Dt.parse(e);
      if (i.length > 5) return r;
      let a = Dt.createTransformer(e),
        o = typeof i[0] == `number` ? 0 : 1,
        s = n.x.scale * t.x,
        c = n.y.scale * t.y;
      (i[0 + o] /= s), (i[1 + o] /= c);
      let l = M(s, c, 0.5);
      return (
        typeof i[2 + o] == `number` && (i[2 + o] /= l),
        typeof i[3 + o] == `number` && (i[3 + o] /= l),
        a(i)
      );
    },
  };
function Ds(e, t, n) {
  let r = ``,
    i = e.x.translate / t.x,
    a = e.y.translate / t.y,
    o = n?.z || 0;
  if (
    ((i || a || o) && (r = `translate3d(${i}px, ${a}px, ${o}px) `),
    (t.x !== 1 || t.y !== 1) && (r += `scale(${1 / t.x}, ${1 / t.y}) `),
    n)
  ) {
    let {
      transformPerspective: e,
      rotate: t,
      pathRotation: i,
      rotateX: a,
      rotateY: o,
      skewX: s,
      skewY: c,
    } = n;
    e && (r = `perspective(${e}px) ${r}`),
      t && (r += `rotate(${t}deg) `),
      i && (r += `rotate(${i}deg) `),
      a && (r += `rotateX(${a}deg) `),
      o && (r += `rotateY(${o}deg) `),
      s && (r += `skewX(${s}deg) `),
      c && (r += `skewY(${c}deg) `);
  }
  let s = e.x.scale * t.x,
    c = e.y.scale * t.y;
  return (s !== 1 || c !== 1) && (r += `scale(${s}, ${c})`), r || `none`;
}
var Os = Ji.length,
  ks = (e) => typeof e == `number` || j.test(e);
function As(e, t, n, r, i, a) {
  i
    ? ((e.opacity = M(0, n.opacity ?? 1, Ms(r))),
      (e.opacityExit = M(t.opacity ?? 1, 0, Ns(r))))
    : a && (e.opacity = M(t.opacity ?? 1, n.opacity ?? 1, r));
  for (let i = 0; i < Os; i++) {
    let a = Ji[i],
      o = js(t, a),
      s = js(n, a);
    (o !== void 0 || s !== void 0) &&
      ((o ||= 0),
      (s ||= 0),
      o === 0 || s === 0 || ks(o) === ks(s)
        ? ((e[a] = Math.max(M(lo(o), lo(s), r), 0)),
          (rt.test(s) || rt.test(o)) && (e[a] += `%`))
        : (e[a] = s));
  }
  (t.rotate || n.rotate) && (e.rotate = M(t.rotate || 0, n.rotate || 0, r));
}
function js(e, t) {
  return e[t] === void 0 ? e.borderRadius : e[t];
}
var Ms = Ps(0, 0.5, D),
  Ns = Ps(0.5, 0.95, ce);
function Ps(e, t, n) {
  return (r) => (r < e ? 0 : r > t ? 1 : n(T(e, t, r)));
}
function Fs(e, t, n) {
  let r = ki(e) ? e : oi(e);
  return r.start(gi(``, r, t, n)), r.animation;
}
function Is(e, t, n, r = { passive: !0 }) {
  return e.addEventListener(t, n, r), () => e.removeEventListener(t, n, r);
}
var Ls = (e, t) => e.depth - t.depth,
  Rs = class {
    constructor() {
      (this.children = []), (this.isDirty = !1);
    }
    add(e) {
      C(this.children, e), (this.isDirty = !0);
    }
    remove(e) {
      ne(this.children, e), (this.isDirty = !0);
    }
    forEach(e) {
      this.isDirty && this.children.sort(Ls),
        (this.isDirty = !1),
        this.children.forEach(e);
    }
  };
function zs(e, t) {
  let n = Pe.now(),
    r = ({ timestamp: i }) => {
      let a = i - n;
      a >= t && (P(r), e(a - t));
    };
  return N.setup(r, !0), () => P(r);
}
function Bs(e) {
  return ki(e) ? e.get() : e;
}
var Vs = class {
    constructor() {
      this.members = [];
    }
    add(e) {
      C(this.members, e);
      for (let t = this.members.length - 1; t >= 0; t--) {
        let n = this.members[t];
        if (n === e || n === this.lead || n === this.prevLead) continue;
        let r = n.instance;
        (r && r.isConnected !== !1) ||
          n.snapshot ||
          (ne(this.members, n), n.unmount());
      }
      e.scheduleRender();
    }
    remove(e) {
      if (
        (ne(this.members, e),
        e === this.prevLead && (this.prevLead = void 0),
        e === this.lead)
      ) {
        let e = this.members[this.members.length - 1];
        e && this.promote(e);
      }
    }
    relegate(e) {
      for (let t = this.members.indexOf(e) - 1; t >= 0; t--) {
        let e = this.members[t];
        if (e.isPresent !== !1 && e.instance?.isConnected !== !1)
          return this.promote(e), !0;
      }
      return !1;
    }
    promote(e, t) {
      let n = this.lead;
      if (e !== n && ((this.prevLead = n), (this.lead = e), e.show(), n)) {
        n.updateSnapshot(), e.scheduleRender();
        let { layoutDependency: r } = n.options,
          { layoutDependency: i } = e.options;
        (r === void 0 || r !== i) &&
          ((e.resumeFrom = n),
          t && (n.preserveOpacity = !0),
          n.snapshot &&
            ((e.snapshot = n.snapshot),
            (e.snapshot.latestValues = n.animationValues || n.latestValues)),
          e.root?.isUpdating && (e.isLayoutDirty = !0)),
          e.options.crossfade === !1 && n.hide();
      }
    }
    exitAnimationComplete() {
      this.members.forEach((e) => {
        e.options.onExitComplete?.(),
          e.resumingFrom?.options.onExitComplete?.();
      });
    }
    scheduleRender() {
      this.members.forEach((e) => e.instance && e.scheduleRender(!1));
    }
    removeLeadSnapshot() {
      this.lead?.snapshot && (this.lead.snapshot = void 0);
    }
  },
  Hs = {
    borderRadius: { ...Ts, applyTo: [...Ji] },
    borderTopLeftRadius: Ts,
    borderTopRightRadius: Ts,
    borderBottomLeftRadius: Ts,
    borderBottomRightRadius: Ts,
    boxShadow: Es,
  },
  Us = { hasAnimatedSinceResize: !0, hasEverUpdated: !1 };
Object.assign(Fo, { ...Hs, ...Fo });
var Ws = { nodes: 0, calculatedTargetDeltas: 0, calculatedProjections: 0 },
  Gs = [``, `X`, `Y`, `Z`],
  Ks = 1e3,
  qs = 0;
function Js(e, t, n, r) {
  let { latestValues: i } = t;
  i[e] && ((n[e] = i[e]), t.setStaticValue(e, 0), r && (r[e] = 0));
}
function Ys(e) {
  if (((e.hasCheckedOptimisedAppear = !0), e.root === e)) return;
  let { visualElement: t } = e.options;
  if (!t) return;
  let n = Pi(t);
  if (window.MotionHasOptimisedAnimation(n, `transform`)) {
    let { layout: t, layoutId: r } = e.options;
    window.MotionCancelOptimisedAnimation(n, `transform`, N, !(t || r));
  }
  let { parent: r } = e;
  r && !r.hasCheckedOptimisedAppear && Ys(r);
}
function Xs({
  attachResizeListener: e,
  defaultParent: t,
  measureScroll: n,
  checkIsScrollRoot: r,
  resetTransform: i,
}) {
  return class {
    constructor(e = {}, n = t?.()) {
      (this.id = qs++),
        (this.animationId = 0),
        (this.animationCommitId = 0),
        (this.children = new Set()),
        (this.options = {}),
        (this.isTreeAnimating = !1),
        (this.isAnimationBlocked = !1),
        (this.isLayoutDirty = !1),
        (this.isProjectionDirty = !1),
        (this.isSharedProjectionDirty = !1),
        (this.isTransformDirty = !1),
        (this.updateManuallyBlocked = !1),
        (this.updateBlockedByResize = !1),
        (this.isUpdating = !1),
        (this.isSVG = !1),
        (this.needsReset = !1),
        (this.shouldResetTransform = !1),
        (this.hasCheckedOptimisedAppear = !1),
        (this.treeScale = { x: 1, y: 1 }),
        (this.eventHandlers = new Map()),
        (this.hasTreeAnimated = !1),
        (this.updateScheduled = !1),
        (this.scheduleUpdate = () => this.update()),
        (this.projectionUpdateScheduled = !1),
        (this.checkUpdateFailed = () => {
          this.isUpdating && ((this.isUpdating = !1), this.clearAllSnapshots());
        }),
        (this.updateProjection = () => {
          (this.projectionUpdateScheduled = !1),
            so.value &&
              (Ws.nodes =
                Ws.calculatedTargetDeltas =
                Ws.calculatedProjections =
                  0),
            this.nodes.forEach($s),
            this.nodes.forEach(lc),
            this.nodes.forEach(uc),
            this.nodes.forEach(ec),
            so.addProjectionMetrics && so.addProjectionMetrics(Ws);
        }),
        (this.resolvedRelativeTargetAt = 0),
        (this.hasProjected = !1),
        (this.isVisible = !0),
        (this.animationProgress = 0),
        (this.sharedNodes = new Map()),
        (this.latestValues = e),
        (this.root = n ? n.root || n : this),
        (this.path = n ? [...n.path, n] : []),
        (this.parent = n),
        (this.depth = n ? n.depth + 1 : 0);
      for (let e = 0; e < this.path.length; e++)
        this.path[e].shouldResetTransform = !0;
      this.root === this && (this.nodes = new Rs());
    }
    addEventListener(e, t) {
      return (
        this.eventHandlers.has(e) || this.eventHandlers.set(e, new ue()),
        this.eventHandlers.get(e).add(t)
      );
    }
    notifyListeners(e, ...t) {
      let n = this.eventHandlers.get(e);
      n && n.notify(...t);
    }
    hasListeners(e) {
      return this.eventHandlers.has(e);
    }
    mount(t) {
      if (this.instance) return;
      (this.isSVG = Xi(t) && !co(t)), (this.instance = t);
      let { layoutId: n, layout: r, visualElement: i } = this.options;
      if (
        (i && !i.current && i.mount(t),
        this.root.nodes.add(this),
        this.parent && this.parent.children.add(this),
        this.root.hasTreeAnimated && (r || n) && (this.isLayoutDirty = !0),
        e)
      ) {
        let n,
          r = 0,
          i = () => (this.root.updateBlockedByResize = !1);
        N.read(() => {
          r = window.innerWidth;
        }),
          e(t, () => {
            let e = window.innerWidth;
            e !== r &&
              ((r = e),
              (this.root.updateBlockedByResize = !0),
              n && n(),
              (n = zs(i, 250)),
              Us.hasAnimatedSinceResize &&
                ((Us.hasAnimatedSinceResize = !1), this.nodes.forEach(cc)));
          });
      }
      n && this.root.registerSharedNode(n, this),
        this.options.animate !== !1 &&
          i &&
          (n || r) &&
          this.addEventListener(
            `didUpdate`,
            ({
              delta: e,
              hasLayoutChanged: t,
              hasRelativeLayoutChanged: n,
              layout: r,
            }) => {
              if (this.isTreeAnimationBlocked()) {
                (this.target = void 0), (this.relativeTarget = void 0);
                return;
              }
              let a = this.options.transition || i.getDefaultTransition() || _c,
                { onLayoutAnimationStart: o, onLayoutAnimationComplete: s } =
                  i.getProps(),
                c = !this.targetLayout || !bs(this.targetLayout, r),
                l = !t && n;
              if (
                this.options.layoutRoot ||
                this.resumeFrom ||
                l ||
                (t && (c || !this.currentAnimation))
              ) {
                this.resumeFrom &&
                  ((this.resumingFrom = this.resumeFrom),
                  (this.resumingFrom.resumingFrom = void 0));
                let t = { ...ci(a, `layout`), onPlay: o, onComplete: s };
                (i.shouldReduceMotion || this.options.layoutRoot) &&
                  ((t.delay = 0), (t.type = !1)),
                  this.startAnimation(t),
                  this.setAnimationOrigin(e, l, t.path);
              } else
                t || cc(this),
                  this.isLead() &&
                    this.options.onExitComplete &&
                    this.options.onExitComplete();
              this.targetLayout = r;
            }
          );
    }
    unmount() {
      this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
      let e = this.getStack();
      e && e.remove(this),
        this.parent && this.parent.children.delete(this),
        (this.instance = void 0),
        this.eventHandlers.clear(),
        P(this.updateProjection);
    }
    blockUpdate() {
      this.updateManuallyBlocked = !0;
    }
    unblockUpdate() {
      this.updateManuallyBlocked = !1;
    }
    isUpdateBlocked() {
      return this.updateManuallyBlocked || this.updateBlockedByResize;
    }
    isTreeAnimationBlocked() {
      return (
        this.isAnimationBlocked ||
        (this.parent && this.parent.isTreeAnimationBlocked()) ||
        !1
      );
    }
    startUpdate() {
      this.isUpdateBlocked() ||
        ((this.isUpdating = !0),
        this.nodes && this.nodes.forEach(dc),
        this.animationId++);
    }
    getTransformTemplate() {
      let { visualElement: e } = this.options;
      return e && e.getProps().transformTemplate;
    }
    willUpdate(e = !0) {
      if (((this.root.hasTreeAnimated = !0), this.root.isUpdateBlocked())) {
        this.options.onExitComplete && this.options.onExitComplete();
        return;
      }
      if (
        (window.MotionCancelOptimisedAnimation &&
          !this.hasCheckedOptimisedAppear &&
          Ys(this),
        !this.root.isUpdating && this.root.startUpdate(),
        this.isLayoutDirty)
      )
        return;
      this.isLayoutDirty = !0;
      for (let e = 0; e < this.path.length; e++) {
        let t = this.path[e];
        (t.shouldResetTransform = !0),
          (typeof t.latestValues.x == `string` ||
            typeof t.latestValues.y == `string`) &&
            (t.isLayoutDirty = !0),
          t.updateScroll(`snapshot`),
          t.options.layoutRoot && t.willUpdate(!1);
      }
      let { layoutId: t, layout: n } = this.options;
      if (t === void 0 && !n) return;
      let r = this.getTransformTemplate();
      (this.prevTransformTemplateValue = r ? r(this.latestValues, ``) : void 0),
        this.updateSnapshot(),
        e && this.notifyListeners(`willUpdate`);
    }
    update() {
      if (((this.updateScheduled = !1), this.isUpdateBlocked())) {
        let e = this.updateBlockedByResize;
        this.unblockUpdate(),
          (this.updateBlockedByResize = !1),
          this.clearAllSnapshots(),
          e && this.nodes.forEach(rc),
          this.nodes.forEach(nc);
        return;
      }
      if (this.animationId <= this.animationCommitId) {
        this.nodes.forEach(ic);
        return;
      }
      (this.animationCommitId = this.animationId),
        this.isUpdating
          ? ((this.isUpdating = !1),
            this.nodes.forEach(ac),
            this.nodes.forEach(oc),
            this.nodes.forEach(sc),
            this.nodes.forEach(Zs),
            this.nodes.forEach(Qs))
          : this.nodes.forEach(ic),
        this.clearAllSnapshots();
      let e = Pe.now();
      (A.delta = w(0, 1e3 / 60, e - A.timestamp)),
        (A.timestamp = e),
        (A.isProcessing = !0),
        Zt.update.process(A),
        Zt.preRender.process(A),
        Zt.render.process(A),
        (A.isProcessing = !1);
    }
    didUpdate() {
      this.updateScheduled ||
        ((this.updateScheduled = !0), Da.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      this.nodes.forEach(tc), this.sharedNodes.forEach(fc);
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled ||
        ((this.projectionUpdateScheduled = !0),
        N.preRender(this.updateProjection, !1, !0));
    }
    scheduleCheckAfterUnmount() {
      N.postRender(() => {
        this.isLayoutDirty
          ? this.root.didUpdate()
          : this.root.checkUpdateFailed();
      });
    }
    updateSnapshot() {
      !this.snapshot &&
        this.instance &&
        ((this.snapshot = this.measure()),
        this.snapshot &&
          !ts(this.snapshot.measuredBox.x) &&
          !ts(this.snapshot.measuredBox.y) &&
          (this.snapshot = void 0));
    }
    updateLayout() {
      if (
        !this.instance ||
        (this.updateScroll(),
        !(this.options.alwaysMeasureLayout && this.isLead()) &&
          !this.isLayoutDirty)
      )
        return;
      if (this.resumeFrom && !this.resumeFrom.instance)
        for (let e = 0; e < this.path.length; e++) this.path[e].updateScroll();
      let e = this.layout;
      (this.layout = this.measure(!1)),
        (this.layoutCorrected ||= mo()),
        (this.isLayoutDirty = !1),
        (this.projectionDelta = void 0),
        this.notifyListeners(`measure`, this.layout.layoutBox);
      let { visualElement: t } = this.options;
      t &&
        t.notify(
          `LayoutMeasure`,
          this.layout.layoutBox,
          e ? e.layoutBox : void 0
        );
    }
    updateScroll(e = `measure`) {
      let t = !!(this.options.layoutScroll && this.instance);
      if (
        (this.scroll &&
          this.scroll.animationId === this.root.animationId &&
          this.scroll.phase === e &&
          (t = !1),
        t && this.instance)
      ) {
        let t = r(this.instance);
        this.scroll = {
          animationId: this.root.animationId,
          phase: e,
          isRoot: t,
          offset: n(this.instance),
          wasRoot: this.scroll ? this.scroll.isRoot : t,
        };
      }
    }
    resetTransform() {
      if (!i) return;
      let e =
          this.isLayoutDirty ||
          this.shouldResetTransform ||
          this.options.alwaysMeasureLayout,
        t = this.projectionDelta && !gs(this.projectionDelta),
        n = this.getTransformTemplate(),
        r = n ? n(this.latestValues, ``) : void 0,
        a = r !== this.prevTransformTemplateValue;
      e &&
        this.instance &&
        (t || da(this.latestValues) || a) &&
        (i(this.instance, r),
        (this.shouldResetTransform = !1),
        this.scheduleRender());
    }
    measure(e = !0) {
      let t = this.measurePageBox(),
        n = this.removeElementScroll(t);
      return (
        e && (n = this.removeTransform(n)),
        xc(n),
        {
          animationId: this.root.animationId,
          measuredBox: t,
          layoutBox: n,
          latestValues: {},
          source: this.id,
        }
      );
    }
    measurePageBox() {
      let { visualElement: e } = this.options;
      if (!e) return mo();
      let t = e.measureViewportBox();
      if (!(this.scroll?.wasRoot || this.path.some(Cc))) {
        let { scroll: e } = this.root;
        e && (xa(t.x, e.offset.x), xa(t.y, e.offset.y));
      }
      return t;
    }
    removeElementScroll(e) {
      let t = mo();
      if ((Yo(t, e), this.scroll?.wasRoot)) return t;
      for (let n = 0; n < this.path.length; n++) {
        let r = this.path[n],
          { scroll: i, options: a } = r;
        r !== this.root &&
          i &&
          a.layoutScroll &&
          (i.wasRoot && Yo(t, e), xa(t.x, i.offset.x), xa(t.y, i.offset.y));
      }
      return t;
    }
    applyTransform(e, t = !1, n) {
      let r = n || mo();
      Yo(r, e);
      for (let e = 0; e < this.path.length; e++) {
        let n = this.path[e];
        !t &&
          n.options.layoutScroll &&
          n.scroll &&
          n !== n.root &&
          (xa(r.x, -n.scroll.offset.x), xa(r.y, -n.scroll.offset.y)),
          da(n.latestValues) && wa(r, n.latestValues, n.layout?.layoutBox);
      }
      return (
        da(this.latestValues) &&
          wa(r, this.latestValues, this.layout?.layoutBox),
        r
      );
    }
    removeTransform(e) {
      let t = mo();
      Yo(t, e);
      for (let e = 0; e < this.path.length; e++) {
        let n = this.path[e];
        if (!da(n.latestValues)) continue;
        let r;
        n.instance &&
          (ua(n.latestValues) && n.updateSnapshot(),
          (r = mo()),
          Yo(r, n.measurePageBox())),
          ms(t, n.latestValues, n.snapshot?.layoutBox, r);
      }
      return da(this.latestValues) && ms(t, this.latestValues), t;
    }
    setTargetDelta(e) {
      (this.targetDelta = e),
        this.root.scheduleUpdateProjection(),
        (this.isProjectionDirty = !0);
    }
    setOptions(e) {
      this.options = {
        ...this.options,
        ...e,
        crossfade: e.crossfade === void 0 || e.crossfade,
      };
    }
    clearMeasurements() {
      (this.scroll = void 0),
        (this.layout = void 0),
        (this.snapshot = void 0),
        (this.prevTransformTemplateValue = void 0),
        (this.targetDelta = void 0),
        (this.target = void 0),
        (this.isLayoutDirty = !1);
    }
    forceRelativeParentToResolveTarget() {
      this.relativeParent &&
        this.relativeParent.resolvedRelativeTargetAt !== A.timestamp &&
        this.relativeParent.resolveTargetDelta(!0);
    }
    resolveTargetDelta(e = !1) {
      let t = this.getLead();
      (this.isProjectionDirty ||= t.isProjectionDirty),
        (this.isTransformDirty ||= t.isTransformDirty),
        (this.isSharedProjectionDirty ||= t.isSharedProjectionDirty);
      let n = !!this.resumingFrom || this !== t;
      if (
        !(
          e ||
          (n && this.isSharedProjectionDirty) ||
          this.isProjectionDirty ||
          this.parent?.isProjectionDirty ||
          this.attemptToResolveRelativeTarget ||
          this.root.updateBlockedByResize
        )
      )
        return;
      let { layout: r, layoutId: i } = this.options;
      if (!this.layout || !(r || i)) return;
      this.resolvedRelativeTargetAt = A.timestamp;
      let a = this.getClosestProjectingParent();
      !this.targetDelta &&
        !this.relativeTarget &&
        (this.options.layoutAnchor !== !1 && a && a.layout
          ? this.createRelativeTarget(
              a,
              this.layout.layoutBox,
              a.layout.layoutBox
            )
          : this.removeRelativeTarget()),
        (this.relativeTarget || this.targetDelta) &&
          (this.target ||
            ((this.target = mo()), (this.targetWithTransforms = mo())),
          this.relativeTarget &&
          this.relativeTargetOrigin &&
          this.relativeParent &&
          this.relativeParent.target
            ? (this.forceRelativeParentToResolveTarget(),
              os(
                this.target,
                this.relativeTarget,
                this.relativeParent.target,
                this.options.layoutAnchor || void 0
              ))
            : this.targetDelta
            ? (this.resumingFrom
                ? this.applyTransform(this.layout.layoutBox, !1, this.target)
                : Yo(this.target, this.layout.layoutBox),
              _a(this.target, this.targetDelta))
            : Yo(this.target, this.layout.layoutBox),
          this.attemptToResolveRelativeTarget &&
            ((this.attemptToResolveRelativeTarget = !1),
            this.options.layoutAnchor !== !1 &&
            a &&
            !!a.resumingFrom == !!this.resumingFrom &&
            !a.options.layoutScroll &&
            a.target &&
            this.animationProgress !== 1
              ? this.createRelativeTarget(a, this.target, a.target)
              : (this.relativeParent = this.relativeTarget = void 0)),
          so.value && Ws.calculatedTargetDeltas++);
    }
    getClosestProjectingParent() {
      if (
        !(
          !this.parent ||
          ua(this.parent.latestValues) ||
          fa(this.parent.latestValues)
        )
      )
        return this.parent.isProjecting()
          ? this.parent
          : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!(
        (this.relativeTarget || this.targetDelta || this.options.layoutRoot) &&
        this.layout
      );
    }
    createRelativeTarget(e, t, n) {
      (this.relativeParent = e),
        this.forceRelativeParentToResolveTarget(),
        (this.relativeTarget = mo()),
        (this.relativeTargetOrigin = mo()),
        cs(
          this.relativeTargetOrigin,
          t,
          n,
          this.options.layoutAnchor || void 0
        ),
        Yo(this.relativeTarget, this.relativeTargetOrigin);
    }
    removeRelativeTarget() {
      this.relativeParent = this.relativeTarget = void 0;
    }
    calcProjection() {
      let e = this.getLead(),
        t = !!this.resumingFrom || this !== e,
        n = !0;
      if (
        ((this.isProjectionDirty || this.parent?.isProjectionDirty) && (n = !1),
        t &&
          (this.isSharedProjectionDirty || this.isTransformDirty) &&
          (n = !1),
        this.resolvedRelativeTargetAt === A.timestamp && (n = !1),
        n)
      )
        return;
      let { layout: r, layoutId: i } = this.options;
      if (
        ((this.isTreeAnimating = !!(
          (this.parent && this.parent.isTreeAnimating) ||
          this.currentAnimation ||
          this.pendingAnimation
        )),
        this.isTreeAnimating ||
          (this.targetDelta = this.relativeTarget = void 0),
        !this.layout || !(r || i))
      )
        return;
      Yo(this.layoutCorrected, this.layout.layoutBox);
      let a = this.treeScale.x,
        o = this.treeScale.y;
      ba(this.layoutCorrected, this.treeScale, this.path, t),
        e.layout &&
          !e.target &&
          (this.treeScale.x !== 1 || this.treeScale.y !== 1) &&
          ((e.target = e.layout.layoutBox), (e.targetWithTransforms = mo()));
      let { target: s } = e;
      s
        ? (!this.projectionDelta || !this.prevProjectionDelta
            ? this.createProjectionDeltas()
            : (Xo(this.prevProjectionDelta.x, this.projectionDelta.x),
              Xo(this.prevProjectionDelta.y, this.projectionDelta.y)),
          is(this.projectionDelta, this.layoutCorrected, s, this.latestValues),
          (this.treeScale.x === a &&
            this.treeScale.y === o &&
            Ss(this.projectionDelta.x, this.prevProjectionDelta.x) &&
            Ss(this.projectionDelta.y, this.prevProjectionDelta.y)) ||
            ((this.hasProjected = !0),
            this.scheduleRender(),
            this.notifyListeners(`projectionUpdate`, s)),
          so.value && Ws.calculatedProjections++)
        : this.prevProjectionDelta &&
          (this.createProjectionDeltas(), this.scheduleRender());
    }
    hide() {
      this.isVisible = !1;
    }
    show() {
      this.isVisible = !0;
    }
    scheduleRender(e = !0) {
      if ((this.options.visualElement?.scheduleRender(), e)) {
        let e = this.getStack();
        e && e.scheduleRender();
      }
      this.resumingFrom &&
        !this.resumingFrom.instance &&
        (this.resumingFrom = void 0);
    }
    createProjectionDeltas() {
      (this.prevProjectionDelta = fo()),
        (this.projectionDelta = fo()),
        (this.projectionDeltaWithTransform = fo());
    }
    setAnimationOrigin(e, t = !1, n) {
      let r = this.snapshot,
        i = r ? r.latestValues : {},
        a = { ...this.latestValues },
        o = fo();
      (this.relativeParent && this.relativeParent.options.layoutRoot) ||
        (this.relativeTarget = this.relativeTargetOrigin = void 0),
        (this.attemptToResolveRelativeTarget = !t);
      let s = mo(),
        c =
          (r ? r.source : void 0) !==
          (this.layout ? this.layout.source : void 0),
        l = this.getStack(),
        u = !l || l.members.length <= 1,
        d = !(!c || u || this.options.crossfade !== !0 || this.path.some(gc));
      this.animationProgress = 0;
      let f,
        p = n?.interpolateProjection(e);
      (this.mixTargetDelta = (t) => {
        let n = t / 1e3,
          r = p?.(n);
        r
          ? ((o.x.translate = r.x),
            (o.x.scale = M(e.x.scale, 1, n)),
            (o.x.origin = e.x.origin),
            (o.x.originPoint = e.x.originPoint),
            (o.y.translate = r.y),
            (o.y.scale = M(e.y.scale, 1, n)),
            (o.y.origin = e.y.origin),
            (o.y.originPoint = e.y.originPoint))
          : (pc(o.x, e.x, n), pc(o.y, e.y, n)),
          this.setTargetDelta(o),
          this.relativeTarget &&
            this.relativeTargetOrigin &&
            this.layout &&
            this.relativeParent &&
            this.relativeParent.layout &&
            (cs(
              s,
              this.layout.layoutBox,
              this.relativeParent.layout.layoutBox,
              this.options.layoutAnchor || void 0
            ),
            hc(this.relativeTarget, this.relativeTargetOrigin, s, n),
            f && vs(this.relativeTarget, f) && (this.isProjectionDirty = !1),
            (f ||= mo()),
            Yo(f, this.relativeTarget)),
          c &&
            ((this.animationValues = a), As(a, i, this.latestValues, n, d, u)),
          r &&
            r.rotate !== void 0 &&
            ((this.animationValues ||= a),
            (this.animationValues.pathRotation = r.rotate)),
          this.root.scheduleUpdateProjection(),
          this.scheduleRender(),
          (this.animationProgress = n);
      }),
        this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
    }
    startAnimation(e) {
      this.notifyListeners(`animationStart`),
        this.currentAnimation?.stop(),
        this.resumingFrom?.currentAnimation?.stop(),
        (this.pendingAnimation &&= (P(this.pendingAnimation), void 0)),
        (this.pendingAnimation = N.update(() => {
          (Us.hasAnimatedSinceResize = !0),
            (this.motionValue ||= oi(0)),
            this.motionValue.jump(0, !1),
            (this.currentAnimation = Fs(this.motionValue, [0, 1e3], {
              ...e,
              velocity: 0,
              isSync: !0,
              onUpdate: (t) => {
                this.mixTargetDelta(t), e.onUpdate && e.onUpdate(t);
              },
              onComplete: () => {
                e.onComplete && e.onComplete(), this.completeAnimation();
              },
            })),
            Nn(this.currentAnimation, this),
            this.resumingFrom &&
              (this.resumingFrom.currentAnimation = this.currentAnimation),
            (this.pendingAnimation = void 0);
        }));
    }
    completeAnimation() {
      this.resumingFrom &&
        ((this.resumingFrom.currentAnimation = void 0),
        (this.resumingFrom.preserveOpacity = void 0));
      let e = this.getStack();
      e && e.exitAnimationComplete(),
        (this.resumingFrom =
          this.currentAnimation =
          this.animationValues =
            void 0),
        this.notifyListeners(`animationComplete`);
    }
    finishAnimation() {
      this.currentAnimation &&
        (this.mixTargetDelta && this.mixTargetDelta(Ks),
        this.currentAnimation.stop()),
        this.completeAnimation();
    }
    applyTransformsToTarget() {
      let e = this.getLead(),
        { targetWithTransforms: t, layout: n, latestValues: r } = e,
        { target: i } = e;
      if (t && i && n) {
        if (
          this !== e &&
          this.layout &&
          n &&
          Sc(this.options.animationType, this.layout.layoutBox, n.layoutBox)
        ) {
          i = this.target || mo();
          let t = ts(this.layout.layoutBox.x);
          (i.x.min = e.target.x.min), (i.x.max = i.x.min + t);
          let n = ts(this.layout.layoutBox.y);
          (i.y.min = e.target.y.min), (i.y.max = i.y.min + n);
        }
        Yo(t, i),
          wa(t, r),
          is(this.projectionDeltaWithTransform, this.layoutCorrected, t, r);
      }
    }
    registerSharedNode(e, t) {
      this.sharedNodes.has(e) || this.sharedNodes.set(e, new Vs()),
        this.sharedNodes.get(e).add(t);
      let n = t.options.initialPromotionConfig;
      t.promote({
        transition: n ? n.transition : void 0,
        preserveFollowOpacity:
          n && n.shouldPreserveFollowOpacity
            ? n.shouldPreserveFollowOpacity(t)
            : void 0,
      });
    }
    isLead() {
      let e = this.getStack();
      return !e || e.lead === this;
    }
    getLead() {
      let { layoutId: e } = this.options;
      return (e && this.getStack()?.lead) || this;
    }
    getPrevLead() {
      let { layoutId: e } = this.options;
      return e ? this.getStack()?.prevLead : void 0;
    }
    getStack() {
      let { layoutId: e } = this.options;
      if (e) return this.root.sharedNodes.get(e);
    }
    promote({ needsReset: e, transition: t, preserveFollowOpacity: n } = {}) {
      let r = this.getStack();
      r && r.promote(this, n),
        e && ((this.projectionDelta = void 0), (this.needsReset = !0)),
        t && this.setOptions({ transition: t });
    }
    relegate() {
      let e = this.getStack();
      return e ? e.relegate(this) : !1;
    }
    resetSkewAndRotation() {
      let { visualElement: e } = this.options;
      if (!e) return;
      let t = !1,
        { latestValues: n } = e;
      if (
        ((n.z ||
          n.rotate ||
          n.rotateX ||
          n.rotateY ||
          n.rotateZ ||
          n.skewX ||
          n.skewY) &&
          (t = !0),
        !t)
      )
        return;
      let r = {};
      n.z && Js(`z`, e, r, this.animationValues);
      for (let t = 0; t < Gs.length; t++)
        Js(`rotate${Gs[t]}`, e, r, this.animationValues),
          Js(`skew${Gs[t]}`, e, r, this.animationValues);
      e.render();
      for (let t in r)
        e.setStaticValue(t, r[t]),
          this.animationValues && (this.animationValues[t] = r[t]);
      e.scheduleRender();
    }
    applyProjectionStyles(e, t) {
      if (!this.instance || this.isSVG) return;
      if (!this.isVisible) {
        e.visibility = `hidden`;
        return;
      }
      let n = this.getTransformTemplate();
      if (this.needsReset) {
        (this.needsReset = !1),
          (e.visibility = ``),
          (e.opacity = ``),
          (e.pointerEvents = Bs(t?.pointerEvents) || ``),
          (e.transform = n ? n(this.latestValues, ``) : `none`);
        return;
      }
      let r = this.getLead();
      if (!this.projectionDelta || !this.layout || !r.target) {
        this.options.layoutId &&
          ((e.opacity =
            this.latestValues.opacity === void 0
              ? 1
              : this.latestValues.opacity),
          (e.pointerEvents = Bs(t?.pointerEvents) || ``)),
          this.hasProjected &&
            !da(this.latestValues) &&
            ((e.transform = n ? n({}, ``) : `none`), (this.hasProjected = !1));
        return;
      }
      e.visibility = ``;
      let i = r.animationValues || r.latestValues;
      this.applyTransformsToTarget();
      let a = Ds(this.projectionDeltaWithTransform, this.treeScale, i);
      n && (a = n(i, a)), (e.transform = a);
      let { x: o, y: s } = this.projectionDelta;
      (e.transformOrigin = `${o.origin * 100}% ${s.origin * 100}% 0`),
        (e.opacity = r.animationValues
          ? r === this
            ? i.opacity ?? this.latestValues.opacity ?? 1
            : this.preserveOpacity
            ? this.latestValues.opacity
            : i.opacityExit
          : r === this
          ? i.opacity === void 0
            ? ``
            : i.opacity
          : i.opacityExit === void 0
          ? 0
          : i.opacityExit);
      for (let t in Fo) {
        if (i[t] === void 0) continue;
        let { correct: n, applyTo: o, isCSSVariable: s } = Fo[t],
          c = a === `none` ? i[t] : n(i[t], r);
        if (o) {
          let t = o.length;
          for (let n = 0; n < t; n++) e[o[n]] = c;
        } else
          s ? (this.options.visualElement.renderState.vars[t] = c) : (e[t] = c);
      }
      this.options.layoutId &&
        (e.pointerEvents = r === this ? Bs(t?.pointerEvents) || `` : `none`);
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = void 0;
    }
    resetTree() {
      this.root.nodes.forEach((e) => e.currentAnimation?.stop()),
        this.root.nodes.forEach(nc),
        this.root.sharedNodes.clear();
    }
  };
}
function Zs(e) {
  e.updateLayout();
}
function Qs(e) {
  let t = e.resumeFrom?.snapshot || e.snapshot;
  if (e.isLead() && e.layout && t && e.hasListeners(`didUpdate`)) {
    let { layoutBox: n, measuredBox: r } = e.layout,
      { animationType: i } = e.options,
      a = t.source !== e.layout.source;
    if (i === `size`)
      Cs((e) => {
        let r = a ? t.measuredBox[e] : t.layoutBox[e],
          i = ts(r);
        (r.min = n[e].min), (r.max = r.min + i);
      });
    else if (i === `x` || i === `y`) {
      let e = i === `x` ? `y` : `x`;
      Jo(a ? t.measuredBox[e] : t.layoutBox[e], n[e]);
    } else
      Sc(i, t.layoutBox, n) &&
        Cs((r) => {
          let i = a ? t.measuredBox[r] : t.layoutBox[r],
            o = ts(n[r]);
          (i.max = i.min + o),
            e.relativeTarget &&
              !e.currentAnimation &&
              ((e.isProjectionDirty = !0),
              (e.relativeTarget[r].max = e.relativeTarget[r].min + o));
        });
    let o = fo();
    is(o, n, t.layoutBox);
    let s = fo();
    a ? is(s, e.applyTransform(r, !0), t.measuredBox) : is(s, n, t.layoutBox);
    let c = !gs(o),
      l = !1;
    if (!e.resumeFrom) {
      let r = e.getClosestProjectingParent();
      if (r && !r.resumeFrom) {
        let { snapshot: i, layout: a } = r;
        if (i && a) {
          let o = e.options.layoutAnchor || void 0,
            s = mo();
          cs(s, t.layoutBox, i.layoutBox, o);
          let c = mo();
          cs(c, n, a.layoutBox, o),
            bs(s, c) || (l = !0),
            r.options.layoutRoot &&
              ((e.relativeTarget = c),
              (e.relativeTargetOrigin = s),
              (e.relativeParent = r));
        }
      }
    }
    e.notifyListeners(`didUpdate`, {
      layout: n,
      snapshot: t,
      delta: s,
      layoutDelta: o,
      hasLayoutChanged: c,
      hasRelativeLayoutChanged: l,
    });
  } else if (e.isLead()) {
    let { onExitComplete: t } = e.options;
    t && t();
  }
  e.options.transition = void 0;
}
function $s(e) {
  so.value && Ws.nodes++,
    e.parent &&
      (e.isProjecting() || (e.isProjectionDirty = e.parent.isProjectionDirty),
      (e.isSharedProjectionDirty ||= !!(
        e.isProjectionDirty ||
        e.parent.isProjectionDirty ||
        e.parent.isSharedProjectionDirty
      )),
      (e.isTransformDirty ||= e.parent.isTransformDirty));
}
function ec(e) {
  e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = !1;
}
function tc(e) {
  e.clearSnapshot();
}
function nc(e) {
  e.clearMeasurements();
}
function rc(e) {
  (e.isLayoutDirty = !0), e.updateLayout();
}
function ic(e) {
  e.isLayoutDirty = !1;
}
function ac(e) {
  e.isAnimationBlocked &&
    e.layout &&
    !e.isLayoutDirty &&
    ((e.snapshot = e.layout), (e.isLayoutDirty = !0));
}
function oc(e) {
  e.relativeTarget &&
    e.relativeParent?.isLayoutDirty &&
    (e.currentAnimation
      ? (e.isLayoutDirty = !0)
      : ((e.targetDelta = void 0), e.removeRelativeTarget()));
}
function sc(e) {
  let { visualElement: t } = e.options;
  t && t.getProps().onBeforeLayoutMeasure && t.notify(`BeforeLayoutMeasure`),
    e.resetTransform();
}
function cc(e) {
  e.finishAnimation(),
    (e.targetDelta = e.relativeTarget = e.target = void 0),
    (e.isProjectionDirty = !0);
}
function lc(e) {
  e.resolveTargetDelta();
}
function uc(e) {
  e.calcProjection();
}
function dc(e) {
  e.resetSkewAndRotation();
}
function fc(e) {
  e.removeLeadSnapshot();
}
function pc(e, t, n) {
  (e.translate = M(t.translate, 0, n)),
    (e.scale = M(t.scale, 1, n)),
    (e.origin = t.origin),
    (e.originPoint = t.originPoint);
}
function mc(e, t, n, r) {
  (e.min = M(t.min, n.min, r)), (e.max = M(t.max, n.max, r));
}
function hc(e, t, n, r) {
  mc(e.x, t.x, n.x, r), mc(e.y, t.y, n.y, r);
}
function gc(e) {
  return e.animationValues && e.animationValues.opacityExit !== void 0;
}
var _c = { duration: 0.45, ease: [0.4, 0, 0.1, 1] },
  vc = (e) =>
    typeof navigator < `u` &&
    navigator.userAgent &&
    navigator.userAgent.toLowerCase().includes(e),
  yc = vc(`applewebkit/`) && !vc(`chrome/`) ? Math.round : ce;
function bc(e) {
  (e.min = yc(e.min)), (e.max = yc(e.max));
}
function xc(e) {
  bc(e.x), bc(e.y);
}
function Sc(e, t, n) {
  return (
    e === `position` || (e === `preserve-aspect` && !ns(xs(t), xs(n), 0.2))
  );
}
function Cc(e) {
  return e !== e.root && e.scroll?.wasRoot;
}
var wc = Xs({
    attachResizeListener: (e, t) => Is(e, `resize`, t),
    measureScroll: () => ({
      x: document.documentElement.scrollLeft || document.body?.scrollLeft || 0,
      y: document.documentElement.scrollTop || document.body?.scrollTop || 0,
    }),
    checkIsScrollRoot: () => !0,
  }),
  Tc = { current: void 0 },
  Ec = Xs({
    measureScroll: (e) => ({ x: e.scrollLeft, y: e.scrollTop }),
    defaultParent: () => {
      if (!Tc.current) {
        let e = new wc({});
        e.mount(window), e.setOptions({ layoutScroll: !0 }), (Tc.current = e);
      }
      return Tc.current;
    },
    resetTransform: (e, t) => {
      e.style.transform = t === void 0 ? `none` : t;
    },
    checkIsScrollRoot: (e) => window.getComputedStyle(e).position === `fixed`,
  }),
  Dc = (0, _.createContext)({
    transformPagePoint: (e) => e,
    isStatic: !1,
    reducedMotion: `never`,
  });
function Oc(e, t) {
  if (typeof e == `function`) return e(t);
  e != null && (e.current = t);
}
function kc(...e) {
  return (t) => {
    let n = !1,
      r = e.map((e) => {
        let r = Oc(e, t);
        return !n && typeof r == `function` && (n = !0), r;
      });
    if (n)
      return () => {
        for (let t = 0; t < r.length; t++) {
          let n = r[t];
          typeof n == `function` ? n() : Oc(e[t], null);
        }
      };
  };
}
function Ac(...e) {
  return _.useCallback(kc(...e), e);
}
var B = b(),
  jc = class extends _.Component {
    getSnapshotBeforeUpdate(e) {
      let t = this.props.childRef.current;
      if (
        Yi(t) &&
        e.isPresent &&
        !this.props.isPresent &&
        this.props.pop !== !1
      ) {
        let e = t.offsetParent,
          n = (Yi(e) && e.offsetWidth) || 0,
          r = (Yi(e) && e.offsetHeight) || 0,
          i = getComputedStyle(t),
          a = this.props.sizeRef.current;
        (a.height = parseFloat(i.height)),
          (a.width = parseFloat(i.width)),
          (a.top = t.offsetTop),
          (a.left = t.offsetLeft),
          (a.right = n - a.width - a.left),
          (a.bottom = r - a.height - a.top),
          (a.direction = i.direction);
      }
      return null;
    }
    componentDidUpdate() {}
    render() {
      return this.props.children;
    }
  };
function Mc({
  children: e,
  isPresent: t,
  anchorX: n,
  anchorY: r,
  root: i,
  pop: a,
}) {
  let o = (0, _.useId)(),
    s = (0, _.useRef)(null),
    c = (0, _.useRef)({
      width: 0,
      height: 0,
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      direction: `ltr`,
    }),
    { nonce: l } = (0, _.useContext)(Dc),
    u = Ac(s, a === !1 ? void 0 : e.props?.ref ?? e?.ref);
  return (
    (0, _.useInsertionEffect)(() => {
      let {
        width: e,
        height: u,
        top: d,
        left: f,
        right: p,
        bottom: m,
        direction: h,
      } = c.current;
      if (t || a === !1 || !s.current || !e || !u) return;
      let g = h === `rtl`,
        _ =
          n === `left`
            ? g
              ? `right: ${p}`
              : `left: ${f}`
            : g
            ? `left: ${f}`
            : `right: ${p}`,
        v = r === `bottom` ? `bottom: ${m}` : `top: ${d}`;
      s.current.dataset.motionPopId = o;
      let y = document.createElement(`style`);
      l && (y.nonce = l);
      let b = i ?? document.head;
      return (
        b.appendChild(y),
        y.sheet &&
          y.sheet.insertRule(`
          [data-motion-pop-id="${o}"] {
            position: absolute !important;
            width: ${e}px !important;
            height: ${u}px !important;
            ${_}px !important;
            ${v}px !important;
          }
        `),
        () => {
          s.current?.removeAttribute(`data-motion-pop-id`),
            b.contains(y) && b.removeChild(y);
        }
      );
    }, [t]),
    (0, B.jsx)(jc, {
      isPresent: t,
      childRef: s,
      sizeRef: c,
      pop: a,
      children: a === !1 ? e : _.cloneElement(e, { ref: u }),
    })
  );
}
var Nc = ({
  children: e,
  initial: t,
  isPresent: n,
  onExitComplete: r,
  custom: i,
  presenceAffectsLayout: a,
  mode: o,
  anchorX: s,
  anchorY: c,
  root: l,
}) => {
  let u = S(Pc),
    d = (0, _.useId)(),
    f = (0, _.useRef)(n),
    p = (0, _.useRef)(r);
  ee(() => {
    (f.current = n), (p.current = r);
  });
  let m = !0,
    h = (0, _.useMemo)(
      () => (
        (m = !1),
        {
          id: d,
          initial: t,
          isPresent: n,
          custom: i,
          onExitComplete: (e) => {
            u.set(e, !0);
            for (let e of u.values()) if (!e) return;
            r && r();
          },
          register: (e) => (
            u.set(e, !1),
            () => {
              u.delete(e), !f.current && !u.size && p.current?.();
            }
          ),
        }
      ),
      [n, u, r]
    );
  return (
    a && m && (h = { ...h }),
    (0, _.useMemo)(() => {
      u.forEach((e, t) => u.set(t, !1));
    }, [n]),
    _.useEffect(() => {
      !n && !u.size && r && r();
    }, [n]),
    (e = (0, B.jsx)(Mc, {
      pop: o === `popLayout`,
      isPresent: n,
      anchorX: s,
      anchorY: c,
      root: l,
      children: e,
    })),
    (0, B.jsx)(te.Provider, { value: h, children: e })
  );
};
function Pc() {
  return new Map();
}
function Fc(e = !0) {
  let t = (0, _.useContext)(te);
  if (t === null) return [!0, null];
  let { isPresent: n, onExitComplete: r, register: i } = t,
    a = (0, _.useId)();
  (0, _.useEffect)(() => {
    if (e) return i(a);
  }, [e]);
  let o = (0, _.useCallback)(() => e && r && r(a), [a, r, e]);
  return !n && r ? [!1, o] : [!0];
}
var V = (e) => e.key || ``;
function Ic(e) {
  let t = [];
  return (
    _.Children.forEach(e, (e) => {
      (0, _.isValidElement)(e) && t.push(e);
    }),
    t
  );
}
var Lc = ({
    children: e,
    custom: t,
    initial: n = !0,
    onExitComplete: r,
    presenceAffectsLayout: i = !0,
    mode: a = `sync`,
    propagate: o = !1,
    anchorX: s = `left`,
    anchorY: c = `top`,
    root: l,
  }) => {
    let [u, d] = Fc(o),
      f = (0, _.useMemo)(() => Ic(e), [e]),
      p = o && !u ? [] : f.map(V),
      m = (0, _.useRef)(!0),
      h = S(() => new Map()),
      g = (0, _.useRef)(new Set()),
      [v, y] = (0, _.useState)(f),
      [b, te] = (0, _.useState)(f);
    ee(() => {
      o && !u && !b.length && d?.();
    }, [u, o, b.length, d]),
      ee(() => {
        m.current = !1;
        for (let e = 0; e < b.length; e++) {
          let t = V(b[e]);
          p.includes(t)
            ? (h.delete(t), g.current.delete(t))
            : h.get(t) !== !0 && h.set(t, !1);
        }
      }, [b, p.length, p.join(`-`)]);
    let C = [];
    if (f !== v) {
      let e = [...f],
        t = 0;
      for (let n of b) {
        let r = p.indexOf(V(n));
        r === -1 ? (e.splice(t++, 0, n), C.push(n)) : (t = r + C.length + 1);
      }
      return (
        C.every((e) => h.get(V(e))) ? (e = f) : a === `wait` && (e = C),
        te(Ic(e)),
        y(f),
        null
      );
    }
    let { forceRender: ne } = (0, _.useContext)(x);
    return (0, B.jsx)(B.Fragment, {
      children: b.map((e) => {
        let _ = V(e),
          v = o && !u ? !1 : f === b || p.includes(_);
        return (0, B.jsx)(
          Nc,
          {
            isPresent: v,
            initial: !m.current || n ? void 0 : !1,
            custom: t,
            presenceAffectsLayout: i,
            mode: a,
            root: l,
            onExitComplete: v
              ? void 0
              : () => {
                  if (g.current.has(_)) return;
                  if (h.has(_)) g.current.add(_), h.set(_, !0);
                  else return;
                  let e = !0;
                  h.forEach((t) => {
                    t || (e = !1);
                  }),
                    e && (ne?.(), y([]), o && d?.(), r && r());
                },
            anchorX: s,
            anchorY: c,
            children: e,
          },
          _
        );
      }),
    });
  },
  Rc = (0, _.createContext)({ strict: !1 }),
  zc = {
    animation: [
      `animate`,
      `variants`,
      `whileHover`,
      `whileTap`,
      `exit`,
      `whileInView`,
      `whileFocus`,
      `whileDrag`,
    ],
    exit: [`exit`],
    drag: [`drag`, `dragControls`],
    focus: [`whileFocus`],
    hover: [`whileHover`, `onHoverStart`, `onHoverEnd`],
    tap: [`whileTap`, `onTap`, `onTapStart`, `onTapCancel`],
    pan: [`onPan`, `onPanStart`, `onPanSessionStart`, `onPanEnd`],
    inView: [`whileInView`, `onViewportEnter`, `onViewportLeave`],
    layout: [`layout`, `layoutId`],
  },
  Bc = !1;
function Vc() {
  if (Bc) return;
  let e = {};
  for (let t in zc) e[t] = { isEnabled: (e) => zc[t].some((t) => !!e[t]) };
  ko(e), (Bc = !0);
}
function Hc() {
  return Vc(), Ao();
}
function Uc(e) {
  let t = Hc();
  for (let n in e) t[n] = { ...t[n], ...e[n] };
  ko(t);
}
var Wc = (0, _.createContext)({});
function Gc(e, t) {
  if (bo(e)) {
    let { initial: t, animate: n } = e;
    return {
      initial: t === !1 || _o(t) ? t : void 0,
      animate: _o(n) ? n : void 0,
    };
  }
  return e.inherit === !1 ? {} : t;
}
function Kc(e) {
  let { initial: t, animate: n } = Gc(e, (0, _.useContext)(Wc));
  return (0, _.useMemo)(() => ({ initial: t, animate: n }), [qc(t), qc(n)]);
}
function qc(e) {
  return Array.isArray(e) ? e.join(` `) : e;
}
var Jc = () => ({ style: {}, transform: {}, transformOrigin: {}, vars: {} });
function Yc(e, t, n) {
  for (let r in t) !ki(t[r]) && !Io(r, n) && (e[r] = t[r]);
}
function Xc({ transformTemplate: e }, t) {
  return (0, _.useMemo)(() => {
    let n = Jc();
    return na(n, t, e), Object.assign({}, n.vars, n.style);
  }, [t]);
}
function Zc(e, t) {
  let n = e.style || {},
    r = {};
  return Yc(r, n, e), Object.assign(r, Xc(e, t)), r;
}
function Qc(e, t) {
  let n = {},
    r = Zc(e, t);
  return (
    e.drag &&
      e.dragListener !== !1 &&
      ((n.draggable = !1),
      (r.userSelect = r.WebkitUserSelect = r.WebkitTouchCallout = `none`),
      (r.touchAction =
        e.drag === !0 ? `none` : `pan-${e.drag === `x` ? `y` : `x`}`)),
    e.tabIndex === void 0 &&
      (e.onTap || e.onTapStart || e.whileTap) &&
      (n.tabIndex = 0),
    (n.style = r),
    n
  );
}
var $c = () => ({ ...Jc(), attrs: {} });
function el(e, t, n, r) {
  let i = (0, _.useMemo)(() => {
    let n = $c();
    return (
      sa(n, t, Vo(r), e.transformTemplate, e.style),
      { ...n.attrs, style: { ...n.style } }
    );
  }, [t]);
  if (e.style) {
    let t = {};
    Yc(t, e.style, e), (i.style = { ...t, ...i.style });
  }
  return i;
}
var tl = new Set(
  `animate.exit.variants.initial.style.values.transition.transformTemplate.custom.inherit.onBeforeLayoutMeasure.onAnimationStart.onAnimationComplete.onUpdate.onDragStart.onDrag.onDragEnd.onMeasureDragConstraints.onDirectionLock.onDragTransitionEnd._dragX._dragY.onHoverStart.onHoverEnd.onViewportEnter.onViewportLeave.globalTapTarget.propagate.ignoreStrict.viewport`.split(
    `.`
  )
);
function nl(e) {
  return (
    e.startsWith(`while`) ||
    (e.startsWith(`drag`) && e !== `draggable`) ||
    e.startsWith(`layout`) ||
    e.startsWith(`onTap`) ||
    e.startsWith(`onPan`) ||
    e.startsWith(`onLayout`) ||
    tl.has(e)
  );
}
function rl(e, t) {
  return e.startsWith(`on`) ? !nl(e) : t?.(e) ?? !nl(e);
}
function il(e, t, n, r) {
  let i = {};
  for (let a in e)
    (a === `values` && typeof e.values == `object`) ||
      ki(e[a]) ||
      ((rl(a, r) ||
        (n === !0 && nl(a)) ||
        (!t && !nl(a)) ||
        (e.draggable && a.startsWith(`onDrag`))) &&
        (i[a] = e[a]));
  return i;
}
var al = [
  `animate`,
  `circle`,
  `defs`,
  `desc`,
  `ellipse`,
  `g`,
  `image`,
  `line`,
  `filter`,
  `marker`,
  `mask`,
  `metadata`,
  `path`,
  `pattern`,
  `polygon`,
  `polyline`,
  `rect`,
  `stop`,
  `switch`,
  `symbol`,
  `svg`,
  `text`,
  `tspan`,
  `use`,
  `view`,
];
function ol(e) {
  return typeof e != `string` || e.includes(`-`)
    ? !1
    : !!(al.indexOf(e) > -1 || /[A-Z]/u.test(e));
}
function sl(e, t, n, { latestValues: r }, i, a = !1, o, s) {
  let c = (o ?? ol(e) ? el : Qc)(t, r, i, e),
    l = il(t, typeof e == `string`, a, s),
    u = e === _.Fragment ? {} : { ...l, ...c, ref: n },
    { children: d } = t,
    f = (0, _.useMemo)(() => (ki(d) ? d.get() : d), [d]);
  return (0, _.createElement)(e, { ...u, children: f });
}
function cl({ scrapeMotionValuesFromProps: e, createRenderState: t }, n, r, i) {
  return { latestValues: ll(n, r, i, e), renderState: t() };
}
function ll(e, t, n, r) {
  let i = {},
    a = r(e, {});
  for (let e in a) i[e] = Bs(a[e]);
  let { initial: o, animate: s } = e,
    c = bo(e),
    l = xo(e);
  t &&
    l &&
    !c &&
    e.inherit !== !1 &&
    (o === void 0 && (o = t.initial), s === void 0 && (s = t.animate));
  let u = n ? n.initial === !1 : !1;
  u ||= o === !1;
  let d = u ? s : o;
  if (d && typeof d != `boolean` && !go(d)) {
    let t = Array.isArray(d) ? d : [d];
    for (let n = 0; n < t.length; n++) {
      let r = xi(e, t[n]);
      if (r) {
        let { transitionEnd: e, transition: t, ...n } = r;
        for (let e in n) {
          let t = n[e];
          if (Array.isArray(t)) {
            let e = u ? t.length - 1 : 0;
            t = t[e];
          }
          t !== null && (i[e] = t);
        }
        for (let t in e) i[t] = e[t];
      }
    }
  }
  return i;
}
var ul = (e) => (t, n) => {
    let r = (0, _.useContext)(Wc),
      i = (0, _.useContext)(te),
      a = () => cl(e, t, r, i);
    return n ? a() : S(a);
  },
  dl = ul({ scrapeMotionValuesFromProps: Lo, createRenderState: Jc }),
  fl = ul({ scrapeMotionValuesFromProps: Uo, createRenderState: $c }),
  pl = Symbol.for(`motionComponentSymbol`);
function ml(e, t, n) {
  let r = (0, _.useRef)(n);
  (0, _.useInsertionEffect)(() => {
    r.current = n;
  });
  let i = (0, _.useRef)(null);
  return (0, _.useCallback)(
    (n) => {
      n && e.onMount?.(n), t && (n ? t.mount(n) : t.unmount());
      let a = r.current;
      if (typeof a == `function`) {
        if (n) {
          let e = a(n);
          typeof e == `function` && (i.current = e);
        } else i.current ? (i.current(), (i.current = null)) : a(n);
      } else a && (a.current = n);
    },
    [t]
  );
}
var hl = (0, _.createContext)({});
function gl(e) {
  return (
    e &&
    typeof e == `object` &&
    Object.prototype.hasOwnProperty.call(e, `current`)
  );
}
function _l(e, t, n, r, i, a) {
  let { visualElement: o } = (0, _.useContext)(Wc),
    s = (0, _.useContext)(Rc),
    c = (0, _.useContext)(te),
    l = (0, _.useContext)(Dc),
    u = l.reducedMotion,
    d = l.skipAnimations,
    f = (0, _.useRef)(null),
    p = (0, _.useRef)(!1);
  (r ||= s.renderer),
    !f.current &&
      r &&
      ((f.current = r(e, {
        visualState: t,
        parent: o,
        props: n,
        presenceContext: c,
        blockInitialAnimation: c ? c.initial === !1 : !1,
        reducedMotionConfig: u,
        skipAnimations: d,
        isSVG: a,
      })),
      p.current && f.current && (f.current.manuallyAnimateOnMount = !0));
  let m = f.current,
    h = (0, _.useContext)(hl);
  m &&
    !m.projection &&
    i &&
    (m.type === `html` || m.type === `svg`) &&
    vl(f.current, n, i, h);
  let g = (0, _.useRef)(!1);
  (0, _.useInsertionEffect)(() => {
    m && g.current && m.update(n, c);
  });
  let v = n[Ni],
    y = (0, _.useRef)(
      !!v &&
        typeof window < `u` &&
        !window.MotionHandoffIsComplete?.(v) &&
        window.MotionHasOptimisedAnimation?.(v)
    );
  return (
    ee(() => {
      p.current &&
        m &&
        (m.animationState?.animateChanges(), (m.enteringChildren = void 0));
    }, []),
    ee(() => {
      (p.current = !0),
        m &&
          ((g.current = !0),
          (window.MotionIsMounted = !0),
          m.updateFeatures(),
          m.scheduleRenderMicrotask(),
          y.current && m.animationState && m.animationState.animateChanges());
    }),
    (0, _.useEffect)(() => {
      m &&
        (!y.current && m.animationState && m.animationState.animateChanges(),
        (y.current &&=
          (queueMicrotask(() => {
            window.MotionHandoffMarkAsComplete?.(v);
          }),
          !1)),
        (m.enteringChildren = void 0));
    }),
    m
  );
}
function vl(e, t, n, r) {
  let {
    layoutId: i,
    layout: a,
    drag: o,
    dragConstraints: s,
    layoutScroll: c,
    layoutRoot: l,
    layoutAnchor: u,
    layoutCrossfade: d,
  } = t;
  (e.projection = new n(
    e.latestValues,
    t[`data-framer-portal-id`] ? void 0 : yl(e.parent)
  )),
    e.projection.setOptions({
      layoutId: i,
      layout: a,
      alwaysMeasureLayout: !!o || (s && gl(s)),
      visualElement: e,
      animationType: typeof a == `string` ? a : `both`,
      initialPromotionConfig: r,
      crossfade: d,
      layoutScroll: c,
      layoutRoot: l,
      layoutAnchor: u,
    });
}
function yl(e) {
  if (e) return e.options.allowProjection === !1 ? yl(e.parent) : e.projection;
}
function H(e, { forwardMotionProps: t = !1, type: n } = {}, r, i) {
  r && Uc(r);
  let a = n ? n === `svg` : ol(e),
    o = a ? fl : dl;
  function s(n, s) {
    let c,
      l = { ...(0, _.useContext)(Dc), ...n, layoutId: bl(n) },
      { isStatic: u, isValidProp: d } = l,
      f = Kc(n),
      p = o(n, u);
    if (!u && typeof window < `u`) {
      xl(l, r);
      let t = Sl(l);
      (c = t.MeasureLayout),
        (f.visualElement = _l(e, p, l, i, t.ProjectionNode, a));
    }
    return (0, B.jsxs)(Wc.Provider, {
      value: f,
      children: [
        c && f.visualElement
          ? (0, B.jsx)(c, { visualElement: f.visualElement, ...l })
          : null,
        sl(e, n, ml(p, f.visualElement, s), p, u, t, a, d),
      ],
    });
  }
  s.displayName = `motion.${
    typeof e == `string` ? e : `create(${e.displayName ?? e.name ?? ``})`
  }`;
  let c = (0, _.forwardRef)(s);
  return (c[pl] = e), c;
}
function bl({ layoutId: e }) {
  let t = (0, _.useContext)(x).id;
  return t && e !== void 0 ? t + `-` + e : e;
}
function xl(e, t) {
  (0, _.useContext)(Rc).strict;
}
function Sl(e) {
  let { drag: t, layout: n } = Hc();
  if (!t && !n) return {};
  let r = { ...t, ...n };
  return {
    MeasureLayout:
      t?.isEnabled(e) || n?.isEnabled(e) ? r.MeasureLayout : void 0,
    ProjectionNode: r.ProjectionNode,
  };
}
function Cl(e, t) {
  if (typeof Proxy > `u`) return H;
  let n = new Map(),
    r = (n, r) => H(n, r, e, t);
  return new Proxy((e, t) => r(e, t), {
    get: (i, a) =>
      a === `create` ? r : (n.has(a) || n.set(a, H(a, void 0, e, t)), n.get(a)),
  });
}
var wl = (e, t) =>
    t.isSVG ?? ol(e)
      ? new Wo(t)
      : new zo(t, { allowProjection: e !== _.Fragment }),
  Tl = class extends No {
    constructor(e) {
      super(e), (e.animationState ||= z(e));
    }
    updateAnimationControlsSubscription() {
      let { animate: e } = this.node.getProps();
      go(e) && (this.unmountControls = e.subscribe(this.node));
    }
    mount() {
      this.updateAnimationControlsSubscription();
    }
    update() {
      let { animate: e } = this.node.getProps(),
        { animate: t } = this.node.prevProps || {};
      e !== t && this.updateAnimationControlsSubscription();
    }
    unmount() {
      this.node.animationState.reset(), this.unmountControls?.();
    }
  },
  El = 0,
  Dl = {
    animation: { Feature: Tl },
    exit: {
      Feature: class extends No {
        constructor() {
          super(...arguments), (this.id = El++);
        }
        update() {
          let {
            presenceContext: e,
            prevPresenceContext: t,
            animationState: n,
          } = this.node;
          if (!e || !n) return;
          let { isPresent: r, onExitComplete: i } = e,
            a = t?.isPresent;
          if (r === a) return;
          if (r && a === !1) {
            if (this.exit === !0) {
              let { initial: e } = this.node.getProps();
              if (e && !Array.isArray(e)) {
                let {
                  transition: t,
                  transitionEnd: n,
                  ...r
                } = Si(this.node, e) || {};
                for (let e in r) this.node.getValue(e)?.jump(r[e]);
              }
              (this.node.blockInitialAnimation = !1),
                n.reset(),
                n.animateChanges();
            } else n.setActive(`exit`, !1);
            this.exit = void 0;
            return;
          }
          let o = (this.exit = n.setActive(`exit`, !r));
          i &&
            !r &&
            o.then(() => {
              this.exit === o && ((this.exit = !0), i(this.id));
            });
        }
        mount() {
          let { register: e, onExitComplete: t } =
            this.node.presenceContext || {};
          t && t(this.id), e && (this.unmount = e(this.id));
        }
        unmount() {}
      },
    },
  };
function Ol(e) {
  return { point: { x: e.pageX, y: e.pageY } };
}
var kl = (e) => (t) => Fa(t) && e(t, Ol(t));
function Al(e, t, n, r) {
  return Is(e, t, kl(n), r);
}
var jl = ({ current: e }) => (e ? e.ownerDocument.defaultView : null),
  Ml = (e, t) => Math.abs(e - t);
function Nl(e, t) {
  let n = Ml(e.x, t.x),
    r = Ml(e.y, t.y);
  return Math.sqrt(n ** 2 + r ** 2);
}
var Pl = new Set([`auto`, `scroll`]),
  Fl = class {
    constructor(
      e,
      t,
      {
        transformPagePoint: n,
        contextWindow: r = window,
        dragSnapToOrigin: i = !1,
        distanceThreshold: a = 3,
        element: o,
      } = {}
    ) {
      if (
        ((this.startEvent = null),
        (this.lastMoveEvent = null),
        (this.lastMoveEventInfo = null),
        (this.lastRawMoveEventInfo = null),
        (this.handlers = {}),
        (this.contextWindow = window),
        (this.scrollPositions = new Map()),
        (this.removeScrollListeners = null),
        (this.onElementScroll = (e) => {
          this.handleScroll(e.target);
        }),
        (this.onWindowScroll = () => {
          this.handleScroll(window);
        }),
        (this.updatePoint = () => {
          if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
          (this.hasPendingMove = !1),
            this.lastRawMoveEventInfo &&
              (this.lastMoveEventInfo = Il(
                this.lastRawMoveEventInfo,
                this.transformPagePoint
              ));
          let e = Rl(this.lastMoveEventInfo, this.history),
            t = this.startEvent !== null,
            n = Nl(e.offset, { x: 0, y: 0 }) >= this.distanceThreshold;
          if (!t && !n) return;
          let { point: r } = e;
          this.history.push({ ...r, timestamp: Pe.now() });
          let { onStart: i, onMove: a } = this.handlers;
          t ||
            (i && i(this.lastMoveEvent, e),
            (this.startEvent = this.lastMoveEvent)),
            a && a(this.lastMoveEvent, e);
        }),
        (this.handlePointerMove = (e, t) => {
          (this.lastMoveEvent = e),
            (this.lastRawMoveEventInfo = t),
            (this.lastMoveEventInfo = Il(t, this.transformPagePoint)),
            (this.hasPendingMove = !0),
            N.update(this.updatePoint, !0);
        }),
        (this.handlePointerUp = (e, t) => {
          this.hasPendingMove && this.updatePoint(), this.end();
          let { onEnd: n, onSessionEnd: r, resumeAnimation: i } = this.handlers;
          if (
            ((this.dragSnapToOrigin || !this.startEvent) && i && i(),
            !(this.lastMoveEvent && this.lastMoveEventInfo))
          )
            return;
          let a = Rl(
            e.type === `pointercancel`
              ? this.lastMoveEventInfo
              : Il(t, this.transformPagePoint),
            this.history
          );
          this.startEvent && n && n(e, a), r && r(e, a);
        }),
        !Fa(e))
      )
        return;
      (this.dragSnapToOrigin = i),
        (this.handlers = t),
        (this.transformPagePoint = n),
        (this.distanceThreshold = a),
        (this.contextWindow = r || window);
      let s = Il(Ol(e), this.transformPagePoint),
        { point: c } = s,
        { timestamp: l } = A;
      this.history = [{ ...c, timestamp: l }];
      let { onSessionStart: u } = t;
      u && u(e, Rl(s, this.history));
      let d = { passive: !0, capture: !0 };
      (this.removeListeners = le(
        Al(this.contextWindow, `pointermove`, this.handlePointerMove, d),
        Al(this.contextWindow, `pointerup`, this.handlePointerUp, d),
        Al(this.contextWindow, `pointercancel`, this.handlePointerUp, d)
      )),
        o && this.startScrollTracking(o);
    }
    startScrollTracking(e) {
      let t = e.parentElement;
      for (; t; ) {
        let e = getComputedStyle(t);
        (Pl.has(e.overflowX) || Pl.has(e.overflowY)) &&
          this.scrollPositions.set(t, { x: t.scrollLeft, y: t.scrollTop }),
          (t = t.parentElement);
      }
      this.scrollPositions.set(window, {
        x: window.scrollX,
        y: window.scrollY,
      }),
        window.addEventListener(`scroll`, this.onElementScroll, {
          capture: !0,
        }),
        window.addEventListener(`scroll`, this.onWindowScroll),
        (this.removeScrollListeners = () => {
          window.removeEventListener(`scroll`, this.onElementScroll, {
            capture: !0,
          }),
            window.removeEventListener(`scroll`, this.onWindowScroll);
        });
    }
    handleScroll(e) {
      let t = this.scrollPositions.get(e);
      if (!t) return;
      let n = e === window,
        r = n
          ? { x: window.scrollX, y: window.scrollY }
          : { x: e.scrollLeft, y: e.scrollTop },
        i = { x: r.x - t.x, y: r.y - t.y };
      (i.x !== 0 || i.y !== 0) &&
        (n
          ? this.lastMoveEventInfo &&
            ((this.lastMoveEventInfo.point.x += i.x),
            (this.lastMoveEventInfo.point.y += i.y))
          : this.history.length > 0 &&
            ((this.history[0].x -= i.x), (this.history[0].y -= i.y)),
        this.scrollPositions.set(e, r),
        N.update(this.updatePoint, !0));
    }
    updateHandlers(e) {
      this.handlers = e;
    }
    end() {
      this.removeListeners && this.removeListeners(),
        this.removeScrollListeners && this.removeScrollListeners(),
        this.scrollPositions.clear(),
        P(this.updatePoint);
    }
  };
function Il(e, t) {
  return t ? { point: t(e.point) } : e;
}
function Ll(e, t) {
  return { x: e.x - t.x, y: e.y - t.y };
}
function Rl({ point: e }, t) {
  return {
    point: e,
    delta: Ll(e, Bl(t)),
    offset: Ll(e, zl(t)),
    velocity: Vl(t, 0.1),
  };
}
function zl(e) {
  return e[0];
}
function Bl(e) {
  return e[e.length - 1];
}
function Vl(e, t) {
  if (e.length < 2) return { x: 0, y: 0 };
  let n = e.length - 1,
    r = null,
    i = Bl(e);
  for (; n >= 0 && ((r = e[n]), !(i.timestamp - r.timestamp > de(t))); ) n--;
  if (!r) return { x: 0, y: 0 };
  r === e[0] &&
    e.length > 2 &&
    i.timestamp - r.timestamp > de(t) * 2 &&
    (r = e[1]);
  let a = fe(i.timestamp - r.timestamp);
  if (a === 0) return { x: 0, y: 0 };
  let o = { x: (i.x - r.x) / a, y: (i.y - r.y) / a };
  return o.x === 1 / 0 && (o.x = 0), o.y === 1 / 0 && (o.y = 0), o;
}
function Hl(e, { min: t, max: n }, r) {
  return (
    t !== void 0 && e < t
      ? (e = r ? M(t, e, r.min) : Math.max(e, t))
      : n !== void 0 && e > n && (e = r ? M(n, e, r.max) : Math.min(e, n)),
    e
  );
}
function Ul(e, t, n) {
  return {
    min: t === void 0 ? void 0 : e.min + t,
    max: n === void 0 ? void 0 : e.max + n - (e.max - e.min),
  };
}
function Wl(e, { top: t, left: n, bottom: r, right: i }) {
  return { x: Ul(e.x, n, i), y: Ul(e.y, t, r) };
}
function Gl(e, t) {
  let n = t.min - e.min,
    r = t.max - e.max;
  return t.max - t.min < e.max - e.min && ([n, r] = [r, n]), { min: n, max: r };
}
function Kl(e, t) {
  return { x: Gl(e.x, t.x), y: Gl(e.y, t.y) };
}
function ql(e, t) {
  let n = 0.5,
    r = ts(e),
    i = ts(t);
  return (
    i > r
      ? (n = T(t.min, t.max - r, e.min))
      : r > i && (n = T(e.min, e.max - i, t.min)),
    w(0, 1, n)
  );
}
function Jl(e, t) {
  let n = {};
  return (
    t.min !== void 0 && (n.min = t.min - e.min),
    t.max !== void 0 && (n.max = t.max - e.min),
    n
  );
}
var Yl = 0.35;
function Xl(e = Yl) {
  return (
    e === !1 ? (e = 0) : e === !0 && (e = Yl),
    { x: Zl(e, `left`, `right`), y: Zl(e, `top`, `bottom`) }
  );
}
function Zl(e, t, n) {
  return { min: Ql(e, t), max: Ql(e, n) };
}
function Ql(e, t) {
  return typeof e == `number` ? e : e[t] || 0;
}
var $l = new WeakMap(),
  eu = class {
    constructor(e) {
      (this.openDragLock = null),
        (this.isDragging = !1),
        (this.currentDirection = null),
        (this.originPoint = { x: 0, y: 0 }),
        (this.constraints = !1),
        (this.hasMutatedConstraints = !1),
        (this.elastic = mo()),
        (this.latestPointerEvent = null),
        (this.latestPanInfo = null),
        (this.visualElement = e);
    }
    start(e, { snapToCursor: t = !1, distanceThreshold: n } = {}) {
      let { presenceContext: r } = this.visualElement;
      if (r && r.isPresent === !1) return;
      let i = (e) => {
          t && this.snapToCursor(e), this.stopAnimation();
        },
        a = (e, t) => {
          let { drag: n, dragPropagation: r, onDragStart: i } = this.getProps();
          if (
            n &&
            !r &&
            (this.openDragLock && this.openDragLock(),
            (this.openDragLock = Aa(n)),
            !this.openDragLock)
          )
            return;
          (this.latestPointerEvent = e),
            (this.latestPanInfo = t),
            (this.isDragging = !0),
            (this.currentDirection = null),
            this.resolveConstraints(),
            this.visualElement.projection &&
              ((this.visualElement.projection.isAnimationBlocked = !0),
              (this.visualElement.projection.target = void 0)),
            Cs((e) => {
              let t = this.getAxisMotionValue(e).get() || 0;
              if (rt.test(t)) {
                let { projection: n } = this.visualElement;
                if (n && n.layout) {
                  let r = n.layout.layoutBox[e];
                  r && (t = ts(r) * (parseFloat(t) / 100));
                }
              }
              this.originPoint[e] = t;
            }),
            i && N.update(() => i(e, t), !1, !0),
            ji(this.visualElement, `transform`);
          let { animationState: a } = this.visualElement;
          a && a.setActive(`whileDrag`, !0);
        },
        o = (e, t) => {
          (this.latestPointerEvent = e), (this.latestPanInfo = t);
          let {
            dragPropagation: n,
            dragDirectionLock: r,
            onDirectionLock: i,
            onDrag: a,
          } = this.getProps();
          if (!n && !this.openDragLock) return;
          let { offset: o } = t;
          r && this.currentDirection === null
            ? ((this.currentDirection = iu(o)),
              this.currentDirection !== null && i && i(this.currentDirection))
            : (this.updateAxis(`x`, t.point, o),
              this.updateAxis(`y`, t.point, o),
              this.visualElement.render(),
              a && N.update(() => a(e, t), !1, !0));
        },
        s = (e, t) => {
          (this.latestPointerEvent = e),
            (this.latestPanInfo = t),
            this.stop(e, t),
            (this.latestPointerEvent = null),
            (this.latestPanInfo = null);
        },
        c = () => {
          let { dragSnapToOrigin: e } = this.getProps();
          (e || this.constraints) && this.startAnimation({ x: 0, y: 0 });
        },
        { dragSnapToOrigin: l } = this.getProps();
      this.panSession = new Fl(
        e,
        {
          onSessionStart: i,
          onStart: a,
          onMove: o,
          onSessionEnd: s,
          resumeAnimation: c,
        },
        {
          transformPagePoint: this.visualElement.getTransformPagePoint(),
          dragSnapToOrigin: l,
          distanceThreshold: n,
          contextWindow: jl(this.visualElement),
          element: this.visualElement.current,
        }
      );
    }
    stop(e, t) {
      let n = e || this.latestPointerEvent,
        r = t || this.latestPanInfo,
        i = this.isDragging;
      if ((this.cancel(), !i || !r || !n)) return;
      let { velocity: a } = r;
      this.startAnimation(a);
      let { onDragEnd: o } = this.getProps();
      o && N.postRender(() => o(n, r));
    }
    cancel() {
      this.isDragging = !1;
      let { projection: e, animationState: t } = this.visualElement;
      e && (e.isAnimationBlocked = !1), this.endPanSession();
      let { dragPropagation: n } = this.getProps();
      !n &&
        this.openDragLock &&
        (this.openDragLock(), (this.openDragLock = null)),
        t && t.setActive(`whileDrag`, !1);
    }
    endPanSession() {
      this.panSession && this.panSession.end(), (this.panSession = void 0);
    }
    updateAxis(e, t, n) {
      let { drag: r } = this.getProps();
      if (!n || !ru(e, r, this.currentDirection)) return;
      let i = this.getAxisMotionValue(e),
        a = this.originPoint[e] + n[e];
      this.constraints &&
        this.constraints[e] &&
        (a = Hl(a, this.constraints[e], this.elastic[e])),
        i.set(a);
    }
    resolveConstraints() {
      let { dragConstraints: e, dragElastic: t } = this.getProps(),
        n =
          this.visualElement.projection && !this.visualElement.projection.layout
            ? this.visualElement.projection.measure(!1)
            : this.visualElement.projection?.layout,
        r = this.constraints;
      e && gl(e)
        ? (this.constraints ||= this.resolveRefConstraints())
        : (this.constraints = e && n ? Wl(n.layoutBox, e) : !1),
        (this.elastic = Xl(t)),
        r !== this.constraints &&
          !gl(e) &&
          n &&
          this.constraints &&
          !this.hasMutatedConstraints &&
          Cs((e) => {
            this.constraints !== !1 &&
              this.getAxisMotionValue(e) &&
              (this.constraints[e] = Jl(n.layoutBox[e], this.constraints[e]));
          });
    }
    resolveRefConstraints() {
      let { dragConstraints: e, onMeasureDragConstraints: t } = this.getProps();
      if (!e || !gl(e)) return !1;
      let n = e.current,
        { projection: r } = this.visualElement;
      if (!r || !r.layout) return !1;
      r.root && ((r.root.scroll = void 0), r.root.updateScroll());
      let i = Ea(n, r.root, this.visualElement.getTransformPagePoint()),
        a = Kl(r.layout.layoutBox, i);
      if (t) {
        let e = t(F(a));
        (this.hasMutatedConstraints = !!e), e && (a = ca(e));
      }
      return a;
    }
    startAnimation(e) {
      let {
          drag: t,
          dragMomentum: n,
          dragElastic: r,
          dragTransition: i,
          dragSnapToOrigin: a,
          onDragTransitionEnd: o,
        } = this.getProps(),
        s = this.constraints || {},
        c = Cs((o) => {
          if (!ru(o, t, this.currentDirection)) return;
          let c = (s && s[o]) || {};
          (a === !0 || a === o) && (c = { min: 0, max: 0 });
          let l = r ? 200 : 1e6,
            u = r ? 40 : 1e7,
            d = {
              type: `inertia`,
              velocity: n ? e[o] : 0,
              bounceStiffness: l,
              bounceDamping: u,
              timeConstant: 750,
              restDelta: 1,
              restSpeed: 10,
              ...i,
              ...c,
            };
          return this.startAxisValueAnimation(o, d);
        });
      return Promise.all(c).then(o);
    }
    startAxisValueAnimation(e, t) {
      let n = this.getAxisMotionValue(e);
      return (
        ji(this.visualElement, e),
        n.start(gi(e, n, 0, t, this.visualElement, !1))
      );
    }
    stopAnimation() {
      Cs((e) => this.getAxisMotionValue(e).stop());
    }
    getAxisMotionValue(e) {
      let t = `_drag${e.toUpperCase()}`;
      return (
        this.visualElement.getProps()[t] ||
        this.visualElement.getValue(e, this.visualElement.latestValues[e] ?? 0)
      );
    }
    snapToCursor({ clientX: e, clientY: t }) {
      let { drag: n } = this.getProps(),
        r = { x: e, y: t },
        i = this.visualElement.getTransformPagePoint()?.(r) || r,
        a = this.visualElement.measureViewportBox();
      Cs((e) => {
        if (!ru(e, n, this.currentDirection)) return;
        let t = this.getAxisMotionValue(e),
          { min: r, max: o } = a[e];
        t.set((t.get() || 0) + i[e] - M(r, o, 0.5));
      });
    }
    scalePositionWithinConstraints() {
      if (!this.visualElement.current) return;
      let { drag: e, dragConstraints: t } = this.getProps(),
        { projection: n } = this.visualElement;
      if (!gl(t) || !n || !this.constraints) return;
      this.stopAnimation();
      let r = this.constraints,
        i = { x: 0, y: 0 };
      Cs((e) => {
        let t = this.getAxisMotionValue(e).get();
        i[e] = ql({ min: t, max: t }, r[e]);
      });
      let { transformTemplate: a } = this.visualElement.getProps();
      (this.visualElement.current.style.transform = a ? a({}, ``) : `none`),
        n.root && n.root.updateScroll(),
        n.updateLayout(),
        (this.constraints = !1),
        this.resolveConstraints(),
        Cs((t) => {
          let n = this.getAxisMotionValue(t);
          if (!ru(t, e, null) || !n.get()) return;
          let { min: r, max: a } = this.constraints[t];
          n.set(M(r, a, i[t]));
        }),
        this.visualElement.render();
    }
    addListeners() {
      if (!this.visualElement.current) return;
      $l.set(this.visualElement, this);
      let e = this.visualElement.current,
        t = Al(e, `pointerdown`, (t) => {
          let { drag: n, dragListener: r = !0 } = this.getProps(),
            i = t.target,
            a = i !== e && za(i);
          n && r && !a && this.start(t);
        }),
        n,
        r = () => {
          let { dragConstraints: t } = this.getProps();
          gl(t) &&
            t.current &&
            ((this.constraints = this.resolveRefConstraints()),
            (n ||= nu(e, t.current, () =>
              this.scalePositionWithinConstraints()
            )));
        },
        { projection: i } = this.visualElement,
        a = i.addEventListener(`measure`, r);
      i && !i.layout && (i.root && i.root.updateScroll(), i.updateLayout()),
        N.read(r);
      let o = Is(window, `resize`, () => this.scalePositionWithinConstraints()),
        s = i.addEventListener(
          `didUpdate`,
          ({ delta: e, hasLayoutChanged: t }) => {
            this.isDragging &&
              t &&
              (Cs((t) => {
                let n = this.getAxisMotionValue(t);
                n &&
                  ((this.originPoint[t] += e[t].translate),
                  n.set(n.get() + e[t].translate));
              }),
              this.visualElement.render());
          }
        );
      return () => {
        o(), t(), a(), s && s(), n && n();
      };
    }
    getProps() {
      let e = this.visualElement.getProps(),
        {
          drag: t = !1,
          dragDirectionLock: n = !1,
          dragPropagation: r = !1,
          dragConstraints: i = !1,
          dragElastic: a = Yl,
          dragMomentum: o = !0,
        } = e;
      return {
        ...e,
        drag: t,
        dragDirectionLock: n,
        dragPropagation: r,
        dragConstraints: i,
        dragElastic: a,
        dragMomentum: o,
      };
    }
  };
function tu(e) {
  let t = !0;
  return () => {
    t ? (t = !1) : e();
  };
}
function nu(e, t, n) {
  let r = oo(e, tu(n)),
    i = oo(t, tu(n));
  return () => {
    r(), i();
  };
}
function ru(e, t, n) {
  return (t === !0 || t === e) && (n === null || n === e);
}
function iu(e, t = 10) {
  let n = null;
  return Math.abs(e.y) > t ? (n = `y`) : Math.abs(e.x) > t && (n = `x`), n;
}
var au = class extends No {
    constructor(e) {
      super(e),
        (this.removeGroupControls = ce),
        (this.removeListeners = ce),
        (this.controls = new eu(e));
    }
    mount() {
      let { dragControls: e } = this.node.getProps();
      e && (this.removeGroupControls = e.subscribe(this.controls)),
        (this.removeListeners = this.controls.addListeners() || ce);
    }
    update() {
      let { dragControls: e } = this.node.getProps(),
        { dragControls: t } = this.node.prevProps || {};
      e !== t &&
        (this.removeGroupControls(),
        e && (this.removeGroupControls = e.subscribe(this.controls)));
    }
    unmount() {
      this.removeGroupControls(),
        this.removeListeners(),
        this.controls.isDragging || this.controls.endPanSession();
    }
  },
  ou = (e) => (t, n) => {
    e && N.update(() => e(t, n), !1, !0);
  },
  U = class extends No {
    constructor() {
      super(...arguments), (this.removePointerDownListener = ce);
    }
    onPointerDown(e) {
      this.session = new Fl(e, this.createPanHandlers(), {
        transformPagePoint: this.node.getTransformPagePoint(),
        contextWindow: jl(this.node),
      });
    }
    createPanHandlers() {
      let {
        onPanSessionStart: e,
        onPanStart: t,
        onPan: n,
        onPanEnd: r,
      } = this.node.getProps();
      return {
        onSessionStart: ou(e),
        onStart: ou(t),
        onMove: ou(n),
        onEnd: (e, t) => {
          delete this.session, r && N.postRender(() => r(e, t));
        },
      };
    }
    mount() {
      this.removePointerDownListener = Al(
        this.node.current,
        `pointerdown`,
        (e) => this.onPointerDown(e)
      );
    }
    update() {
      this.session && this.session.updateHandlers(this.createPanHandlers());
    }
    unmount() {
      this.removePointerDownListener(), this.session && this.session.end();
    }
  },
  su = !1,
  cu = class extends _.Component {
    componentDidMount() {
      let {
          visualElement: e,
          layoutGroup: t,
          switchLayoutGroup: n,
          layoutId: r,
        } = this.props,
        { projection: i } = e;
      i &&
        (t.group && t.group.add(i),
        n && n.register && r && n.register(i),
        su && i.root.didUpdate(),
        i.addEventListener(`animationComplete`, () => {
          this.safeToRemove();
        }),
        i.setOptions({
          ...i.options,
          layoutDependency: this.props.layoutDependency,
          onExitComplete: () => this.safeToRemove(),
        })),
        (Us.hasEverUpdated = !0);
    }
    getSnapshotBeforeUpdate(e) {
      let {
          layoutDependency: t,
          visualElement: n,
          drag: r,
          isPresent: i,
        } = this.props,
        { projection: a } = n;
      return (
        a &&
          ((a.isPresent = i),
          e.layoutDependency !== t &&
            a.setOptions({ ...a.options, layoutDependency: t }),
          (su = !0),
          r || e.layoutDependency !== t || t === void 0 || e.isPresent !== i
            ? a.willUpdate()
            : this.safeToRemove(),
          e.isPresent !== i &&
            (i
              ? a.promote()
              : a.relegate() ||
                N.postRender(() => {
                  let e = a.getStack();
                  (e && e.members.length) || this.safeToRemove();
                }))),
        null
      );
    }
    componentDidUpdate() {
      let { visualElement: e, layoutAnchor: t } = this.props,
        { projection: n } = e;
      n &&
        ((n.options.layoutAnchor = t),
        n.root.didUpdate(),
        Da.postRender(() => {
          !n.currentAnimation && n.isLead() && this.safeToRemove();
        }));
    }
    componentWillUnmount() {
      let {
          visualElement: e,
          layoutGroup: t,
          switchLayoutGroup: n,
        } = this.props,
        { projection: r } = e;
      (su = !0),
        r &&
          (r.scheduleCheckAfterUnmount(),
          t && t.group && t.group.remove(r),
          n && n.deregister && n.deregister(r));
    }
    safeToRemove() {
      let { safeToRemove: e } = this.props;
      e && e();
    }
    render() {
      return null;
    }
  };
function lu(e) {
  let [t, n] = Fc(),
    r = (0, _.useContext)(x);
  return (0, B.jsx)(cu, {
    ...e,
    layoutGroup: r,
    switchLayoutGroup: (0, _.useContext)(hl),
    isPresent: t,
    safeToRemove: n,
  });
}
var uu = {
  pan: { Feature: U },
  drag: { Feature: au, ProjectionNode: Ec, MeasureLayout: lu },
};
function du(e, t, n) {
  let { props: r } = e;
  e.animationState &&
    r.whileHover &&
    e.animationState.setActive(`whileHover`, n === `Start`);
  let i = r[`onHover` + n];
  i && N.postRender(() => i(t, Ol(t)));
}
var fu = class extends No {
    mount() {
      let { current: e } = this.node;
      e &&
        (this.unmount = Na(
          e,
          (e, t) => (du(this.node, t, `Start`), (e) => du(this.node, e, `End`))
        ));
    }
    unmount() {}
  },
  pu = class extends No {
    constructor() {
      super(...arguments), (this.isActive = !1);
    }
    onFocus() {
      let e = !1;
      try {
        e = this.node.current.matches(`:focus-visible`);
      } catch {
        e = !0;
      }
      e &&
        this.node.animationState &&
        (this.node.animationState.setActive(`whileFocus`, !0),
        (this.isActive = !0));
    }
    onBlur() {
      this.isActive &&
        this.node.animationState &&
        (this.node.animationState.setActive(`whileFocus`, !1),
        (this.isActive = !1));
    }
    mount() {
      this.unmount = le(
        Is(this.node.current, `focus`, () => this.onFocus()),
        Is(this.node.current, `blur`, () => this.onBlur())
      );
    }
    unmount() {}
  };
function mu(e, t, n) {
  let { props: r } = e;
  if (e.current instanceof HTMLButtonElement && e.current.disabled) return;
  e.animationState &&
    r.whileTap &&
    e.animationState.setActive(`whileTap`, n === `Start`);
  let i = r[`onTap` + (n === `End` ? `` : n)];
  i && N.postRender(() => i(t, Ol(t)));
}
var hu = class extends No {
    mount() {
      let { current: e } = this.node;
      if (!e) return;
      let { globalTapTarget: t, propagate: n } = this.node.props;
      this.unmount = Ka(
        e,
        (e, t) => (
          mu(this.node, t, `Start`),
          (e, { success: t }) => mu(this.node, e, t ? `End` : `Cancel`)
        ),
        { useGlobalTarget: t, stopPropagation: n?.tap === !1 }
      );
    }
    unmount() {}
  },
  gu = new WeakMap(),
  _u = new WeakMap(),
  vu = (e) => {
    let t = gu.get(e.target);
    t && t(e);
  },
  yu = (e) => {
    e.forEach(vu);
  };
function bu({ root: e, ...t }) {
  let n = e || document;
  _u.has(n) || _u.set(n, {});
  let r = _u.get(n),
    i = JSON.stringify(t);
  return r[i] || (r[i] = new IntersectionObserver(yu, { root: e, ...t })), r[i];
}
function xu(e, t, n) {
  let r = bu(t);
  return (
    gu.set(e, n),
    r.observe(e),
    () => {
      gu.delete(e), r.unobserve(e);
    }
  );
}
var W = { some: 0, all: 1 },
  Su = class extends No {
    constructor() {
      super(...arguments), (this.hasEnteredView = !1), (this.isInView = !1);
    }
    startObserver() {
      this.stopObserver?.();
      let { viewport: e = {} } = this.node.getProps(),
        { root: t, margin: n, amount: r = `some`, once: i } = e,
        a = {
          root: t ? t.current : void 0,
          rootMargin: n,
          threshold: typeof r == `number` ? r : W[r],
        },
        o = (e) => {
          let { isIntersecting: t } = e;
          if (
            this.isInView === t ||
            ((this.isInView = t), i && !t && this.hasEnteredView)
          )
            return;
          t && (this.hasEnteredView = !0),
            this.node.animationState &&
              this.node.animationState.setActive(`whileInView`, t);
          let { onViewportEnter: n, onViewportLeave: r } = this.node.getProps(),
            a = t ? n : r;
          a && a(e);
        };
      this.stopObserver = xu(this.node.current, a, o);
    }
    mount() {
      this.startObserver();
    }
    update() {
      if (typeof IntersectionObserver > `u`) return;
      let { props: e, prevProps: t } = this.node;
      [`amount`, `margin`, `root`].some(Cu(e, t)) && this.startObserver();
    }
    unmount() {
      this.stopObserver?.(), (this.hasEnteredView = !1), (this.isInView = !1);
    }
  };
function Cu({ viewport: e = {} }, { viewport: t = {} } = {}) {
  return (n) => e[n] !== t[n];
}
var wu = {
    inView: { Feature: Su },
    tap: { Feature: hu },
    focus: { Feature: pu },
    hover: { Feature: fu },
  },
  Tu = { layout: { ProjectionNode: Ec, MeasureLayout: lu } },
  Eu = Cl({ ...Dl, ...wu, ...uu, ...Tu }, wl),
  Du = (e) => e?.replace(/([a-z0-9])([A-Z])/g, `$1-$2`).toLowerCase();
function Ou(e, t, n = []) {
  if (t == null)
    throw Error(`[lucide]: iconNode is required when icon name is used`);
  return {
    name: Du(e),
    size: 24,
    node: t,
    ...(n.length > 0 ? { aliases: n } : {}),
  };
}
var ku = (e) => {
    let t = ``,
      n = !1;
    for (let r of e)
      r === `-` || r === `_` || r <= ` `
        ? (n = t.length > 0)
        : (t.length === 0
            ? (t += r.toLowerCase())
            : (t += n ? r.toUpperCase() : r),
          (n = !1));
    return t;
  },
  Au = (e) => {
    let t = ku(e);
    return t.charAt(0).toUpperCase() + t.slice(1);
  },
  ju = (...e) =>
    e
      .filter((e, t, n) => !!e && e.trim() !== `` && n.indexOf(e) === t)
      .join(` `)
      .trim(),
  Mu = {
    xmlns: `http://www.w3.org/2000/svg`,
    width: 24,
    height: 24,
    viewBox: `0 0 24 24`,
    fill: `none`,
    stroke: `currentColor`,
    "stroke-width": 2,
    "stroke-linecap": `round`,
    "stroke-linejoin": `round`,
  };
function Nu(e) {
  return e != null;
}
function Pu(e, t = {}) {
  let n = t.attributeNames ?? {},
    r = (e) => n[e] ?? e,
    i = e.size ?? e.width ?? Mu.width,
    a = e.size ?? e.height ?? Mu.height,
    o =
      e.aliases
        ?.filter((e) => typeof e == `string` && e.trim() !== ``)
        .map((e) => `lucide-${e}`) ?? [],
    s = [...(e.name ? [`lucide-${e.name}`] : []), ...o],
    c = t.className?.split(` `).filter(Boolean) ?? [],
    l = t.includeDefaultClasses === !1 ? ju(...c) : ju(`lucide`, ...s, ...c),
    u = t.absoluteStrokeWidth
      ? (Number(t.strokeWidth ?? Mu[`stroke-width`]) *
          Number(e.size ?? e.width ?? Mu.width)) /
        Number(t.size ?? t.width ?? Mu.width)
      : t.strokeWidth ?? Mu[`stroke-width`];
  return [
    `svg`,
    {
      ...Object.entries(Mu).reduce((e, [t, n]) => ((e[r(t)] = n), e), {}),
      ...(`color` in t && t.color && { [r(`stroke`)]: t.color }),
      ...(`size` in t &&
        Nu(t.size) && { [r(`width`)]: t.size, [r(`height`)]: t.size }),
      ...(`width` in t && Nu(t.width) && { [r(`width`)]: t.width }),
      ...(`height` in t && Nu(t.height) && { [r(`height`)]: t.height }),
      [r(`stroke-width`)]: u,
      ...(l && { [r(`class`)]: l }),
      [r(`viewBox`)]: `0 0 ${i} ${a}`,
      ...(t.hasA11yProp === !1 ? { [r(`aria-hidden`)]: `true` } : {}),
      ...(`attributes` in t && t.attributes),
    },
    e.node.map((e) => {
      let [n, i, a] = e,
        o = t.nonScalingStroke
          ? { [r(`vector-effect`)]: `non-scaling-stroke`, ...i }
          : i;
      return a ? [n, o, a] : [n, o];
    }),
  ];
}
function Fu(e, t = {}) {
  return Pu(e, {
    ...t,
    attributeNames: {
      ...t.attributeNames,
      class: `className`,
      "stroke-width": `strokeWidth`,
      "stroke-linecap": `strokeLinecap`,
      "stroke-linejoin": `strokeLinejoin`,
      "vector-effect": `vectorEffect`,
    },
  });
}
var Iu = (e) => {
    for (let t in e)
      if (t.startsWith(`aria-`) || t === `role` || t === `title`) return !0;
    return !1;
  },
  Lu = (0, _.createContext)({}),
  Ru = () => (0, _.useContext)(Lu),
  zu = (0, _.forwardRef)(
    (
      {
        color: e,
        size: t,
        width: n,
        height: r,
        strokeWidth: i,
        absoluteStrokeWidth: a,
        nonScalingStroke: o,
        className: s = ``,
        children: c,
        iconNode: l = [],
        icon: u = { node: l, aliases: [], size: 24 },
        ...d
      },
      f
    ) => {
      let {
          size: p = 24,
          strokeWidth: m = 2,
          absoluteStrokeWidth: h = !1,
          nonScalingStroke: g = !1,
          color: v = `currentColor`,
          className: y = ``,
        } = Ru() ?? {},
        b = !!c || Iu(d),
        [x, S, ee = []] = Fu(u, {
          color: e ?? v,
          width: n ?? t ?? p,
          height: r ?? t ?? p,
          strokeWidth: i ?? m,
          absoluteStrokeWidth: a ?? h,
          nonScalingStroke: o ?? g,
          className: ju(y, s),
          hasA11yProp: b,
          attributes: d,
        });
      return (0, _.createElement)(x, { ref: f, ...S }, [
        ...ee.map(([e, t]) => (0, _.createElement)(e, t)),
        ...(Array.isArray(c) ? c : [c]),
      ]);
    }
  );
function G(e, t = [], n = []) {
  let r = typeof e == `string` ? Ou(e, t, n) : e,
    i = (0, _.forwardRef)(({ className: e, ...t }, n) =>
      (0, _.createElement)(zu, { ref: n, icon: r, className: e, ...t })
    );
  return r.name && (i.displayName = Au(r.name)), i;
}
var Bu = {
  name: `armchair`,
  size: 24,
  node: [
    [`path`, { d: `M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3`, key: `irtipd` }],
    [
      `path`,
      {
        d: `M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z`,
        key: `1qyhux`,
      },
    ],
    [`path`, { d: `M5 18v2`, key: `ppbyun` }],
    [`path`, { d: `M19 18v2`, key: `gy7782` }],
  ],
};
Bu.node;
var Vu = G(Bu),
  Hu = {
    name: `arrow-left`,
    size: 24,
    node: [
      [`path`, { d: `m12 19-7-7 7-7`, key: `1l729n` }],
      [`path`, { d: `M19 12H5`, key: `x3x0zl` }],
    ],
  };
Hu.node;
var Uu = G(Hu),
  Wu = {
    name: `arrow-right`,
    size: 24,
    node: [
      [`path`, { d: `M5 12h14`, key: `1ays0h` }],
      [`path`, { d: `m12 5 7 7-7 7`, key: `xquz4c` }],
    ],
  };
Wu.node;
var Gu = G(Wu),
  Ku = {
    name: `badge-check`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z`,
          key: `3c2336`,
        },
      ],
      [`path`, { d: `m16 9-5.5 5.5L8 12`, key: `xofnsj` }],
    ],
    aliases: [`verified`],
  };
Ku.node;
var qu = G(Ku),
  Ju = {
    name: `calendar`,
    size: 24,
    node: [
      [`path`, { d: `M8 2v3`, key: `1ioesn` }],
      [`path`, { d: `M16 2v3`, key: `otl347` }],
      [
        `rect`,
        { x: `3`, y: `3`, width: `18`, height: `18`, rx: `2`, key: `h1oib` },
      ],
      [`path`, { d: `M3 9h18`, key: `1pudct` }],
    ],
  };
Ju.node;
var Yu = G(Ju),
  Xu = {
    name: `check`,
    size: 24,
    node: [[`path`, { d: `M20 6 9 17l-5-5`, key: `1gmf2c` }]],
  };
Xu.node;
var Zu = G(Xu),
  Qu = {
    name: `credit-card`,
    size: 24,
    node: [
      [
        `rect`,
        { width: `20`, height: `14`, x: `2`, y: `5`, rx: `2`, key: `ynyp8z` },
      ],
      [`line`, { x1: `2`, x2: `22`, y1: `10`, y2: `10`, key: `1b3vmo` }],
      [`path`, { d: `M6 14h2`, key: `mk7k0u` }],
    ],
  };
Qu.node;
var $u = G(Qu),
  K = {
    name: `eye`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0`,
          key: `1nclc0`,
        },
      ],
      [`circle`, { cx: `12`, cy: `12`, r: `3`, key: `1v7zrd` }],
    ],
  };
K.node;
var q = G(K),
  J = {
    name: `eye-off`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49`,
          key: `ct8e1f`,
        },
      ],
      [`path`, { d: `M14.084 14.158a3 3 0 0 1-4.242-4.242`, key: `151rxh` }],
      [
        `path`,
        {
          d: `M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143`,
          key: `13bj9a`,
        },
      ],
      [`path`, { d: `m2 2 20 20`, key: `1ooewy` }],
    ],
  };
J.node;
var Y = G(J),
  X = {
    name: `key-round`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z`,
          key: `1s6t7t`,
        },
      ],
      [
        `circle`,
        { cx: `16.5`, cy: `7.5`, r: `.5`, fill: `currentColor`, key: `w0ekpg` },
      ],
    ],
  };
X.node;
var ed = G(X),
  td = {
    name: `lamp-floor`,
    size: 24,
    node: [
      [`path`, { d: `M12 10v12`, key: `6ubwww` }],
      [
        `path`,
        {
          d: `M17.929 7.629A1 1 0 0 1 17 9H7a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 9 2h6a1 1 0 0 1 .928.629z`,
          key: `1o95gh`,
        },
      ],
      [`path`, { d: `M9 22h6`, key: `1rlq3v` }],
    ],
  };
td.node;
var nd = G(td),
  rd = {
    name: `landmark`,
    size: 24,
    node: [
      [`path`, { d: `M10 18v-7`, key: `wt116b` }],
      [
        `path`,
        {
          d: `M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z`,
          key: `yxxwt6`,
        },
      ],
      [`path`, { d: `M14 18v-7`, key: `vav6t3` }],
      [`path`, { d: `M18 18v-7`, key: `aexdmj` }],
      [`path`, { d: `M3 22h18`, key: `8prr45` }],
      [`path`, { d: `M6 18v-7`, key: `1ivflk` }],
    ],
  };
rd.node;
var id = G(rd),
  ad = {
    name: `lock`,
    size: 24,
    node: [
      [
        `rect`,
        {
          width: `18`,
          height: `11`,
          x: `3`,
          y: `11`,
          rx: `2`,
          ry: `2`,
          key: `1w4ew1`,
        },
      ],
      [`path`, { d: `M7 11V7a5 5 0 0 1 10 0v4`, key: `fwvmzm` }],
    ],
  };
ad.node;
var od = G(ad),
  sd = {
    name: `minus`,
    size: 24,
    node: [[`path`, { d: `M5 12h14`, key: `1ays0h` }]],
  };
sd.node;
var cd = G(sd),
  ld = {
    name: `plus`,
    size: 24,
    node: [
      [`path`, { d: `M5 12h14`, key: `1ays0h` }],
      [`path`, { d: `M12 5v14`, key: `s699le` }],
    ],
  };
ld.node;
var ud = G(ld),
  dd = {
    name: `rotate-cw`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8`,
          key: `1p45f6`,
        },
      ],
      [`path`, { d: `M21 3v5h-5`, key: `1q7to0` }],
    ],
  };
dd.node;
var fd = G(dd),
  pd = {
    name: `scan-face`,
    size: 24,
    node: [
      [`path`, { d: `M3 7V5a2 2 0 0 1 2-2h2`, key: `aa7l1z` }],
      [`path`, { d: `M17 3h2a2 2 0 0 1 2 2v2`, key: `4qcy5o` }],
      [`path`, { d: `M21 17v2a2 2 0 0 1-2 2h-2`, key: `6vwrx8` }],
      [`path`, { d: `M7 21H5a2 2 0 0 1-2-2v-2`, key: `ioqczr` }],
      [`path`, { d: `M8 14s1.5 2 4 2 4-2 4-2`, key: `1y1vjs` }],
      [`path`, { d: `M9 9h.01`, key: `1q5me6` }],
      [`path`, { d: `M15 9h.01`, key: `x1ddxp` }],
    ],
  };
pd.node;
var md = G(pd),
  hd = {
    name: `shield-check`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,
          key: `oel41y`,
        },
      ],
      [`path`, { d: `m9 12 2 2 4-4`, key: `dzmm74` }],
    ],
  };
hd.node;
var gd = G(hd),
  _d = {
    name: `shopping-bag`,
    size: 24,
    node: [
      [`path`, { d: `M16 10a4 4 0 0 1-8 0`, key: `1ltviw` }],
      [`path`, { d: `M3.103 6.034h17.794`, key: `awc11p` }],
      [
        `path`,
        {
          d: `M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z`,
          key: `o988cm`,
        },
      ],
    ],
  };
_d.node;
var vd = G(_d),
  yd = {
    name: `sparkles`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z`,
          key: `1s2grr`,
        },
      ],
      [`path`, { d: `M20 2v4`, key: `1rf3ol` }],
      [`path`, { d: `M22 4h-4`, key: `gwowj6` }],
      [`circle`, { cx: `4`, cy: `20`, r: `2`, key: `6kqj1y` }],
    ],
    aliases: [`stars`],
  };
yd.node;
var bd = G(yd),
  xd = {
    name: `sprout`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3`,
          key: `139s4v`,
        },
      ],
      [`path`, { d: `M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4`, key: `1dlkgp` }],
      [`path`, { d: `M5 21h14`, key: `11awu3` }],
    ],
  };
xd.node;
var Sd = G(xd),
  Cd = {
    name: `tag`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z`,
          key: `vktsd0`,
        },
      ],
      [
        `circle`,
        { cx: `7.5`, cy: `7.5`, r: `.5`, fill: `currentColor`, key: `kqv944` },
      ],
    ],
  };
Cd.node;
var wd = G(Cd),
  Td = {
    name: `timer`,
    size: 24,
    node: [
      [`line`, { x1: `10`, x2: `14`, y1: `2`, y2: `2`, key: `14vaq8` }],
      [`line`, { x1: `12`, x2: `15`, y1: `14`, y2: `11`, key: `17fdiu` }],
      [`circle`, { cx: `12`, cy: `14`, r: `8`, key: `1e1u0o` }],
    ],
  };
Td.node;
var Ed = G(Td),
  Dd = {
    name: `truck`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2`,
          key: `wrbu53`,
        },
      ],
      [`path`, { d: `M15 18H9`, key: `1lyqi6` }],
      [
        `path`,
        {
          d: `M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14`,
          key: `lysw3i`,
        },
      ],
      [`circle`, { cx: `17`, cy: `18`, r: `2`, key: `332jqn` }],
      [`circle`, { cx: `7`, cy: `18`, r: `2`, key: `19iecd` }],
    ],
  };
Dd.node;
var Od = G(Dd),
  kd = {
    name: `user`,
    size: 24,
    node: [
      [
        `path`,
        { d: `M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2`, key: `975kel` },
      ],
      [`circle`, { cx: `12`, cy: `7`, r: `4`, key: `17ys0d` }],
    ],
  };
kd.node;
var Ad = G(kd),
  jd = {
    name: `wifi`,
    size: 24,
    node: [
      [`path`, { d: `M12 20h.01`, key: `zekei9` }],
      [`path`, { d: `M2 8.82a15 15 0 0 1 20 0`, key: `dnpr2z` }],
      [`path`, { d: `M5 12.859a10 10 0 0 1 14 0`, key: `1x1e6c` }],
      [`path`, { d: `M8.5 16.429a5 5 0 0 1 7 0`, key: `1bycff` }],
    ],
  };
jd.node;
var Md = G(jd),
  Nd = {
    name: `x`,
    size: 24,
    node: [
      [`path`, { d: `M18 6 6 18`, key: `1bl5f8` }],
      [`path`, { d: `m6 6 12 12`, key: `d8bk6v` }],
    ],
  };
Nd.node;
var Pd = G(Nd),
  Fd = {
    visa: { label: `Visa`, groups: [4, 4, 4, 4], cvv: 3 },
    mastercard: { label: `Mastercard`, groups: [4, 4, 4, 4], cvv: 3 },
    amex: { label: `Amex`, groups: [4, 6, 5], cvv: 4 },
    discover: { label: `Discover`, groups: [4, 4, 4, 4], cvv: 3 },
  };
function Id(e) {
  return /^3[47]/.test(e)
    ? `amex`
    : /^(5[1-5]|2[2-7])/.test(e)
    ? `mastercard`
    : /^(6011|65|64[4-9])/.test(e)
    ? `discover`
    : `visa`;
}
var Ld = (e) => Fd[e].groups.reduce((e, t) => e + t, 0);
function Rd(e, t) {
  let n = [],
    r = 0;
  for (let i of Fd[t].groups) {
    if (r >= e.length) break;
    n.push(e.slice(r, r + i)), (r += i);
  }
  return n.join(` `);
}
function zd(e) {
  let t = e.replace(/\D/g, ``).slice(0, 4);
  if (t.length >= 2) {
    let e = parseInt(t.slice(0, 2), 10);
    e > 12 && (t = `12` + t.slice(2)), e === 0 && (t = `01` + t.slice(2));
  }
  return t.length > 2 ? `${t.slice(0, 2)}/${t.slice(2)}` : t;
}
function Bd(e) {
  let t = /^(\d{2})\/(\d{2})$/.exec(e);
  if (!t) return !1;
  let n = Number(t[1]),
    r = Number(t[2]);
  if (n < 1 || n > 12) return !1;
  let i = new Date(),
    a = i.getFullYear() % 100;
  return r > a || (r === a && n >= i.getMonth() + 1);
}
var Vd = (e) =>
    `$${e.toLocaleString(`en-US`, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`,
  Hd = (e) => Math.round(e * 100) / 100,
  Ud = [
    {
      id: `lamp`,
      name: `Arc Floor Lamp`,
      note: `Brushed brass · Linen shade`,
      price: 329,
      qty: 1,
      icon: `lamp`,
      tone: [`#f7ead4`, `#d8b47f`],
      ink: `#6b4a22`,
    },
    {
      id: `pouf`,
      name: `Bouclé Ottoman`,
      note: `Stone grey · Oak base`,
      price: 689,
      qty: 1,
      icon: `pouf`,
      tone: [`#efede9`, `#b8b2a8`],
      ink: `#3d3a36`,
    },
    {
      id: `plant`,
      name: `Pothos in Stone Pot`,
      note: `Hand-thrown ceramic`,
      price: 54,
      qty: 2,
      icon: `plant`,
      tone: [`#e6f0dd`, `#9cc189`],
      ink: `#2f5a2a`,
    },
  ],
  Wd = { swatlap20: { code: `swatlap20`, off: 0.2, label: `20% off` } },
  Gd = 0.08;
function Kd(e, t) {
  let n = e.reduce((e, t) => e + t.price * t.qty, 0),
    r = t ? Hd(n * t.off) : 0,
    i = Hd((n - r) * Gd);
  return {
    subtotal: n,
    discount: r,
    tax: i,
    total: Hd(n - r + i),
    count: e.reduce((e, t) => e + t.qty, 0),
  };
}
var qd = {
    teal: { label: `Lagoon`, c: [`#3fc4ae`, `#14917f`, `#0b6e60`] },
    ember: { label: `Ember`, c: [`#f57d4c`, `#ef6537`, `#e2521f`] },
    ocean: { label: `Ocean`, c: [`#5aa7ff`, `#3a6ff0`, `#2448c9`] },
    violet: { label: `Violet`, c: [`#b18cff`, `#7d50ea`, `#5b2fc9`] },
    onyx: { label: `Onyx`, c: [`#4b4b52`, `#26262a`, `#0f0f11`] },
  },
  Jd = (e) =>
    `radial-gradient(120% 90% at 20% 0%, rgba(255, 255, 255, 0.2), transparent 55%), linear-gradient(140deg, ${e[0]} 0%, ${e[1]} 48%, ${e[2]} 100%)`,
  Yd = (e) => ({
    opacity: +!e,
    scale: e ? 0.97 : 1,
    filter: e ? `blur(8px)` : `blur(0px)`,
  }),
  Xd = ((e) => {
    let t = new Date(e);
    return (
      t.setDate(t.getDate() + 3),
      t.toLocaleDateString(`en-US`, {
        weekday: `short`,
        month: `short`,
        day: `numeric`,
      })
    );
  })(new Date()),
  Zd = () =>
    typeof window < `u` &&
    window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;
function Qd(e) {
  e &&
    !Zd() &&
    e.animate(
      [
        { transform: `translateX(0)` },
        { transform: `translateX(-8px)` },
        { transform: `translateX(7px)` },
        { transform: `translateX(-5px)` },
        { transform: `translateX(3px)` },
        { transform: `translateX(0)` },
      ],
      { duration: 460, easing: `ease-out` }
    );
}
function $d(e) {
  let t = e.getBoundingClientRect();
  return { x: t.left + t.width / 2, y: t.top + t.height / 2 };
}
function ef({
  value: e,
  format: t = Vd,
  duration: n = 1100,
  delay: r = 0,
  className: i,
}) {
  let a = (0, _.useRef)(null),
    o = (0, _.useRef)(null),
    s = (0, _.useRef)(t);
  return (
    (0, _.useLayoutEffect)(() => {
      s.current = t;
    }),
    (0, _.useLayoutEffect)(() => {
      let t = a.current;
      if (!t) return;
      let i = o.current ?? 0,
        c = e,
        l = 0,
        u = 0,
        d = (e) => 1 - (1 - e) ** 4,
        f = (e) => {
          u ||= e;
          let a = Math.min(1, (e - u - r) / n);
          if (a < 0) {
            l = requestAnimationFrame(f);
            return;
          }
          let p = i + (c - i) * d(a);
          (o.current = p),
            (t.textContent = s.current(p)),
            a < 1 && (l = requestAnimationFrame(f));
        };
      return (
        (t.textContent = s.current(i)),
        (l = requestAnimationFrame(f)),
        () => cancelAnimationFrame(l)
      );
    }, [e, n, r]),
    (0, B.jsx)(`span`, { ref: a, className: i })
  );
}
function tf({ brand: e, tone: t = `light`, size: n = 1 }) {
  if (e === `mastercard`)
    return (0, B.jsxs)(`svg`, {
      className: `bm`,
      width: `${1.95 * n}em`,
      height: `${1.2 * n}em`,
      viewBox: `0 0 36 22`,
      "aria-label": `Mastercard`,
      children: [
        (0, B.jsx)(`circle`, { cx: `11`, cy: `11`, r: `10`, fill: `#eb2a2a` }),
        (0, B.jsx)(`circle`, {
          cx: `25`,
          cy: `11`,
          r: `10`,
          fill: `#f8a91d`,
          fillOpacity: `.95`,
        }),
        (0, B.jsx)(`path`, {
          d: `M18 3.9a10 10 0 0 1 0 14.2 10 10 0 0 1 0-14.2Z`,
          fill: `#fb6a1d`,
        }),
      ],
    });
  let r = { visa: `VISA`, amex: `AMEX`, discover: `DISCOVER` }[e];
  return (0, B.jsx)(`span`, {
    className: `bm bm-${e} ${t}`,
    style: { fontSize: `${n}em` },
    "aria-label": r,
    children:
      e === `discover`
        ? (0, B.jsxs)(`b`, { children: [`DISC`, (0, B.jsx)(`i`, {}), `VER`] })
        : (0, B.jsx)(`b`, { children: r }),
  });
}
function nf({
  amount: e,
  label: t = `Pay`,
  type: n = `button`,
  onClick: r,
  disabled: i,
}) {
  let a = (0, _.useRef)(null),
    [o, s] = (0, _.useState)([]);
  return (0, B.jsxs)(Eu.button, {
    ref: a,
    type: n,
    className: `co-pay`,
    disabled: i,
    whileHover: { scale: 1.02 },
    whileTap: { scale: 0.98 },
    onPointerMove: (e) => {
      let t = a.current;
      if (!t || e.pointerType === `touch`) return;
      let n = t.getBoundingClientRect();
      t.style.setProperty(
        `--tx`,
        `${((e.clientX - n.left) / n.width - 0.5) * 10}px`
      ),
        t.style.setProperty(
          `--ty`,
          `${((e.clientY - n.top) / n.height - 0.5) * 8}px`
        );
    },
    onPointerLeave: () => {
      a.current?.style.setProperty(`--tx`, `0px`),
        a.current?.style.setProperty(`--ty`, `0px`);
    },
    onPointerDown: (e) => {
      let t = a.current.getBoundingClientRect(),
        n = e.timeStamp;
      s((r) => [
        ...r,
        {
          id: n,
          x: `${((e.clientX - t.left) / t.width) * 100}%`,
          y: `${((e.clientY - t.top) / t.height) * 100}%`,
        },
      ]),
        window.setTimeout(() => s((e) => e.filter((e) => e.id !== n)), 700);
    },
    onClick: r,
    children: [
      (0, B.jsx)(`span`, {
        className: `co-pay-lock`,
        children: (0, B.jsx)(od, { size: 16, strokeWidth: 2.2 }),
      }),
      (0, B.jsxs)(`span`, {
        className: `co-pay-label`,
        children: [t, ` `, (0, B.jsx)(ef, { value: e })],
      }),
      (0, B.jsx)(`span`, {
        className: `co-pay-go`,
        children: (0, B.jsx)(Gu, { size: 18, strokeWidth: 2.4 }),
      }),
      o.map((e) =>
        (0, B.jsx)(
          `i`,
          { className: `co-ripple`, style: { left: e.x, top: e.y } },
          e.id
        )
      ),
    ],
  });
}
var rf = 10,
  af = 7;
function of(e, t) {
  let n = 0,
    r = 0,
    i = e;
  for (; i && i !== t; )
    (n += i.offsetLeft), (r += i.offsetTop), (i = i.offsetParent);
  return { x: n, y: r };
}
function sf({ text: e, placeholder: t, max: n = 30, className: r = `` }) {
  let i = (e || t).slice(0, n);
  return (0, B.jsx)(`strong`, {
    className: `${r} ${e ? `` : `ph`}`,
    children: [...i].map((e, t) =>
      (0, B.jsx)(
        `span`,
        { className: `pc-ch`, children: e === ` ` ? `\xA0` : e },
        `${t}-${e}`
      )
    ),
  });
}
function cf({ digits: e, groups: t }) {
  let n = 0;
  return (0, B.jsx)(`div`, {
    className: `pc-num`,
    "data-slot": `number`,
    children: t.map((t, r) =>
      (0, B.jsx)(
        `span`,
        {
          className: `pc-group`,
          children: Array.from({ length: t }, () => {
            let t = n++,
              r = e[t];
            return (0, B.jsx)(
              `span`,
              { className: `pc-d ${r ? `on` : ``}`, children: r ?? `•` },
              `${t}-${r ?? `•`}`
            );
          }),
        },
        r
      )
    ),
  });
}
function lf({ skin: e, prev: t }) {
  return (0, B.jsxs)(B.Fragment, {
    children: [
      (0, B.jsx)(`div`, {
        className: `pc-skin`,
        style: { background: Jd(qd[t].c) },
      }),
      (0, B.jsx)(
        `div`,
        {
          className: `pc-skin ${e === t ? `` : `wipe`}`,
          style: { background: Jd(qd[e].c) },
        },
        e
      ),
    ],
  });
}
function uf({
  brand: e,
  digits: t,
  name: n,
  expiry: r,
  cvv: i,
  showCvv: a,
  flipped: o,
  skin: s,
  prevSkin: c,
  focus: l,
  phase: u,
}) {
  let d = (0, _.useRef)(null),
    f = (0, _.useRef)(null),
    p = (0, _.useRef)(null),
    { groups: m, cvv: h } = Fd[e],
    g = qd[s].c;
  (0, _.useLayoutEffect)(() => {
    let e = f.current,
      t = p.current;
    if (!e || !t) return;
    let n = l && l !== `cvv` ? e.querySelector(`[data-slot="${l}"]`) : null;
    if (!n) {
      t.classList.remove(`on`);
      return;
    }
    let { x: r, y: i } = of(n, e),
      a = !t.classList.contains(`on`);
    a && (t.style.transition = `none`),
      (t.style.width = `${n.offsetWidth + 20}px`),
      (t.style.height = `${n.offsetHeight + 14}px`),
      (t.style.transform = `translate(${r - rf}px, ${i - af}px)`),
      a && (t.offsetWidth, (t.style.transition = ``)),
      t.classList.add(`on`);
  }, [l, n, t, r, e]);
  let v = (e) => {
      let t = d.current;
      if (!t || e.pointerType === `touch` || Zd()) return;
      let n = t.getBoundingClientRect(),
        r = (e.clientX - n.left) / n.width,
        i = (e.clientY - n.top) / n.height;
      t.style.setProperty(`--ry`, `${(r - 0.5) * 18}deg`),
        t.style.setProperty(`--rx`, `${(0.5 - i) * 14}deg`),
        t.style.setProperty(`--gx`, `${r * 100}%`),
        t.style.setProperty(`--gy`, `${i * 100}%`),
        t.classList.add(`live`);
    },
    y = () => {
      let e = d.current;
      e &&
        (e.style.setProperty(`--rx`, `0deg`),
        e.style.setProperty(`--ry`, `0deg`),
        e.classList.remove(`live`));
    },
    b = a ? i || `•`.repeat(h) : i ? `•`.repeat(i.length) : `•`.repeat(h);
  return (0, B.jsx)(`div`, {
    ref: d,
    className: `pc ${u === `processing` ? `busy` : ``} ${
      u === `success` ? `ok` : ``
    }`,
    style: { "--c1": g[0], "--c2": g[1], "--c3": g[2] },
    onPointerMove: v,
    onPointerLeave: y,
    children: (0, B.jsxs)(`div`, {
      className: `pc-tilt`,
      children: [
        (0, B.jsx)(`div`, { className: `pc-ring` }),
        (0, B.jsx)(`div`, { className: `pc-okring` }),
        u === `success`
          ? (0, B.jsxs)(`div`, {
              className: `pc-sonar`,
              "aria-hidden": `true`,
              children: [(0, B.jsx)(`i`, {}), (0, B.jsx)(`i`, {})],
            })
          : null,
        (0, B.jsxs)(`div`, {
          className: `pc-inner ${o ? `flipped` : ``}`,
          children: [
            (0, B.jsxs)(`div`, {
              className: `pc-face pc-front`,
              ref: f,
              children: [
                (0, B.jsx)(lf, { skin: s, prev: c }),
                (0, B.jsx)(`div`, { className: `pc-emerald` }),
                (0, B.jsxs)(`div`, {
                  className: `pc-art`,
                  "aria-hidden": `true`,
                  children: [
                    (0, B.jsx)(`b`, { className: `spark s1` }),
                    (0, B.jsx)(`b`, { className: `spark s2` }),
                    (0, B.jsx)(`b`, { className: `spark s3` }),
                  ],
                }),
                (0, B.jsx)(`div`, {
                  className: `pc-sheen`,
                  "aria-hidden": `true`,
                }),
                (0, B.jsx)(`div`, {
                  className: `pc-glare`,
                  "aria-hidden": `true`,
                }),
                (0, B.jsx)(`div`, {
                  className: `pc-focus`,
                  ref: p,
                  "aria-hidden": `true`,
                }),
                (0, B.jsxs)(`div`, {
                  className: `pc-top`,
                  children: [
                    (0, B.jsx)(`span`, {
                      className: `pc-chip`,
                      "aria-hidden": `true`,
                      children: (0, B.jsx)(`i`, {}),
                    }),
                    (0, B.jsx)(Md, {
                      size: 22,
                      strokeWidth: 2,
                      className: `pc-nfc`,
                      "aria-hidden": `true`,
                    }),
                    (0, B.jsx)(`span`, {
                      className: `pc-pill`,
                      children: `Platinum`,
                    }),
                    (0, B.jsx)(
                      `span`,
                      {
                        className: `pc-brand`,
                        children: (0, B.jsx)(tf, { brand: e, size: 1.15 }),
                      },
                      e
                    ),
                  ],
                }),
                (0, B.jsx)(cf, { digits: t, groups: m }),
                (0, B.jsxs)(`div`, {
                  className: `pc-bottom`,
                  children: [
                    (0, B.jsxs)(`div`, {
                      className: `pc-holder`,
                      "data-slot": `name`,
                      children: [
                        (0, B.jsx)(`small`, { children: `Card holder` }),
                        (0, B.jsx)(sf, {
                          text: n.toUpperCase(),
                          placeholder: `YOUR NAME`,
                          max: 22,
                        }),
                      ],
                    }),
                    (0, B.jsxs)(`div`, {
                      className: `pc-exp`,
                      "data-slot": `expiry`,
                      children: [
                        (0, B.jsx)(`small`, { children: `Expires` }),
                        (0, B.jsx)(sf, { text: r, placeholder: `MM/YY` }),
                      ],
                    }),
                  ],
                }),
                (0, B.jsx)(`div`, { className: `pc-edge` }),
              ],
            }),
            (0, B.jsxs)(`div`, {
              className: `pc-face pc-back`,
              children: [
                (0, B.jsx)(lf, { skin: s, prev: c }),
                (0, B.jsx)(`div`, { className: `pc-emerald` }),
                (0, B.jsx)(`div`, { className: `pc-strip` }),
                (0, B.jsx)(`div`, {
                  className: `pc-cvv-label`,
                  children: `Security code`,
                }),
                (0, B.jsxs)(`div`, {
                  className: `pc-sign`,
                  children: [
                    (0, B.jsx)(`span`, { children: n || `Signature` }),
                    (0, B.jsx)(`b`, {
                      className: `pc-cvv ${l === `cvv` ? `lit` : ``}`,
                      children: (0, B.jsx)(sf, { text: b, placeholder: `` }),
                    }),
                  ],
                }),
                (0, B.jsx)(`p`, {
                  children: `This card is issued by Vertix. Use is subject to the cardholder agreement. Card data is tokenised and never stored on our servers.`,
                }),
                (0, B.jsx)(`span`, {
                  className: `pc-back-brand`,
                  children: (0, B.jsx)(tf, { brand: e, size: 0.9 }),
                }),
                (0, B.jsx)(`div`, { className: `pc-edge` }),
              ],
            }),
          ],
        }),
      ],
    }),
  });
}
var df = { lamp: nd, pouf: Vu, plant: Sd };
function ff({
  items: e,
  totals: t,
  promo: n,
  onQty: r,
  onPromo: i,
  onClearPromo: a,
  promoInput: o,
  spot: s,
  busy: c,
  burst: l,
  style: u,
}) {
  let [d, f] = (0, _.useState)(``),
    [p, m] = (0, _.useState)(!1),
    h = (0, _.useRef)(null),
    g = (0, _.useRef)(null),
    v = (e) => {
      let t = Wd[e.trim().toUpperCase()];
      if (!t) m(!0), Qd(h.current);
      else {
        if (g.current) {
          let { x: e, y: t } = $d(g.current);
          l(e, t, { count: 50, power: 0.75 });
        }
        m(!1), f(``), i(t);
      }
    };
  return (0, B.jsxs)(Eu.section, {
    className: `co-card co-summary`,
    style: { ...u, pointerEvents: c ? `none` : `auto` },
    initial: !1,
    animate: Yd(c),
    transition: { duration: 0.25 },
    "aria-label": `Order summary`,
    children: [
      s.id === `summary`
        ? (0, B.jsx)(`i`, { className: `co-spot` }, s.n)
        : null,
      (0, B.jsxs)(`header`, {
        className: `co-card-head rv`,
        style: { "--i": 0 },
        children: [
          (0, B.jsxs)(`div`, {
            children: [
              (0, B.jsx)(`h2`, {
                className: `co-title`,
                children: `Order summary`,
              }),
              (0, B.jsx)(`p`, {
                className: `co-sub`,
                children: `Vertix Home · Living room edit`,
              }),
            ],
          }),
          (0, B.jsxs)(
            `span`,
            { className: `pill-tag co-count`, children: [t.count, ` items`] },
            t.count
          ),
        ],
      }),
      (0, B.jsx)(`ul`, {
        className: `co-items`,
        children: e.map((e, t) => {
          let n = df[e.icon];
          return (0, B.jsxs)(
            `li`,
            {
              className: `co-item rv`,
              style: { "--i": t + 1 },
              children: [
                (0, B.jsx)(`span`, {
                  className: `co-tile`,
                  style: { "--t1": e.tone[0], "--t2": e.tone[1], color: e.ink },
                  children: (0, B.jsx)(n, { size: 24, strokeWidth: 1.7 }),
                }),
                (0, B.jsxs)(`div`, {
                  className: `co-item-text`,
                  children: [
                    (0, B.jsx)(`strong`, { children: e.name }),
                    (0, B.jsx)(`small`, { children: e.note }),
                    (0, B.jsx)(ef, {
                      className: `co-item-price`,
                      value: e.price * e.qty,
                    }),
                  ],
                }),
                (0, B.jsxs)(`div`, {
                  className: `co-qty`,
                  role: `group`,
                  "aria-label": `Quantity of ${e.name}`,
                  children: [
                    (0, B.jsx)(`button`, {
                      type: `button`,
                      onClick: () => r(e.id, -1),
                      disabled: e.qty <= 1,
                      "aria-label": `One less`,
                      children: (0, B.jsx)(cd, { size: 14, strokeWidth: 2.4 }),
                    }),
                    (0, B.jsx)(`span`, {
                      className: `co-qty-n`,
                      "aria-live": `polite`,
                      children: (0, B.jsx)(
                        `em`,
                        {
                          className: e.dir > 0 ? `up` : e.dir < 0 ? `down` : ``,
                          children: e.qty,
                        },
                        e.qty
                      ),
                    }),
                    (0, B.jsx)(`button`, {
                      type: `button`,
                      onClick: () => r(e.id, 1),
                      disabled: e.qty >= 9,
                      "aria-label": `One more`,
                      children: (0, B.jsx)(ud, { size: 14, strokeWidth: 2.4 }),
                    }),
                  ],
                }),
              ],
            },
            e.id
          );
        }),
      }),
      (0, B.jsxs)(`div`, {
        className: `co-promo-wrap rv`,
        style: { "--i": 4 },
        children: [
          s.id === `promo`
            ? (0, B.jsx)(`i`, { className: `co-spot` }, s.n)
            : null,
          n
            ? (0, B.jsxs)(`div`, {
                className: `co-promo-on`,
                children: [
                  (0, B.jsx)(`span`, {
                    className: `co-promo-ic`,
                    children: (0, B.jsx)(Zu, { size: 15, strokeWidth: 3 }),
                  }),
                  (0, B.jsxs)(`div`, {
                    children: [
                      (0, B.jsx)(`strong`, { children: n.code }),
                      (0, B.jsxs)(`small`, { children: [n.label, ` applied`] }),
                    ],
                  }),
                  (0, B.jsx)(`button`, {
                    type: `button`,
                    onClick: a,
                    "aria-label": `Remove promo code`,
                    children: (0, B.jsx)(Pd, { size: 15, strokeWidth: 2.4 }),
                  }),
                ],
              })
            : (0, B.jsxs)(B.Fragment, {
                children: [
                  (0, B.jsxs)(`form`, {
                    ref: h,
                    className: `co-promo ${p ? `bad` : ``}`,
                    onSubmit: (e) => {
                      e.preventDefault(), v(d);
                    },
                    children: [
                      (0, B.jsx)(wd, { size: 16, strokeWidth: 2 }),
                      (0, B.jsx)(`input`, {
                        ref: o,
                        value: d,
                        onChange: (e) => {
                          f(e.target.value), m(!1);
                        },
                        placeholder: `Promo code`,
                        "aria-label": `Promo code`,
                        autoComplete: `off`,
                        spellCheck: `false`,
                      }),
                      (0, B.jsx)(`button`, {
                        ref: g,
                        type: `submit`,
                        disabled: !d.trim(),
                        children: `Apply`,
                      }),
                    ],
                  }),
                  (0, B.jsxs)(`button`, {
                    type: `button`,
                    className: `co-hint`,
                    onClick: () => v(`swatlap20`),
                    children: [
                      p ? `Code not recognised — try` : `Try`,
                      ` `,
                      (0, B.jsx)(`b`, { children: `swatlap20` }),
                    ],
                  }),
                ],
              }),
        ],
      }),
      (0, B.jsxs)(`div`, {
        className: `co-break rv`,
        style: { "--i": 5 },
        children: [
          (0, B.jsxs)(`div`, {
            className: `co-row`,
            children: [
              (0, B.jsx)(`span`, { children: `Subtotal` }),
              (0, B.jsx)(ef, { value: t.subtotal }),
            ],
          }),
          (0, B.jsxs)(`div`, {
            className: `co-row`,
            children: [
              (0, B.jsx)(`span`, { children: `Shipping` }),
              (0, B.jsx)(`span`, {
                className: `pill-tag green`,
                children: `Free`,
              }),
            ],
          }),
          (0, B.jsx)(`div`, {
            className: `co-disc ${n ? `open` : ``}`,
            children: (0, B.jsxs)(`div`, {
              className: `co-row`,
              children: [
                (0, B.jsx)(`span`, { children: `Discount` }),
                (0, B.jsxs)(`span`, {
                  className: `pos`,
                  children: [`−`, (0, B.jsx)(ef, { value: t.discount })],
                }),
              ],
            }),
          }),
          (0, B.jsxs)(`div`, {
            className: `co-row`,
            children: [
              (0, B.jsx)(`span`, { children: `Tax (8%)` }),
              (0, B.jsx)(ef, { value: t.tax }),
            ],
          }),
        ],
      }),
      (0, B.jsxs)(`div`, {
        className: `co-total rv`,
        style: { "--i": 6 },
        children: [
          (0, B.jsx)(`span`, { children: `Total` }),
          (0, B.jsx)(`strong`, {
            children: (0, B.jsx)(ef, { value: t.total }),
          }),
          (0, B.jsx)(`small`, { children: `USD` }),
        ],
      }),
      (0, B.jsxs)(`div`, {
        className: `co-eta rv`,
        style: { "--i": 7 },
        children: [
          s.id === `eta`
            ? (0, B.jsx)(`i`, { className: `co-spot` }, s.n)
            : null,
          (0, B.jsx)(`span`, {
            className: `co-eta-ic`,
            children: (0, B.jsx)(Od, { size: 18, strokeWidth: 2 }),
          }),
          (0, B.jsxs)(`div`, {
            children: [
              (0, B.jsxs)(`strong`, { children: [`Arrives `, Xd] }),
              (0, B.jsx)(`small`, {
                children: `White-glove delivery · Free 30-day returns`,
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
var pf = [
  `#14917f`,
  `#3fc4ae`,
  `#ef6537`,
  `#f6c453`,
  `#ffffff`,
  `#23a15b`,
  `#7d50ea`,
  `#f68b5f`,
];
function Z({ ref: e }) {
  let t = (0, _.useRef)(null),
    n = (0, _.useRef)(null);
  return (
    (0, _.useEffect)(() => {
      let e = t.current,
        r = e.getContext(`2d`),
        i = Math.min(window.devicePixelRatio || 1, 2),
        a = [],
        o = 0,
        s = 0,
        c = 0,
        l = () => {
          (s = window.innerWidth),
            (c = window.innerHeight),
            (e.width = s * i),
            (e.height = c * i),
            r.setTransform(i, 0, 0, i, 0, 0);
        };
      l(), window.addEventListener(`resize`, l);
      let u = () => {
        r.clearRect(0, 0, s, c),
          (a = a.filter((e) => e.life > 0 && e.y < c + 40));
        for (let e of a)
          (e.vx *= 0.985),
            (e.vy = e.vy * 0.985 + 0.3),
            (e.x += e.vx),
            (e.y += e.vy),
            (e.rot += e.vr),
            (e.wob += 0.13),
            --e.life,
            r.save(),
            (r.globalAlpha = Math.min(1, e.life / 40)),
            r.translate(e.x, e.y),
            r.rotate(e.rot),
            r.scale(1, Math.cos(e.wob)),
            (r.fillStyle = e.color),
            e.round
              ? (r.beginPath(),
                r.arc(0, 0, e.s / 2.6, 0, Math.PI * 2),
                r.fill())
              : r.fillRect(-e.s / 2, -e.s / 4, e.s, e.s / 2),
            r.restore();
        o = a.length ? requestAnimationFrame(u) : 0;
      };
      return (
        (n.current = (
          e,
          t,
          { count: n = 120, power: r = 1, spread: i = 1 } = {}
        ) => {
          for (let o = 0; o < n; o++) {
            let n = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.15 * i,
              s = (6 + Math.random() * 9) * r;
            a.push({
              x: e,
              y: t,
              vx: Math.cos(n) * s,
              vy: Math.sin(n) * s,
              rot: Math.random() * Math.PI * 2,
              vr: (Math.random() - 0.5) * 0.3,
              s: 6 + Math.random() * 7,
              color: pf[o % pf.length],
              round: Math.random() > 0.7,
              life: 130 + Math.random() * 70,
              wob: Math.random() * 6,
            });
          }
          o ||= requestAnimationFrame(u);
        }),
        () => {
          cancelAnimationFrame(o),
            window.removeEventListener(`resize`, l),
            (n.current = null);
        }
      );
    }, []),
    (0, _.useImperativeHandle)(
      e,
      () => ({
        burst: (e, t, r) => {
          Zd() || n.current?.(e, t, r);
        },
      }),
      []
    ),
    (0, B.jsx)(`canvas`, {
      ref: t,
      className: `co-confetti`,
      "aria-hidden": `true`,
    })
  );
}
var mf = [
  `Card details are encrypted end-to-end…`,
  `Free white-glove delivery on this order…`,
  `Use code swatlap20 for 20% off…`,
  `Pay with Face ID in a single hold…`,
  `Protected by the Vertix buyer guarantee…`,
];
function hf(e) {
  (0, _.useEffect)(() => {
    let t = e.current;
    if (!t) return;
    let n = 0,
      r = 0,
      i = 1,
      a = 0,
      o = () => {
        let e = mf[n];
        (r += i),
          (t.textContent = e.slice(0, r)),
          (t.dataset.rest = e.slice(r));
        let s = i > 0 ? 45 + Math.random() * 55 : 20;
        i > 0 && r >= e.length
          ? ((i = -1), (s = 2200))
          : i < 0 && r <= 0 && ((i = 1), (n = (n + 1) % mf.length), (s = 450)),
          (a = window.setTimeout(o, s));
      };
    return (a = window.setTimeout(o, 1400)), () => window.clearTimeout(a);
  }, [e]);
}
function gf({ paid: e }) {
  let [t, n] = (0, _.useState)(899);
  if (
    ((0, _.useEffect)(() => {
      if (e) return;
      let t = window.setInterval(() => n((e) => (e <= 0 ? 899 : e - 1)), 1e3);
      return () => window.clearInterval(t);
    }, [e]),
    e)
  )
    return (0, B.jsxs)(`span`, {
      className: `g-timer paid`,
      children: [(0, B.jsx)(Zu, { size: 14, strokeWidth: 3 }), ` Paid`],
    });
  let r = String(Math.floor(t / 60)).padStart(2, `0`),
    i = String(t % 60).padStart(2, `0`);
  return (0, B.jsxs)(`span`, {
    className: `g-timer ${t < 60 ? `low` : ``}`,
    title: `Your items are reserved`,
    children: [(0, B.jsx)(Ed, { size: 14, strokeWidth: 2.2 }), r, `:`, i],
  });
}
function _f() {
  return (0, B.jsxs)(`svg`, {
    width: `30`,
    height: `30`,
    viewBox: `0 0 30 30`,
    fill: `none`,
    "aria-hidden": `true`,
    children: [
      (0, B.jsx)(`path`, {
        className: `g-mark`,
        d: `M7.5 10.5 15 22.5l7.5-12`,
        stroke: `#fff`,
        strokeWidth: `3.2`,
        strokeLinecap: `round`,
        strokeLinejoin: `round`,
      }),
      (0, B.jsx)(`circle`, { cx: `15`, cy: `7.4`, r: `2.4`, fill: `#fff` }),
    ],
  });
}
function vf({ count: e, paid: t, onBag: n }) {
  let r = (0, _.useRef)(null);
  return (
    hf(r),
    (0, B.jsxs)(`header`, {
      className: `g-topbar`,
      children: [
        (0, B.jsxs)(`div`, {
          className: `g-hello`,
          children: [
            (0, B.jsx)(`span`, {
              className: `g-avatar`,
              children: (0, B.jsx)(_f, {}),
            }),
            (0, B.jsx)(`strong`, { children: `Vertix Checkout` }),
          ],
        }),
        (0, B.jsxs)(`div`, {
          className: `g-ask`,
          role: `status`,
          children: [
            (0, B.jsxs)(`span`, {
              className: `g-orb`,
              "aria-hidden": `true`,
              children: [
                (0, B.jsx)(`i`, {}),
                (0, B.jsx)(`i`, {}),
                (0, B.jsx)(`i`, {}),
              ],
            }),
            (0, B.jsx)(`span`, {
              className: `g-typed`,
              ref: r,
              "data-rest": ``,
            }),
            (0, B.jsx)(gf, { paid: t }),
          ],
        }),
        (0, B.jsxs)(`button`, {
          type: `button`,
          className: `g-bell`,
          onClick: n,
          "aria-label": `Bag, ${e} items`,
          children: [
            (0, B.jsx)(vd, { size: 22, strokeWidth: 1.9 }),
            (0, B.jsx)(`em`, { className: `g-count`, children: e }, e),
          ],
        }),
      ],
    })
  );
}
var yf = [
  { id: `card`, label: `Card`, Icon: $u },
  { id: `wallet`, label: `Face ID wallet`, Icon: md },
  { id: `bank`, label: `Bank transfer`, Icon: id },
];
function bf({ method: e, onChange: t, onPromo: n, locked: r }) {
  let i = (0, _.useRef)(null),
    a = (0, _.useRef)(null);
  return (
    (0, _.useLayoutEffect)(() => {
      let t = () => {
        let t = a.current,
          n = i.current?.querySelector(`[data-rail="${e}"]`);
        t &&
          n &&
          (t.style.transform = `translate(${n.offsetLeft}px, ${n.offsetTop}px)`);
      };
      t();
      let n = new ResizeObserver(t);
      return n.observe(i.current), () => n.disconnect();
    }, [e]),
    (0, B.jsx)(`aside`, {
      className: `g-rail`,
      "aria-label": `Payment method`,
      children: (0, B.jsxs)(`nav`, {
        className: `g-rail-pill ${r ? `locked` : ``}`,
        ref: i,
        children: [
          (0, B.jsx)(`span`, { className: `g-rail-ind`, ref: a }),
          (0, B.jsx)(`div`, {
            className: `g-rail-top`,
            children: yf.map((n, r) =>
              (0, B.jsx)(
                `button`,
                {
                  type: `button`,
                  "data-rail": n.id,
                  "data-tip": n.label,
                  className: `g-rail-btn ${e === n.id ? `on` : ``}`,
                  style: { "--i": r },
                  "aria-label": n.label,
                  "aria-pressed": e === n.id,
                  onClick: () => t(n.id),
                  children: (0, B.jsx)(n.Icon, { size: 21, strokeWidth: 2 }),
                },
                n.id
              )
            ),
          }),
          (0, B.jsx)(`span`, {
            className: `g-rail-sep`,
            "aria-hidden": `true`,
          }),
          (0, B.jsx)(`div`, {
            className: `g-rail-low`,
            children: (0, B.jsx)(`button`, {
              type: `button`,
              "data-tip": `Promo code`,
              className: `g-rail-btn`,
              style: { "--i": yf.length },
              "aria-label": `Promo code`,
              onClick: n,
              children: (0, B.jsx)(wd, { size: 20, strokeWidth: 2 }),
            }),
          }),
        ],
      }),
    })
  );
}
var xf = [
    { id: `bag`, label: `Bag` },
    { id: `delivery`, label: `Delivery` },
    { id: `payment`, label: `Payment` },
    { id: `done`, label: `Done` },
  ],
  Sf = [
    {
      Icon: ed,
      title: `End-to-end encryption`,
      text: `Card data is tokenised before it leaves this page.`,
    },
    {
      Icon: gd,
      title: `3-D Secure 2`,
      text: `Your bank confirms it’s really you.`,
    },
    {
      Icon: qu,
      title: `Buyer guarantee`,
      text: `Full refund if your order never arrives.`,
    },
  ];
function Cf({ step: e, paid: t, onStep: n }) {
  let r = (0, _.useRef)(null),
    i = (0, _.useRef)(null),
    a = (0, _.useRef)(null),
    [o, s] = (0, _.useState)(!1);
  return (
    (0, _.useLayoutEffect)(() => {
      let t = () => {
        let t = r.current?.querySelector(`[data-tab="${e}"]`),
          n = i.current;
        n &&
          t &&
          ((n.style.width = `${t.offsetWidth}px`),
          (n.style.transform = `translateX(${t.offsetLeft}px)`));
      };
      t();
      let n = new ResizeObserver(t);
      return n.observe(r.current), () => n.disconnect();
    }, [e, t]),
    (0, _.useEffect)(() => {
      if (!o) return;
      let e = (e) => {
          a.current?.contains(e.target) || s(!1);
        },
        t = (e) => e.key === `Escape` && s(!1);
      return (
        document.addEventListener(`pointerdown`, e),
        document.addEventListener(`keydown`, t),
        () => {
          document.removeEventListener(`pointerdown`, e),
            document.removeEventListener(`keydown`, t);
        }
      );
    }, [o]),
    (0, B.jsxs)(`div`, {
      className: `g-dock`,
      children: [
        (0, B.jsxs)(`nav`, {
          className: `g-tabs`,
          ref: r,
          "aria-label": `Checkout steps`,
          children: [
            (0, B.jsx)(`span`, { className: `g-tabs-ind`, ref: i }),
            xf.map((r, i) => {
              let a =
                r.id === `bag` ||
                r.id === `delivery` ||
                (t && r.id === `payment`);
              return (0, B.jsxs)(
                `button`,
                {
                  type: `button`,
                  "data-tab": r.id,
                  className: `${e === r.id ? `on` : ``} ${a ? `done` : ``}`,
                  style: { "--i": i },
                  disabled: r.id === `done` && !t,
                  onClick: () => n(r.id),
                  "aria-current": e === r.id ? `step` : void 0,
                  children: [
                    a
                      ? (0, B.jsx)(`span`, {
                          className: `g-tick`,
                          children: (0, B.jsx)(Zu, {
                            size: 12,
                            strokeWidth: 3.2,
                          }),
                        })
                      : null,
                    r.label,
                  ],
                },
                r.id
              );
            }),
          ],
        }),
        (0, B.jsxs)(`div`, {
          className: `anchor`,
          ref: a,
          children: [
            (0, B.jsx)(`button`, {
              type: `button`,
              className: `g-plus ${o ? `on` : ``}`,
              onClick: () => s((e) => !e),
              "aria-label": `Why this checkout is secure`,
              "aria-expanded": o,
              children: (0, B.jsx)(gd, { size: 22, strokeWidth: 2 }),
            }),
            o
              ? (0, B.jsxs)(`div`, {
                  className: `pop g-quick`,
                  role: `dialog`,
                  "aria-label": `Checkout security`,
                  children: [
                    (0, B.jsxs)(`div`, {
                      className: `pop-head`,
                      children: [
                        (0, B.jsx)(`strong`, {
                          children: `Protected checkout`,
                        }),
                        (0, B.jsx)(`span`, {
                          className: `pill-tag green`,
                          children: `Verified`,
                        }),
                      ],
                    }),
                    Sf.map(({ Icon: e, title: t, text: n }, r) =>
                      (0, B.jsxs)(
                        `div`,
                        {
                          className: `sec-row`,
                          style: { "--i": r },
                          children: [
                            (0, B.jsx)(`span`, {
                              children: (0, B.jsx)(e, {
                                size: 17,
                                strokeWidth: 2,
                              }),
                            }),
                            (0, B.jsxs)(`div`, {
                              children: [
                                (0, B.jsx)(`strong`, { children: t }),
                                (0, B.jsx)(`small`, { children: n }),
                              ],
                            }),
                          ],
                        },
                        t
                      )
                    ),
                  ],
                })
              : null,
          ],
        }),
      ],
    })
  );
}
var wf = {
  idle: [
    `Hold to pay with Face ID`,
    `Press and hold — we’ll scan and confirm in a blink.`,
  ],
  hold: [`Keep holding…`, `Get ready to look at your camera.`],
  scan: [`Scanning…`, `Matching your face to this device.`],
  ok: [`Verified`, `Sending your payment securely.`],
};
function Tf({ total: e, skin: t, onPay: n }) {
  let [r, i] = (0, _.useState)(`idle`),
    a = (0, _.useRef)([]);
  (0, _.useEffect)(() => {
    let e = a.current;
    return () => e.forEach(window.clearTimeout);
  }, []);
  let o = (e, t) => a.current.push(window.setTimeout(e, t)),
    s = () => {
      r === `idle` &&
        (i(`hold`),
        o(() => {
          i(`scan`),
            o(() => {
              i(`ok`), o(n, 520);
            }, 1300);
        }, 1100));
    },
    c = () => {
      r === `hold` &&
        (a.current.forEach(window.clearTimeout),
        (a.current.length = 0),
        i(`idle`));
    },
    l = {
      idle: `Hold to pay ${Vd(e)}`,
      hold: `Keep holding…`,
      scan: `Scanning…`,
      ok: `Verified`,
    }[r];
  return (0, B.jsxs)(`div`, {
    className: `co-wallet is-${r}`,
    children: [
      (0, B.jsxs)(`div`, {
        className: `co-wallet-hero`,
        children: [
          (0, B.jsxs)(`div`, {
            className: `co-faceid`,
            "aria-hidden": `true`,
            children: [
              (0, B.jsx)(`i`, { className: `co-faceid-pulse` }),
              (0, B.jsx)(`i`, { className: `co-faceid-pulse p2` }),
              (0, B.jsxs)(`svg`, {
                className: `co-faceid-ring`,
                viewBox: `0 0 120 120`,
                children: [
                  (0, B.jsx)(`circle`, {
                    className: `trk`,
                    cx: `60`,
                    cy: `60`,
                    r: `54`,
                  }),
                  (0, B.jsx)(`circle`, {
                    className: `arc`,
                    cx: `60`,
                    cy: `60`,
                    r: `54`,
                    pathLength: `100`,
                  }),
                ],
              }),
              (0, B.jsxs)(`span`, {
                className: `co-faceid-core`,
                children: [
                  (0, B.jsx)(md, {
                    size: 58,
                    strokeWidth: 1.5,
                    className: `co-faceid-face`,
                  }),
                  (0, B.jsx)(Zu, {
                    size: 50,
                    strokeWidth: 2.6,
                    className: `co-faceid-ok`,
                  }),
                  (0, B.jsx)(`i`, { className: `co-faceid-scan` }),
                ],
              }),
            ],
          }),
          (0, B.jsxs)(`div`, {
            className: `co-wallet-copy`,
            "aria-live": `polite`,
            children: [
              (0, B.jsx)(`strong`, { children: wf[r][0] }, `t-${r}`),
              (0, B.jsx)(`p`, { children: wf[r][1] }, `p-${r}`),
            ],
          }),
        ],
      }),
      (0, B.jsxs)(`div`, {
        className: `co-saved`,
        children: [
          (0, B.jsx)(`span`, {
            className: `co-saved-card`,
            style: { background: Jd(qd[t].c) },
          }),
          (0, B.jsxs)(`div`, {
            children: [
              (0, B.jsx)(`strong`, { children: `Vertix Platinum` }),
              (0, B.jsx)(`small`, { children: `Visa •••• 4242` }),
            ],
          }),
          (0, B.jsx)(`span`, {
            className: `pill-tag accent`,
            children: `Default`,
          }),
        ],
      }),
      (0, B.jsxs)(`button`, {
        type: `button`,
        className: `co-hold`,
        onPointerDown: s,
        onPointerUp: c,
        onPointerLeave: c,
        onPointerCancel: c,
        onContextMenu: (e) => e.preventDefault(),
        onKeyDown: (e) => {
          (e.key !== ` ` && e.key !== `Enter`) ||
            e.repeat ||
            (e.preventDefault(), s());
        },
        onKeyUp: (e) => (e.key === ` ` || e.key === `Enter`) && c(),
        children: [
          (0, B.jsx)(`span`, { className: `co-hold-fill` }),
          (0, B.jsxs)(`span`, {
            className: `co-hold-label`,
            children: [
              r === `ok`
                ? (0, B.jsx)(Zu, { size: 17, strokeWidth: 3 })
                : (0, B.jsx)(md, { size: 18, strokeWidth: 2 }),
              l,
            ],
          }),
        ],
      }),
    ],
  });
}
var Ef = [
    {
      id: `meridian`,
      name: `Meridian Bank`,
      acct: `Checking •••• 2210`,
      initials: `M`,
      bg: `linear-gradient(140deg, #5aa7ff, #2448c9)`,
    },
    {
      id: `northwind`,
      name: `Northwind Credit Union`,
      acct: `Savings •••• 8841`,
      initials: `N`,
      bg: `linear-gradient(140deg, #3fc4ae, #0b6e60)`,
    },
    {
      id: `harbor`,
      name: `Harbor & Co.`,
      acct: `Checking •••• 0193`,
      initials: `H`,
      bg: `linear-gradient(140deg, #f57d4c, #c2410c)`,
    },
  ],
  Df = [
    `Pick the account to pay from`,
    `Approve the request in your bank’s app`,
    `Done — confirmed instantly, no card needed`,
  ];
function Of({ total: e, onPay: t }) {
  let [n, r] = (0, _.useState)(Ef[0].id);
  return (0, B.jsxs)(`div`, {
    className: `co-bank`,
    children: [
      (0, B.jsx)(`div`, {
        className: `co-bank-list`,
        role: `radiogroup`,
        "aria-label": `Choose your bank`,
        children: Ef.map((e, t) =>
          (0, B.jsxs)(
            `button`,
            {
              type: `button`,
              role: `radio`,
              "aria-checked": n === e.id,
              className: `co-bank-row ${n === e.id ? `on` : ``}`,
              style: { "--i": t },
              onClick: () => r(e.id),
              children: [
                (0, B.jsx)(`span`, {
                  className: `co-bank-logo`,
                  style: { background: e.bg },
                  children: e.initials,
                }),
                (0, B.jsxs)(`span`, {
                  className: `co-bank-text`,
                  children: [
                    (0, B.jsx)(`strong`, { children: e.name }),
                    (0, B.jsx)(`small`, { children: e.acct }),
                  ],
                }),
                (0, B.jsx)(`span`, {
                  className: `pill-tag green`,
                  children: `Instant`,
                }),
                (0, B.jsx)(`span`, {
                  className: `co-radio`,
                  children: (0, B.jsx)(Zu, { size: 12, strokeWidth: 3.4 }),
                }),
              ],
            },
            e.id
          )
        ),
      }),
      (0, B.jsx)(`ol`, {
        className: `co-steps`,
        "aria-label": `How bank transfer works`,
        children: Df.map((e, t) =>
          (0, B.jsxs)(
            `li`,
            {
              style: { "--i": t },
              children: [(0, B.jsx)(`span`, { children: t + 1 }), e],
            },
            e
          )
        ),
      }),
      (0, B.jsxs)(`p`, {
        className: `co-note`,
        children: [
          (0, B.jsx)(od, { size: 14, strokeWidth: 2.2 }),
          ` Your bank login never touches this page.`,
        ],
      }),
      (0, B.jsx)(nf, {
        amount: e,
        label: `Pay by bank`,
        onClick: () => t(Ef.find((e) => e.id === n)),
      }),
    ],
  });
}
var kf = { type: `spring`, stiffness: 100, damping: 20 },
  Af = 175,
  jf = {
    name: `swatlap`,
    number: `4242424242424242`,
    expiry: `1228`,
    cvv: `123`,
  },
  Mf = {
    idle: [`Complete`, `your`, `order`],
    processing: [`Securing`, `your`, `payment`],
    success: [`You’re`, `all`, `set`],
  },
  Nf = [
    `Encrypting card details…`,
    `Contacting your bank…`,
    `Confirming payment…`,
  ],
  Pf = {
    card: [`Payment details`, `Enter your card to complete the purchase`],
    wallet: [`Face ID wallet`, `Your saved card, confirmed with a glance`],
    bank: [`Bank transfer`, `Pay straight from your account`],
  },
  Ff = {
    initial: { opacity: 0, y: 14, filter: `blur(6px)` },
    animate: { opacity: 1, y: 0, filter: `blur(0px)` },
    exit: { opacity: 0, y: -10, filter: `blur(6px)` },
    transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
  };
function If({ onBack: e, onComplete: t }) {
  let [n, r] = (0, _.useState)(`swatlap`),
    [i, a] = (0, _.useState)(``),
    [o, s] = (0, _.useState)(`12/28`),
    [c, l] = (0, _.useState)(``),
    [u, d] = (0, _.useState)(!1),
    [f, p] = (0, _.useState)(!0),
    [m, h] = (0, _.useState)({}),
    [g, v] = (0, _.useState)(null),
    [y, b] = (0, _.useState)(!1),
    [x, S] = (0, _.useState)(!1),
    [ee, te] = (0, _.useState)(`teal`),
    [C, ne] = (0, _.useState)(`teal`),
    [w, re] = (0, _.useState)(Ud),
    [ie, ae] = (0, _.useState)(null),
    [oe, se] = (0, _.useState)(`card`),
    [ce, le] = (0, _.useState)(`idle`),
    [T, ue] = (0, _.useState)({ x: 0, y: 0, h: 0 }),
    [de, fe] = (0, _.useState)(null),
    [pe, me] = (0, _.useState)(0),
    [he, ge] = (0, _.useState)(`payment`),
    [_e, ve] = (0, _.useState)({ id: null, n: 0 }),
    [ye, be] = (0, _.useState)(0),
    [xe, Se] = (0, _.useState)(!1),
    Ce = (0, _.useRef)(null),
    we = (0, _.useRef)(null),
    E = (0, _.useRef)(null),
    D = (0, _.useRef)(null),
    Te = (0, _.useRef)(null),
    Ee = (0, _.useRef)(null),
    De = (0, _.useRef)([]),
    Oe = Id(i),
    ke = Fd[Oe],
    O = (0, _.useMemo)(() => Kd(w, ie), [w, ie]),
    k = ce !== `idle`,
    Ae = ce === `success`,
    je = (0, _.useCallback)((e, t) => {
      De.current.push(window.setTimeout(e, t));
    }, []);
  (0, _.useEffect)(() => {
    let e = De.current;
    return () => e.forEach(window.clearTimeout);
  }, []),
    (0, _.useEffect)(() => {
      let e = window.setTimeout(() => Se(!0), 2400);
      return () => window.clearTimeout(e);
    }, []);
  let A = (e) => ve((t) => ({ id: e, n: t.n + 1 })),
    Me = (0, _.useCallback)(() => {
      let e = Ce.current,
        t = we.current;
      if (!e || !t) return { x: 0, y: 0, h: 0 };
      let n = t.offsetHeight;
      if (
        getComputedStyle(e).gridTemplateColumns.split(` `).filter(Boolean)
          .length < 2
      )
        return { x: 0, y: 0, h: n };
      let r = e.getBoundingClientRect(),
        i = t.getBoundingClientRect(),
        a = i.width / t.offsetWidth || 1,
        o = Math.max(r.top, 0),
        s = Math.min(r.bottom, window.innerHeight);
      return {
        x: Math.round((r.left + r.width / 2 - (i.left + i.width / 2)) / a),
        y: Math.round(((o + s) / 2 - (i.top + i.height / 2)) / a - Af),
        h: n,
      };
    }, []);
  (0, _.useEffect)(() => {
    if (!k) return;
    let e = () => ue(Me());
    return (
      window.addEventListener(`resize`, e),
      () => window.removeEventListener(`resize`, e)
    );
  }, [k, Me]);
  let Ne = (e, r = {}) => {
      if (k) return;
      let a = r.brand ?? Oe,
        s = r.last4 ?? i.slice(-4),
        c = r.bank
          ? `${r.bank.name} · ${r.bank.acct.slice(-4)}`
          : `${Fd[a].label} •••• ${s}`,
        l = {
          id: `VX-${Math.floor(1e4 + Math.random() * 9e4)}`,
          via: c,
          total: O.total,
          date: new Date().toLocaleString(`en-US`, {
            month: `short`,
            day: `numeric`,
            hour: `numeric`,
            minute: `2-digit`,
          }),
        };
      document.activeElement?.blur?.(),
        v(null),
        b(!1),
        ue(Me()),
        me(0),
        ge(`payment`),
        le(`processing`),
        je(() => me(1), 680),
        je(() => me(2), 1360),
        je(() => {
          fe(l),
            le(`success`),
            ge(`done`),
            t?.({
              method: e,
              orderId: l.id,
              total: l.total,
              paidWith: l.via,
              ...(e === `card`
                ? { cardName: n, cardNumber: Rd(i, Oe), expiry: o }
                : {}),
            });
        }, 2e3);
    },
    Pe = (e) => {
      if ((e.preventDefault(), k || x)) return;
      let t = {};
      n.trim().length < 2 && (t.name = `Add the name on your card`),
        i.length !== Ld(Oe) && (t.number = `Incomplete number`),
        Bd(o) || (t.expiry = `Invalid date`),
        c.length !== ke.cvv && (t.cvv = `${ke.cvv} digits`);
      let r = Object.keys(t);
      r.length
        ? (h(t),
          r.forEach((e) => Qd(E.current?.querySelector(`[data-field="${e}"]`))),
          Qd(we.current?.querySelector(`.pc`)))
        : (h({}), Ne(`card`));
    },
    Fe = () => {
      De.current.forEach(window.clearTimeout),
        (De.current.length = 0),
        le(`idle`),
        fe(null),
        a(``),
        l(``),
        b(!1),
        S(!1),
        ge(`payment`),
        ue((e) => ({ ...e, x: 0, y: 0 })),
        be((e) => e + 1);
    },
    Ie = (e) => m[e] && h((t) => ({ ...t, [e]: void 0 })),
    Le = (e) => {
      let t = e.target.value.replace(/\D/g, ``);
      a(t.slice(0, Ld(Id(t)))), Ie(`number`);
    },
    Re = (e) => {
      s(zd(e.target.value)), Ie(`expiry`);
    },
    ze = (e) => {
      let t = e.target.value.replace(/\D/g, ``).slice(0, ke.cvv);
      l(t), Ie(`cvv`), t.length === ke.cvv && je(() => b(!1), 350);
    },
    Be = (e) => () => {
      v(e), b(e === `cvv`), ge(`payment`);
    },
    Ve = (e) => () => {
      v((t) => (t === e ? null : t)), e === `cvv` && b(!1);
    },
    He = () => {
      if (k || x) return;
      S(!0), h({}), r(``), a(``), s(``), l(``), b(!1), ge(`payment`);
      let e = 120,
        t = (t, n, r) => {
          for (let i = 1; i <= t.length; i++) {
            let a = t.slice(0, i);
            je(() => n(a), (e += r));
          }
        };
      je(() => v(`name`), e),
        t(jf.name, r, 75),
        je(() => v(`number`), (e += 280)),
        t(jf.number, a, 55),
        je(() => v(`expiry`), (e += 280)),
        t(jf.expiry, (e) => s(zd(e)), 95),
        je(() => {
          v(`cvv`), b(!0);
        }, (e += 320)),
        t(jf.cvv, l, 130),
        je(() => {
          b(!1), v(null), S(!1);
        }, (e += 650));
    },
    Ue = (e) => {
      e !== ee && (ne(ee), te(e));
    },
    We = (e) => {
      k || x || (se(e), v(null), b(!1), ge(`payment`));
    },
    Ge = (e) => {
      (e !== `done` || Ae) &&
        (ge(e),
        k ||
          (e === `bag` && A(`summary`),
          e === `delivery` && A(`eta`),
          e === `payment` && A(`form`)));
    },
    Ke = (e, t) =>
      re((n) =>
        n.map((n) =>
          n.id === e
            ? { ...n, qty: Math.min(9, Math.max(1, n.qty + t)), dir: t }
            : n
        )
      ),
    qe = (e) => {
      let t = D.current;
      if (!t || e.pointerType === `touch`) return;
      let n = t.getBoundingClientRect();
      t.style.setProperty(`--mx`, `${((e.clientX - n.left) / n.width) * 100}%`),
        t.style.setProperty(
          `--my`,
          `${((e.clientY - n.top) / n.height) * 100}%`
        );
    },
    Je = (e) => `co-field ${m[e] ? `bad` : ``} ${g === e ? `is-focus` : ``}`,
    Ye = T.y + T.h / 2;
  return (0, B.jsxs)(B.Fragment, {
    children: [
      (0, B.jsxs)(`div`, {
        className: `gp-ambient-orbs`,
        "aria-hidden": `true`,
        children: [
          (0, B.jsx)(`div`, { className: `gp-orb gp-orb-1` }),
          (0, B.jsx)(`div`, { className: `gp-orb gp-orb-2` }),
          (0, B.jsx)(`div`, { className: `gp-orb gp-orb-3` }),
        ],
      }),
      (0, B.jsxs)(`div`, {
        className: `shell ${xe ? `settled` : ``}`,
        children: [
          (0, B.jsx)(vf, {
            count: O.count,
            paid: Ae,
            onBag: () => {
              ge(`bag`), k || A(`summary`);
            },
          }),
          (0, B.jsxs)(`div`, {
            className: `frame`,
            children: [
              (0, B.jsx)(bf, {
                method: oe,
                onChange: We,
                locked: k,
                onPromo: () => {
                  k || (A(`promo`), Te.current?.focus());
                },
              }),
              (0, B.jsxs)(`main`, {
                className: `g-panel`,
                ref: D,
                onPointerMove: qe,
                children: [
                  (0, B.jsx)(`span`, {
                    className: `g-panel-light`,
                    "aria-hidden": `true`,
                  }),
                  (0, B.jsxs)(`header`, {
                    className: `co-head`,
                    children: [
                      (0, B.jsxs)(`div`, {
                        className: `co-head-text`,
                        children: [
                          (0, B.jsx)(
                            `h1`,
                            {
                              "aria-label": Mf[ce].join(` `),
                              children: Mf[ce].map((e, t) =>
                                (0, B.jsx)(
                                  `span`,
                                  {
                                    className: `co-word`,
                                    style: { "--i": t },
                                    "aria-hidden": `true`,
                                    children: e,
                                  },
                                  e
                                )
                              ),
                            },
                            ce
                          ),
                          (0, B.jsxs)(`p`, {
                            className: `rv`,
                            style: { "--i": 3 },
                            children: [
                              `Vertix Home · `,
                              O.count,
                              ` items · Protected end-to-end`,
                            ],
                          }),
                        ],
                      }),
                      (0, B.jsxs)(`div`, {
                        className: `co-head-actions rv`,
                        style: { "--i": 4 },
                        children: [
                          (0, B.jsxs)(`span`, {
                            className: `co-secure`,
                            children: [
                              (0, B.jsx)(gd, { size: 16, strokeWidth: 2.2 }),
                              ` 256-bit secured`,
                            ],
                          }),
                          e
                            ? (0, B.jsxs)(`button`, {
                                type: `button`,
                                className: `btn glass`,
                                onClick: e,
                                children: [
                                  (0, B.jsx)(Uu, {
                                    size: 16,
                                    strokeWidth: 2.2,
                                  }),
                                  ` Back to bag`,
                                ],
                              })
                            : null,
                        ],
                      }),
                    ],
                  }),
                  (0, B.jsxs)(`div`, {
                    className: `co-grid`,
                    ref: Ce,
                    children: [
                      (0, B.jsxs)(`section`, {
                        className: `co-stage`,
                        "aria-label": `Card preview`,
                        children: [
                          (0, B.jsxs)(Eu.div, {
                            className: `co-stage-head`,
                            initial: !1,
                            animate: { opacity: +!k, y: k ? -10 : 0 },
                            transition: { duration: 0.25 },
                            style: { pointerEvents: k ? `none` : `auto` },
                            children: [
                              (0, B.jsxs)(`div`, {
                                className: `co-stage-title rv`,
                                style: { "--i": 0 },
                                children: [
                                  (0, B.jsx)(`span`, {
                                    children: `Paying with`,
                                  }),
                                  (0, B.jsx)(`strong`, {
                                    children: `Vertix Platinum`,
                                  }),
                                ],
                              }),
                              (0, B.jsx)(`div`, {
                                className: `co-skins rv`,
                                style: { "--i": 1 },
                                role: `radiogroup`,
                                "aria-label": `Card colour`,
                                children: Object.entries(qd).map(([e, t], n) =>
                                  (0, B.jsx)(
                                    `button`,
                                    {
                                      type: `button`,
                                      role: `radio`,
                                      "aria-checked": ee === e,
                                      "aria-label": t.label,
                                      title: t.label,
                                      className: `co-skin ${
                                        ee === e ? `on` : ``
                                      }`,
                                      style: { "--sk": Jd(t.c), "--k": n },
                                      onClick: () => Ue(e),
                                    },
                                    e
                                  )
                                ),
                              }),
                            ],
                          }),
                          (0, B.jsxs)(`div`, {
                            className: `co-stack`,
                            ref: we,
                            children: [
                              (0, B.jsx)(`span`, {
                                className: `co-ghost g1 ${k ? `gone` : ``}`,
                              }),
                              (0, B.jsx)(`span`, {
                                className: `co-ghost g2 ${k ? `gone` : ``}`,
                              }),
                              (0, B.jsx)(`div`, {
                                className: `co-float tl ${k ? `gone` : ``}`,
                                children: (0, B.jsxs)(`div`, {
                                  className: `co-float-in gp-float-tl`,
                                  children: [
                                    (0, B.jsx)(gd, {
                                      size: 15,
                                      strokeWidth: 2.2,
                                    }),
                                    ` 3-D Secure`,
                                  ],
                                }),
                              }),
                              (0, B.jsx)(`div`, {
                                className: `co-float br ${k ? `gone` : ``}`,
                                children: (0, B.jsxs)(`div`, {
                                  className: `co-float-in gp-float-br`,
                                  children: [
                                    (0, B.jsx)(Md, {
                                      size: 15,
                                      strokeWidth: 2.2,
                                      style: { transform: `rotate(90deg)` },
                                    }),
                                    ` Tap to pay`,
                                  ],
                                }),
                              }),
                              (0, B.jsx)(Eu.div, {
                                className: `co-mover`,
                                initial: !1,
                                animate: {
                                  x: k ? T.x : 0,
                                  y: k ? T.y : 0,
                                  scale: Ae ? [1, 1.06, 1] : 1,
                                },
                                transition: {
                                  x: kf,
                                  y: kf,
                                  scale: { duration: 0.6, ease: `easeInOut` },
                                },
                                children: (0, B.jsx)(uf, {
                                  brand: Oe,
                                  digits: i,
                                  name: n,
                                  expiry: o,
                                  cvv: c,
                                  showCvv: u,
                                  flipped: y,
                                  skin: ee,
                                  prevSkin: C,
                                  focus: g,
                                  phase: ce,
                                }),
                              }),
                              (0, B.jsxs)(Lc, {
                                children: [
                                  ce === `processing`
                                    ? (0, B.jsxs)(
                                        Eu.div,
                                        {
                                          className: `co-status`,
                                          initial: {
                                            opacity: 0,
                                            x: T.x,
                                            y: Ye + 6,
                                          },
                                          animate: {
                                            opacity: 1,
                                            x: T.x,
                                            y: Ye + 32,
                                          },
                                          exit: {
                                            opacity: 0,
                                            transition: { duration: 0.15 },
                                          },
                                          transition: kf,
                                          children: [
                                            (0, B.jsx)(`div`, {
                                              className: `co-spinner`,
                                            }),
                                            (0, B.jsx)(`h3`, {
                                              children: `Processing Secure Transaction...`,
                                            }),
                                            (0, B.jsx)(
                                              `p`,
                                              {
                                                className: `co-proc-step`,
                                                children: Nf[pe],
                                              },
                                              pe
                                            ),
                                            (0, B.jsx)(`div`, {
                                              className: `co-proc-bar`,
                                              children: (0, B.jsx)(`i`, {}),
                                            }),
                                          ],
                                        },
                                        `processing`
                                      )
                                    : null,
                                  Ae && de
                                    ? (0, B.jsxs)(
                                        Eu.div,
                                        {
                                          className: `co-status ok`,
                                          initial: {
                                            opacity: 0,
                                            scale: 0.92,
                                            x: T.x,
                                            y: Ye + 6,
                                          },
                                          animate: {
                                            opacity: 1,
                                            scale: 1,
                                            x: T.x,
                                            y: Ye + 24,
                                          },
                                          exit: {
                                            opacity: 0,
                                            scale: 0.96,
                                            transition: { duration: 0.2 },
                                          },
                                          transition: {
                                            type: `spring`,
                                            stiffness: 150,
                                            damping: 15,
                                          },
                                          children: [
                                            (0, B.jsx)(`div`, {
                                              className: `co-check`,
                                              children: (0, B.jsxs)(`svg`, {
                                                width: `64`,
                                                height: `64`,
                                                viewBox: `0 0 100 100`,
                                                style: { overflow: `visible` },
                                                children: [
                                                  (0, B.jsx)(Eu.path, {
                                                    d: `M 65 15 A 38 38 0 1 0 85 35`,
                                                    fill: `none`,
                                                    stroke: `#10b981`,
                                                    strokeWidth: `6`,
                                                    strokeLinecap: `round`,
                                                    initial: {
                                                      pathLength: 0,
                                                      opacity: 0,
                                                    },
                                                    animate: {
                                                      pathLength: 1,
                                                      opacity: 1,
                                                    },
                                                    transition: {
                                                      pathLength: {
                                                        duration: 0.7,
                                                        ease: `easeInOut`,
                                                      },
                                                      opacity: {
                                                        duration: 0.2,
                                                      },
                                                    },
                                                  }),
                                                  (0, B.jsx)(Eu.path, {
                                                    d: `M 32 50 L 46 65 L 78 28`,
                                                    fill: `none`,
                                                    stroke: `#10b981`,
                                                    strokeWidth: `6`,
                                                    strokeLinecap: `round`,
                                                    strokeLinejoin: `round`,
                                                    initial: {
                                                      pathLength: 0,
                                                      opacity: 0,
                                                    },
                                                    animate: {
                                                      pathLength: 1,
                                                      opacity: 1,
                                                    },
                                                    transition: {
                                                      pathLength: {
                                                        duration: 0.5,
                                                        ease: `easeOut`,
                                                        delay: 0.35,
                                                      },
                                                      opacity: {
                                                        duration: 0.2,
                                                        delay: 0.35,
                                                      },
                                                    },
                                                  }),
                                                ],
                                              }),
                                            }),
                                            (0, B.jsx)(`h3`, {
                                              children: `Payment Successful!`,
                                            }),
                                            (0, B.jsxs)(`p`, {
                                              children: [
                                                `Your payment of `,
                                                (0, B.jsx)(`strong`, {
                                                  children: Vd(de.total),
                                                }),
                                                ` was processed securely.`,
                                              ],
                                            }),
                                            (0, B.jsx)(`dl`, {
                                              className: `co-receipt`,
                                              children: [
                                                [`Order`, de.id],
                                                [`Paid with`, de.via],
                                                [`Date`, de.date],
                                              ].map(([e, t], n) =>
                                                (0, B.jsxs)(
                                                  `div`,
                                                  {
                                                    style: { "--i": n },
                                                    children: [
                                                      (0, B.jsx)(`dt`, {
                                                        children: e,
                                                      }),
                                                      (0, B.jsx)(`dd`, {
                                                        children: t,
                                                      }),
                                                    ],
                                                  },
                                                  e
                                                )
                                              ),
                                            }),
                                            (0, B.jsxs)(`button`, {
                                              type: `button`,
                                              className: `co-return`,
                                              onClick: Fe,
                                              children: [
                                                (0, B.jsx)(fd, {
                                                  size: 14,
                                                  strokeWidth: 2.4,
                                                }),
                                                (0, B.jsx)(`span`, {
                                                  children: `Make Another Payment`,
                                                }),
                                              ],
                                            }),
                                          ],
                                        },
                                        `success`
                                      )
                                    : null,
                                ],
                              }),
                            ],
                          }),
                          (0, B.jsxs)(Eu.div, {
                            className: `co-stage-foot`,
                            initial: !1,
                            animate: { opacity: +!k },
                            transition: { duration: 0.2 },
                            style: { pointerEvents: k ? `none` : `auto` },
                            children: [
                              (0, B.jsxs)(`button`, {
                                type: `button`,
                                className: `co-flip rv ${y ? `on` : ``}`,
                                style: { "--i": 2 },
                                onClick: () => b((e) => !e),
                                children: [
                                  (0, B.jsx)(fd, {
                                    size: 14,
                                    strokeWidth: 2.4,
                                  }),
                                  (0, B.jsx)(`span`, {
                                    children: y ? `Show Front` : `Flip to CVV`,
                                  }),
                                ],
                              }),
                              (0, B.jsxs)(`div`, {
                                className: `co-badges rv`,
                                style: { "--i": 3 },
                                children: [
                                  (0, B.jsxs)(`span`, {
                                    children: [
                                      (0, B.jsx)(gd, {
                                        size: 15,
                                        strokeWidth: 2.2,
                                        color: `#10b981`,
                                      }),
                                      ` 256-Bit SSL Encrypted`,
                                    ],
                                  }),
                                  (0, B.jsxs)(`span`, {
                                    children: [
                                      (0, B.jsx)(od, {
                                        size: 15,
                                        strokeWidth: 2.2,
                                        color: `var(--accent)`,
                                      }),
                                      ` PCI-DSS Level 1`,
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, B.jsxs)(Eu.section, {
                        className: `co-card co-form`,
                        style: {
                          "--d": `110ms`,
                          pointerEvents: k ? `none` : `auto`,
                        },
                        initial: !1,
                        animate: Yd(k),
                        transition: { duration: 0.25 },
                        "aria-label": `Payment`,
                        children: [
                          _e.id === `form`
                            ? (0, B.jsx)(`i`, { className: `co-spot` }, _e.n)
                            : null,
                          (0, B.jsxs)(`header`, {
                            className: `co-card-head rv`,
                            style: { "--i": 0 },
                            children: [
                              (0, B.jsxs)(`div`, {
                                children: [
                                  (0, B.jsx)(
                                    `h2`,
                                    {
                                      className: `co-title`,
                                      children: Pf[oe][0],
                                    },
                                    oe
                                  ),
                                  (0, B.jsx)(`p`, {
                                    className: `co-sub`,
                                    children: Pf[oe][1],
                                  }),
                                ],
                              }),
                              oe === `card`
                                ? (0, B.jsxs)(`button`, {
                                    type: `button`,
                                    className: `co-autofill ${x ? `on` : ``}`,
                                    onClick: He,
                                    disabled: x,
                                    children: [
                                      (0, B.jsx)(bd, {
                                        size: 15,
                                        strokeWidth: 2.2,
                                      }),
                                      x ? `Typing…` : `Autofill`,
                                    ],
                                  })
                                : null,
                            ],
                          }),
                          (0, B.jsx)(Lc, {
                            mode: `wait`,
                            initial: !1,
                            children:
                              oe === `card`
                                ? (0, B.jsxs)(
                                    Eu.form,
                                    {
                                      ...Ff,
                                      ref: E,
                                      className: `co-fields`,
                                      onSubmit: Pe,
                                      noValidate: !0,
                                      children: [
                                        (0, B.jsxs)(`div`, {
                                          className: `${Je(`name`)} rv`,
                                          style: { "--i": 1 },
                                          "data-field": `name`,
                                          children: [
                                            (0, B.jsxs)(`label`, {
                                              htmlFor: `co-name`,
                                              children: [
                                                `Cardholder name `,
                                                m.name
                                                  ? (0, B.jsx)(`em`, {
                                                      className: `co-err`,
                                                      children: m.name,
                                                    })
                                                  : null,
                                              ],
                                            }),
                                            (0, B.jsxs)(`div`, {
                                              className: `co-input`,
                                              children: [
                                                (0, B.jsx)(Ad, {
                                                  size: 17,
                                                  strokeWidth: 2,
                                                }),
                                                (0, B.jsx)(`input`, {
                                                  id: `co-name`,
                                                  name: `cc-name`,
                                                  autoComplete: `cc-name`,
                                                  placeholder: `e.g. Alex Johnson`,
                                                  value: n,
                                                  readOnly: x,
                                                  onChange: (e) => {
                                                    r(e.target.value),
                                                      Ie(`name`);
                                                  },
                                                  onFocus: Be(`name`),
                                                  onBlur: Ve(`name`),
                                                }),
                                              ],
                                            }),
                                          ],
                                        }),
                                        (0, B.jsxs)(`div`, {
                                          className: `${Je(`number`)} rv`,
                                          style: { "--i": 2 },
                                          "data-field": `number`,
                                          children: [
                                            (0, B.jsxs)(`label`, {
                                              htmlFor: `co-number`,
                                              children: [
                                                `Card number `,
                                                m.number
                                                  ? (0, B.jsx)(`em`, {
                                                      className: `co-err`,
                                                      children: m.number,
                                                    })
                                                  : null,
                                              ],
                                            }),
                                            (0, B.jsxs)(`div`, {
                                              className: `co-input`,
                                              children: [
                                                (0, B.jsx)($u, {
                                                  size: 17,
                                                  strokeWidth: 2,
                                                }),
                                                (0, B.jsx)(`input`, {
                                                  id: `co-number`,
                                                  name: `cc-number`,
                                                  className: `mono`,
                                                  inputMode: `numeric`,
                                                  autoComplete: `cc-number`,
                                                  placeholder: `1234 5678 9012 3456`,
                                                  value: Rd(i, Oe),
                                                  readOnly: x,
                                                  onChange: Le,
                                                  onFocus: Be(`number`),
                                                  onBlur: Ve(`number`),
                                                }),
                                                (0, B.jsx)(
                                                  `span`,
                                                  {
                                                    className: `co-brand-ind`,
                                                    children: (0, B.jsx)(tf, {
                                                      brand: Oe,
                                                      tone: `ink`,
                                                      size: 0.8,
                                                    }),
                                                  },
                                                  Oe
                                                ),
                                              ],
                                            }),
                                          ],
                                        }),
                                        (0, B.jsxs)(`div`, {
                                          className: `co-row2`,
                                          children: [
                                            (0, B.jsxs)(`div`, {
                                              className: `${Je(`expiry`)} rv`,
                                              style: { "--i": 3 },
                                              "data-field": `expiry`,
                                              children: [
                                                (0, B.jsxs)(`label`, {
                                                  htmlFor: `co-expiry`,
                                                  children: [
                                                    `Expiry `,
                                                    m.expiry
                                                      ? (0, B.jsx)(`em`, {
                                                          className: `co-err`,
                                                          children: m.expiry,
                                                        })
                                                      : null,
                                                  ],
                                                }),
                                                (0, B.jsxs)(`div`, {
                                                  className: `co-input`,
                                                  children: [
                                                    (0, B.jsx)(Yu, {
                                                      size: 17,
                                                      strokeWidth: 2,
                                                    }),
                                                    (0, B.jsx)(`input`, {
                                                      id: `co-expiry`,
                                                      name: `cc-exp`,
                                                      className: `mono`,
                                                      inputMode: `numeric`,
                                                      autoComplete: `cc-exp`,
                                                      placeholder: `MM/YY`,
                                                      value: o,
                                                      readOnly: x,
                                                      onChange: Re,
                                                      onFocus: Be(`expiry`),
                                                      onBlur: Ve(`expiry`),
                                                    }),
                                                  ],
                                                }),
                                              ],
                                            }),
                                            (0, B.jsxs)(`div`, {
                                              className: `${Je(`cvv`)} rv`,
                                              style: { "--i": 4 },
                                              "data-field": `cvv`,
                                              children: [
                                                (0, B.jsxs)(`label`, {
                                                  htmlFor: `co-cvv`,
                                                  children: [
                                                    `CVV `,
                                                    m.cvv
                                                      ? (0, B.jsx)(`em`, {
                                                          className: `co-err`,
                                                          children: m.cvv,
                                                        })
                                                      : null,
                                                  ],
                                                }),
                                                (0, B.jsxs)(`div`, {
                                                  className: `co-input`,
                                                  children: [
                                                    (0, B.jsx)(od, {
                                                      size: 17,
                                                      strokeWidth: 2,
                                                    }),
                                                    (0, B.jsx)(`input`, {
                                                      id: `co-cvv`,
                                                      name: `cc-csc`,
                                                      className: `mono ${
                                                        u ? `` : `dots`
                                                      }`,
                                                      type: u
                                                        ? `text`
                                                        : `password`,
                                                      inputMode: `numeric`,
                                                      autoComplete: `cc-csc`,
                                                      placeholder: `•`.repeat(
                                                        ke.cvv
                                                      ),
                                                      maxLength: ke.cvv,
                                                      value: c,
                                                      readOnly: x,
                                                      onChange: ze,
                                                      onFocus: Be(`cvv`),
                                                      onBlur: Ve(`cvv`),
                                                    }),
                                                    (0, B.jsx)(`button`, {
                                                      type: `button`,
                                                      className: `co-eye`,
                                                      onClick: () =>
                                                        d((e) => !e),
                                                      title: u
                                                        ? `Hide CVV`
                                                        : `Show CVV`,
                                                      "aria-label": u
                                                        ? `Hide CVV`
                                                        : `Show CVV`,
                                                      tabIndex: -1,
                                                      children: u
                                                        ? (0, B.jsx)(Y, {
                                                            size: 16,
                                                            strokeWidth: 2,
                                                          })
                                                        : (0, B.jsx)(q, {
                                                            size: 16,
                                                            strokeWidth: 2,
                                                          }),
                                                    }),
                                                  ],
                                                }),
                                              ],
                                            }),
                                          ],
                                        }),
                                        (0, B.jsxs)(`label`, {
                                          className: `co-save rv`,
                                          style: { "--i": 5 },
                                          children: [
                                            (0, B.jsx)(`button`, {
                                              type: `button`,
                                              role: `switch`,
                                              "aria-checked": f,
                                              className: `toggle ${
                                                f ? `on` : ``
                                              }`,
                                              onClick: () => p((e) => !e),
                                              children: (0, B.jsx)(`i`, {}),
                                            }),
                                            (0, B.jsxs)(`span`, {
                                              children: [
                                                (0, B.jsx)(`strong`, {
                                                  children: `Save card for next time`,
                                                }),
                                                (0, B.jsx)(`small`, {
                                                  children: `Stored as an encrypted token, never the raw number`,
                                                }),
                                              ],
                                            }),
                                          ],
                                        }),
                                        (0, B.jsx)(`div`, {
                                          className: `co-pay-wrap rv`,
                                          style: { "--i": 6 },
                                          children: (0, B.jsx)(nf, {
                                            type: `submit`,
                                            amount: O.total,
                                            label: `Pay`,
                                            disabled: x,
                                          }),
                                        }),
                                      ],
                                    },
                                    `card`
                                  )
                                : oe === `wallet`
                                ? (0, B.jsx)(
                                    Eu.div,
                                    {
                                      ...Ff,
                                      className: `co-pane`,
                                      children: (0, B.jsx)(Tf, {
                                        total: O.total,
                                        skin: ee,
                                        onPay: () => {
                                          r(`swatlap`),
                                            a(jf.number),
                                            s(`12/28`),
                                            l(jf.cvv),
                                            Ne(`wallet`, {
                                              last4: `4242`,
                                              brand: `visa`,
                                            });
                                        },
                                      }),
                                    },
                                    `wallet-${ye}`
                                  )
                                : (0, B.jsx)(
                                    Eu.div,
                                    {
                                      ...Ff,
                                      className: `co-pane`,
                                      children: (0, B.jsx)(Of, {
                                        total: O.total,
                                        onPay: (e) => Ne(`bank`, { bank: e }),
                                      }),
                                    },
                                    `bank`
                                  ),
                          }),
                        ],
                      }),
                      (0, B.jsx)(ff, {
                        style: { "--d": `220ms` },
                        items: w,
                        totals: O,
                        promo: ie,
                        onQty: Ke,
                        onPromo: ae,
                        onClearPromo: () => ae(null),
                        promoInput: Te,
                        spot: _e,
                        busy: k,
                        burst: (e, t, n) => Ee.current?.burst(e, t, n),
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          (0, B.jsx)(Cf, { step: he, paid: Ae, onStep: Ge }),
        ],
      }),
      (0, B.jsx)(Z, { ref: Ee }),
    ],
  });
}
function Lf() {
  return (0, B.jsx)(If, {
    onBack: () => console.log(`Back clicked`),
    onComplete: (e) => console.log(`Payment completed:`, e),
  });
}
(0, v.createRoot)(document.getElementById(`root`)).render(
  (0, B.jsx)(_.StrictMode, { children: (0, B.jsx)(Lf, {}) })
);
