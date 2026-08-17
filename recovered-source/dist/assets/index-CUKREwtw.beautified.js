(function () {
  const d = document.createElement("link").relList;
  if (d && d.supports && d.supports("modulepreload")) return;
  for (const y of document.querySelectorAll('link[rel="modulepreload"]')) u(y);
  new MutationObserver((y) => {
    for (const b of y)
      if (b.type === "childList")
        for (const j of b.addedNodes)
          j.tagName === "LINK" && j.rel === "modulepreload" && u(j);
  }).observe(document, { childList: !0, subtree: !0 });
  function h(y) {
    const b = {};
    return (
      y.integrity && (b.integrity = y.integrity),
      y.referrerPolicy && (b.referrerPolicy = y.referrerPolicy),
      y.crossOrigin === "use-credentials"
        ? (b.credentials = "include")
        : y.crossOrigin === "anonymous"
          ? (b.credentials = "omit")
          : (b.credentials = "same-origin"),
      b
    );
  }
  function u(y) {
    if (y.ep) return;
    y.ep = !0;
    const b = h(y);
    fetch(y.href, b);
  }
})();
function tg(c) {
  return c && c.__esModule && Object.prototype.hasOwnProperty.call(c, "default")
    ? c.default
    : c;
}
var Lr = { exports: {} },
  Hn = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Pf;
function ag() {
  if (Pf) return Hn;
  Pf = 1;
  var c = Symbol.for("react.transitional.element"),
    d = Symbol.for("react.fragment");
  function h(u, y, b) {
    var j = null;
    if (
      (b !== void 0 && (j = "" + b),
      y.key !== void 0 && (j = "" + y.key),
      "key" in y)
    ) {
      b = {};
      for (var L in y) L !== "key" && (b[L] = y[L]);
    } else b = y;
    return (
      (y = b.ref),
      { $$typeof: c, type: u, key: j, ref: y !== void 0 ? y : null, props: b }
    );
  }
  return ((Hn.Fragment = d), (Hn.jsx = h), (Hn.jsxs = h), Hn);
}
var Xf;
function lg() {
  return (Xf || ((Xf = 1), (Lr.exports = ag())), Lr.exports);
}
var l = lg(),
  Mr = { exports: {} },
  be = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Vf;
function ng() {
  if (Vf) return be;
  Vf = 1;
  var c = Symbol.for("react.transitional.element"),
    d = Symbol.for("react.portal"),
    h = Symbol.for("react.fragment"),
    u = Symbol.for("react.strict_mode"),
    y = Symbol.for("react.profiler"),
    b = Symbol.for("react.consumer"),
    j = Symbol.for("react.context"),
    L = Symbol.for("react.forward_ref"),
    o = Symbol.for("react.suspense"),
    p = Symbol.for("react.memo"),
    T = Symbol.for("react.lazy"),
    K = Symbol.iterator;
  function F(r) {
    return r === null || typeof r != "object"
      ? null
      : ((r = (K && r[K]) || r["@@iterator"]),
        typeof r == "function" ? r : null);
  }
  var z = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    k = Object.assign,
    D = {};
  function G(r, f, g) {
    ((this.props = r),
      (this.context = f),
      (this.refs = D),
      (this.updater = g || z));
  }
  ((G.prototype.isReactComponent = {}),
    (G.prototype.setState = function (r, f) {
      if (typeof r != "object" && typeof r != "function" && r != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, r, f, "setState");
    }),
    (G.prototype.forceUpdate = function (r) {
      this.updater.enqueueForceUpdate(this, r, "forceUpdate");
    }));
  function M() {}
  M.prototype = G.prototype;
  function $(r, f, g) {
    ((this.props = r),
      (this.context = f),
      (this.refs = D),
      (this.updater = g || z));
  }
  var _ = ($.prototype = new M());
  ((_.constructor = $), k(_, G.prototype), (_.isPureReactComponent = !0));
  var P = Array.isArray,
    V = { H: null, A: null, T: null, S: null, V: null },
    se = Object.prototype.hasOwnProperty;
  function ae(r, f, g, x, N, w) {
    return (
      (g = w.ref),
      { $$typeof: c, type: r, key: f, ref: g !== void 0 ? g : null, props: w }
    );
  }
  function ne(r, f) {
    return ae(r.type, f, void 0, void 0, void 0, r.props);
  }
  function ce(r) {
    return typeof r == "object" && r !== null && r.$$typeof === c;
  }
  function me(r) {
    var f = { "=": "=0", ":": "=2" };
    return (
      "$" +
      r.replace(/[=:]/g, function (g) {
        return f[g];
      })
    );
  }
  var he = /\/+/g;
  function de(r, f) {
    return typeof r == "object" && r !== null && r.key != null
      ? me("" + r.key)
      : f.toString(36);
  }
  function ye() {}
  function oe(r) {
    switch (r.status) {
      case "fulfilled":
        return r.value;
      case "rejected":
        throw r.reason;
      default:
        switch (
          (typeof r.status == "string"
            ? r.then(ye, ye)
            : ((r.status = "pending"),
              r.then(
                function (f) {
                  r.status === "pending" &&
                    ((r.status = "fulfilled"), (r.value = f));
                },
                function (f) {
                  r.status === "pending" &&
                    ((r.status = "rejected"), (r.reason = f));
                },
              )),
          r.status)
        ) {
          case "fulfilled":
            return r.value;
          case "rejected":
            throw r.reason;
        }
    }
    throw r;
  }
  function J(r, f, g, x, N) {
    var w = typeof r;
    (w === "undefined" || w === "boolean") && (r = null);
    var A = !1;
    if (r === null) A = !0;
    else
      switch (w) {
        case "bigint":
        case "string":
        case "number":
          A = !0;
          break;
        case "object":
          switch (r.$$typeof) {
            case c:
            case d:
              A = !0;
              break;
            case T:
              return ((A = r._init), J(A(r._payload), f, g, x, N));
          }
      }
    if (A)
      return (
        (N = N(r)),
        (A = x === "" ? "." + de(r, 0) : x),
        P(N)
          ? ((g = ""),
            A != null && (g = A.replace(he, "$&/") + "/"),
            J(N, f, g, "", function (C) {
              return C;
            }))
          : N != null &&
            (ce(N) &&
              (N = ne(
                N,
                g +
                  (N.key == null || (r && r.key === N.key)
                    ? ""
                    : ("" + N.key).replace(he, "$&/") + "/") +
                  A,
              )),
            f.push(N)),
        1
      );
    A = 0;
    var Z = x === "" ? "." : x + ":";
    if (P(r))
      for (var X = 0; X < r.length; X++)
        ((x = r[X]), (w = Z + de(x, X)), (A += J(x, f, g, w, N)));
    else if (((X = F(r)), typeof X == "function"))
      for (r = X.call(r), X = 0; !(x = r.next()).done;)
        ((x = x.value), (w = Z + de(x, X++)), (A += J(x, f, g, w, N)));
    else if (w === "object") {
      if (typeof r.then == "function") return J(oe(r), f, g, x, N);
      throw (
        (f = String(r)),
        Error(
          "Objects are not valid as a React child (found: " +
            (f === "[object Object]"
              ? "object with keys {" + Object.keys(r).join(", ") + "}"
              : f) +
            "). If you meant to render a collection of children, use an array instead.",
        )
      );
    }
    return A;
  }
  function H(r, f, g) {
    if (r == null) return r;
    var x = [],
      N = 0;
    return (
      J(r, x, "", "", function (w) {
        return f.call(g, w, N++);
      }),
      x
    );
  }
  function le(r) {
    if (r._status === -1) {
      var f = r._result;
      ((f = f()),
        f.then(
          function (g) {
            (r._status === 0 || r._status === -1) &&
              ((r._status = 1), (r._result = g));
          },
          function (g) {
            (r._status === 0 || r._status === -1) &&
              ((r._status = 2), (r._result = g));
          },
        ),
        r._status === -1 && ((r._status = 0), (r._result = f)));
    }
    if (r._status === 1) return r._result.default;
    throw r._result;
  }
  var ie =
    typeof reportError == "function"
      ? reportError
      : function (r) {
          if (
            typeof window == "object" &&
            typeof window.ErrorEvent == "function"
          ) {
            var f = new window.ErrorEvent("error", {
              bubbles: !0,
              cancelable: !0,
              message:
                typeof r == "object" &&
                r !== null &&
                typeof r.message == "string"
                  ? String(r.message)
                  : String(r),
              error: r,
            });
            if (!window.dispatchEvent(f)) return;
          } else if (
            typeof process == "object" &&
            typeof process.emit == "function"
          ) {
            process.emit("uncaughtException", r);
            return;
          }
          console.error(r);
        };
  function R() {}
  return (
    (be.Children = {
      map: H,
      forEach: function (r, f, g) {
        H(
          r,
          function () {
            f.apply(this, arguments);
          },
          g,
        );
      },
      count: function (r) {
        var f = 0;
        return (
          H(r, function () {
            f++;
          }),
          f
        );
      },
      toArray: function (r) {
        return (
          H(r, function (f) {
            return f;
          }) || []
        );
      },
      only: function (r) {
        if (!ce(r))
          throw Error(
            "React.Children.only expected to receive a single React element child.",
          );
        return r;
      },
    }),
    (be.Component = G),
    (be.Fragment = h),
    (be.Profiler = y),
    (be.PureComponent = $),
    (be.StrictMode = u),
    (be.Suspense = o),
    (be.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = V),
    (be.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (r) {
        return V.H.useMemoCache(r);
      },
    }),
    (be.cache = function (r) {
      return function () {
        return r.apply(null, arguments);
      };
    }),
    (be.cloneElement = function (r, f, g) {
      if (r == null)
        throw Error(
          "The argument must be a React element, but you passed " + r + ".",
        );
      var x = k({}, r.props),
        N = r.key,
        w = void 0;
      if (f != null)
        for (A in (f.ref !== void 0 && (w = void 0),
        f.key !== void 0 && (N = "" + f.key),
        f))
          !se.call(f, A) ||
            A === "key" ||
            A === "__self" ||
            A === "__source" ||
            (A === "ref" && f.ref === void 0) ||
            (x[A] = f[A]);
      var A = arguments.length - 2;
      if (A === 1) x.children = g;
      else if (1 < A) {
        for (var Z = Array(A), X = 0; X < A; X++) Z[X] = arguments[X + 2];
        x.children = Z;
      }
      return ae(r.type, N, void 0, void 0, w, x);
    }),
    (be.createContext = function (r) {
      return (
        (r = {
          $$typeof: j,
          _currentValue: r,
          _currentValue2: r,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }),
        (r.Provider = r),
        (r.Consumer = { $$typeof: b, _context: r }),
        r
      );
    }),
    (be.createElement = function (r, f, g) {
      var x,
        N = {},
        w = null;
      if (f != null)
        for (x in (f.key !== void 0 && (w = "" + f.key), f))
          se.call(f, x) &&
            x !== "key" &&
            x !== "__self" &&
            x !== "__source" &&
            (N[x] = f[x]);
      var A = arguments.length - 2;
      if (A === 1) N.children = g;
      else if (1 < A) {
        for (var Z = Array(A), X = 0; X < A; X++) Z[X] = arguments[X + 2];
        N.children = Z;
      }
      if (r && r.defaultProps)
        for (x in ((A = r.defaultProps), A)) N[x] === void 0 && (N[x] = A[x]);
      return ae(r, w, void 0, void 0, null, N);
    }),
    (be.createRef = function () {
      return { current: null };
    }),
    (be.forwardRef = function (r) {
      return { $$typeof: L, render: r };
    }),
    (be.isValidElement = ce),
    (be.lazy = function (r) {
      return { $$typeof: T, _payload: { _status: -1, _result: r }, _init: le };
    }),
    (be.memo = function (r, f) {
      return { $$typeof: p, type: r, compare: f === void 0 ? null : f };
    }),
    (be.startTransition = function (r) {
      var f = V.T,
        g = {};
      V.T = g;
      try {
        var x = r(),
          N = V.S;
        (N !== null && N(g, x),
          typeof x == "object" &&
            x !== null &&
            typeof x.then == "function" &&
            x.then(R, ie));
      } catch (w) {
        ie(w);
      } finally {
        V.T = f;
      }
    }),
    (be.unstable_useCacheRefresh = function () {
      return V.H.useCacheRefresh();
    }),
    (be.use = function (r) {
      return V.H.use(r);
    }),
    (be.useActionState = function (r, f, g) {
      return V.H.useActionState(r, f, g);
    }),
    (be.useCallback = function (r, f) {
      return V.H.useCallback(r, f);
    }),
    (be.useContext = function (r) {
      return V.H.useContext(r);
    }),
    (be.useDebugValue = function () {}),
    (be.useDeferredValue = function (r, f) {
      return V.H.useDeferredValue(r, f);
    }),
    (be.useEffect = function (r, f, g) {
      var x = V.H;
      if (typeof g == "function")
        throw Error(
          "useEffect CRUD overload is not enabled in this build of React.",
        );
      return x.useEffect(r, f);
    }),
    (be.useId = function () {
      return V.H.useId();
    }),
    (be.useImperativeHandle = function (r, f, g) {
      return V.H.useImperativeHandle(r, f, g);
    }),
    (be.useInsertionEffect = function (r, f) {
      return V.H.useInsertionEffect(r, f);
    }),
    (be.useLayoutEffect = function (r, f) {
      return V.H.useLayoutEffect(r, f);
    }),
    (be.useMemo = function (r, f) {
      return V.H.useMemo(r, f);
    }),
    (be.useOptimistic = function (r, f) {
      return V.H.useOptimistic(r, f);
    }),
    (be.useReducer = function (r, f, g) {
      return V.H.useReducer(r, f, g);
    }),
    (be.useRef = function (r) {
      return V.H.useRef(r);
    }),
    (be.useState = function (r) {
      return V.H.useState(r);
    }),
    (be.useSyncExternalStore = function (r, f, g) {
      return V.H.useSyncExternalStore(r, f, g);
    }),
    (be.useTransition = function () {
      return V.H.useTransition();
    }),
    (be.version = "19.1.0"),
    be
  );
}
var Kf;
function Pr() {
  return (Kf || ((Kf = 1), (Mr.exports = ng())), Mr.exports);
}
var S = Pr();
const ke = tg(S);
var Dr = { exports: {} },
  qn = {},
  kr = { exports: {} },
  Br = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Zf;
function sg() {
  return (
    Zf ||
      ((Zf = 1),
      (function (c) {
        function d(H, le) {
          var ie = H.length;
          H.push(le);
          e: for (; 0 < ie;) {
            var R = (ie - 1) >>> 1,
              r = H[R];
            if (0 < y(r, le)) ((H[R] = le), (H[ie] = r), (ie = R));
            else break e;
          }
        }
        function h(H) {
          return H.length === 0 ? null : H[0];
        }
        function u(H) {
          if (H.length === 0) return null;
          var le = H[0],
            ie = H.pop();
          if (ie !== le) {
            H[0] = ie;
            e: for (var R = 0, r = H.length, f = r >>> 1; R < f;) {
              var g = 2 * (R + 1) - 1,
                x = H[g],
                N = g + 1,
                w = H[N];
              if (0 > y(x, ie))
                N < r && 0 > y(w, x)
                  ? ((H[R] = w), (H[N] = ie), (R = N))
                  : ((H[R] = x), (H[g] = ie), (R = g));
              else if (N < r && 0 > y(w, ie))
                ((H[R] = w), (H[N] = ie), (R = N));
              else break e;
            }
          }
          return le;
        }
        function y(H, le) {
          var ie = H.sortIndex - le.sortIndex;
          return ie !== 0 ? ie : H.id - le.id;
        }
        if (
          ((c.unstable_now = void 0),
          typeof performance == "object" &&
            typeof performance.now == "function")
        ) {
          var b = performance;
          c.unstable_now = function () {
            return b.now();
          };
        } else {
          var j = Date,
            L = j.now();
          c.unstable_now = function () {
            return j.now() - L;
          };
        }
        var o = [],
          p = [],
          T = 1,
          K = null,
          F = 3,
          z = !1,
          k = !1,
          D = !1,
          G = !1,
          M = typeof setTimeout == "function" ? setTimeout : null,
          $ = typeof clearTimeout == "function" ? clearTimeout : null,
          _ = typeof setImmediate < "u" ? setImmediate : null;
        function P(H) {
          for (var le = h(p); le !== null;) {
            if (le.callback === null) u(p);
            else if (le.startTime <= H)
              (u(p), (le.sortIndex = le.expirationTime), d(o, le));
            else break;
            le = h(p);
          }
        }
        function V(H) {
          if (((D = !1), P(H), !k))
            if (h(o) !== null) ((k = !0), se || ((se = !0), de()));
            else {
              var le = h(p);
              le !== null && J(V, le.startTime - H);
            }
        }
        var se = !1,
          ae = -1,
          ne = 5,
          ce = -1;
        function me() {
          return G ? !0 : !(c.unstable_now() - ce < ne);
        }
        function he() {
          if (((G = !1), se)) {
            var H = c.unstable_now();
            ce = H;
            var le = !0;
            try {
              e: {
                ((k = !1), D && ((D = !1), $(ae), (ae = -1)), (z = !0));
                var ie = F;
                try {
                  t: {
                    for (
                      P(H), K = h(o);
                      K !== null && !(K.expirationTime > H && me());
                    ) {
                      var R = K.callback;
                      if (typeof R == "function") {
                        ((K.callback = null), (F = K.priorityLevel));
                        var r = R(K.expirationTime <= H);
                        if (((H = c.unstable_now()), typeof r == "function")) {
                          ((K.callback = r), P(H), (le = !0));
                          break t;
                        }
                        (K === h(o) && u(o), P(H));
                      } else u(o);
                      K = h(o);
                    }
                    if (K !== null) le = !0;
                    else {
                      var f = h(p);
                      (f !== null && J(V, f.startTime - H), (le = !1));
                    }
                  }
                  break e;
                } finally {
                  ((K = null), (F = ie), (z = !1));
                }
                le = void 0;
              }
            } finally {
              le ? de() : (se = !1);
            }
          }
        }
        var de;
        if (typeof _ == "function")
          de = function () {
            _(he);
          };
        else if (typeof MessageChannel < "u") {
          var ye = new MessageChannel(),
            oe = ye.port2;
          ((ye.port1.onmessage = he),
            (de = function () {
              oe.postMessage(null);
            }));
        } else
          de = function () {
            M(he, 0);
          };
        function J(H, le) {
          ae = M(function () {
            H(c.unstable_now());
          }, le);
        }
        ((c.unstable_IdlePriority = 5),
          (c.unstable_ImmediatePriority = 1),
          (c.unstable_LowPriority = 4),
          (c.unstable_NormalPriority = 3),
          (c.unstable_Profiling = null),
          (c.unstable_UserBlockingPriority = 2),
          (c.unstable_cancelCallback = function (H) {
            H.callback = null;
          }),
          (c.unstable_forceFrameRate = function (H) {
            0 > H || 125 < H
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
                )
              : (ne = 0 < H ? Math.floor(1e3 / H) : 5);
          }),
          (c.unstable_getCurrentPriorityLevel = function () {
            return F;
          }),
          (c.unstable_next = function (H) {
            switch (F) {
              case 1:
              case 2:
              case 3:
                var le = 3;
                break;
              default:
                le = F;
            }
            var ie = F;
            F = le;
            try {
              return H();
            } finally {
              F = ie;
            }
          }),
          (c.unstable_requestPaint = function () {
            G = !0;
          }),
          (c.unstable_runWithPriority = function (H, le) {
            switch (H) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                H = 3;
            }
            var ie = F;
            F = H;
            try {
              return le();
            } finally {
              F = ie;
            }
          }),
          (c.unstable_scheduleCallback = function (H, le, ie) {
            var R = c.unstable_now();
            switch (
              (typeof ie == "object" && ie !== null
                ? ((ie = ie.delay),
                  (ie = typeof ie == "number" && 0 < ie ? R + ie : R))
                : (ie = R),
              H)
            ) {
              case 1:
                var r = -1;
                break;
              case 2:
                r = 250;
                break;
              case 5:
                r = 1073741823;
                break;
              case 4:
                r = 1e4;
                break;
              default:
                r = 5e3;
            }
            return (
              (r = ie + r),
              (H = {
                id: T++,
                callback: le,
                priorityLevel: H,
                startTime: ie,
                expirationTime: r,
                sortIndex: -1,
              }),
              ie > R
                ? ((H.sortIndex = ie),
                  d(p, H),
                  h(o) === null &&
                    H === h(p) &&
                    (D ? ($(ae), (ae = -1)) : (D = !0), J(V, ie - R)))
                : ((H.sortIndex = r),
                  d(o, H),
                  k || z || ((k = !0), se || ((se = !0), de()))),
              H
            );
          }),
          (c.unstable_shouldYield = me),
          (c.unstable_wrapCallback = function (H) {
            var le = F;
            return function () {
              var ie = F;
              F = le;
              try {
                return H.apply(this, arguments);
              } finally {
                F = ie;
              }
            };
          }));
      })(Br)),
    Br
  );
}
var $f;
function ig() {
  return ($f || (($f = 1), (kr.exports = sg())), kr.exports);
}
var zr = { exports: {} },
  lt = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var If;
function cg() {
  if (If) return lt;
  If = 1;
  var c = Pr();
  function d(o) {
    var p = "https://react.dev/errors/" + o;
    if (1 < arguments.length) {
      p += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var T = 2; T < arguments.length; T++)
        p += "&args[]=" + encodeURIComponent(arguments[T]);
    }
    return (
      "Minified React error #" +
      o +
      "; visit " +
      p +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function h() {}
  var u = {
      d: {
        f: h,
        r: function () {
          throw Error(d(522));
        },
        D: h,
        C: h,
        L: h,
        m: h,
        X: h,
        S: h,
        M: h,
      },
      p: 0,
      findDOMNode: null,
    },
    y = Symbol.for("react.portal");
  function b(o, p, T) {
    var K =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: y,
      key: K == null ? null : "" + K,
      children: o,
      containerInfo: p,
      implementation: T,
    };
  }
  var j = c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function L(o, p) {
    if (o === "font") return "";
    if (typeof p == "string") return p === "use-credentials" ? p : "";
  }
  return (
    (lt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = u),
    (lt.createPortal = function (o, p) {
      var T =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!p || (p.nodeType !== 1 && p.nodeType !== 9 && p.nodeType !== 11))
        throw Error(d(299));
      return b(o, p, null, T);
    }),
    (lt.flushSync = function (o) {
      var p = j.T,
        T = u.p;
      try {
        if (((j.T = null), (u.p = 2), o)) return o();
      } finally {
        ((j.T = p), (u.p = T), u.d.f());
      }
    }),
    (lt.preconnect = function (o, p) {
      typeof o == "string" &&
        (p
          ? ((p = p.crossOrigin),
            (p =
              typeof p == "string"
                ? p === "use-credentials"
                  ? p
                  : ""
                : void 0))
          : (p = null),
        u.d.C(o, p));
    }),
    (lt.prefetchDNS = function (o) {
      typeof o == "string" && u.d.D(o);
    }),
    (lt.preinit = function (o, p) {
      if (typeof o == "string" && p && typeof p.as == "string") {
        var T = p.as,
          K = L(T, p.crossOrigin),
          F = typeof p.integrity == "string" ? p.integrity : void 0,
          z = typeof p.fetchPriority == "string" ? p.fetchPriority : void 0;
        T === "style"
          ? u.d.S(o, typeof p.precedence == "string" ? p.precedence : void 0, {
              crossOrigin: K,
              integrity: F,
              fetchPriority: z,
            })
          : T === "script" &&
            u.d.X(o, {
              crossOrigin: K,
              integrity: F,
              fetchPriority: z,
              nonce: typeof p.nonce == "string" ? p.nonce : void 0,
            });
      }
    }),
    (lt.preinitModule = function (o, p) {
      if (typeof o == "string")
        if (typeof p == "object" && p !== null) {
          if (p.as == null || p.as === "script") {
            var T = L(p.as, p.crossOrigin);
            u.d.M(o, {
              crossOrigin: T,
              integrity: typeof p.integrity == "string" ? p.integrity : void 0,
              nonce: typeof p.nonce == "string" ? p.nonce : void 0,
            });
          }
        } else p == null && u.d.M(o);
    }),
    (lt.preload = function (o, p) {
      if (
        typeof o == "string" &&
        typeof p == "object" &&
        p !== null &&
        typeof p.as == "string"
      ) {
        var T = p.as,
          K = L(T, p.crossOrigin);
        u.d.L(o, T, {
          crossOrigin: K,
          integrity: typeof p.integrity == "string" ? p.integrity : void 0,
          nonce: typeof p.nonce == "string" ? p.nonce : void 0,
          type: typeof p.type == "string" ? p.type : void 0,
          fetchPriority:
            typeof p.fetchPriority == "string" ? p.fetchPriority : void 0,
          referrerPolicy:
            typeof p.referrerPolicy == "string" ? p.referrerPolicy : void 0,
          imageSrcSet:
            typeof p.imageSrcSet == "string" ? p.imageSrcSet : void 0,
          imageSizes: typeof p.imageSizes == "string" ? p.imageSizes : void 0,
          media: typeof p.media == "string" ? p.media : void 0,
        });
      }
    }),
    (lt.preloadModule = function (o, p) {
      if (typeof o == "string")
        if (p) {
          var T = L(p.as, p.crossOrigin);
          u.d.m(o, {
            as: typeof p.as == "string" && p.as !== "script" ? p.as : void 0,
            crossOrigin: T,
            integrity: typeof p.integrity == "string" ? p.integrity : void 0,
          });
        } else u.d.m(o);
    }),
    (lt.requestFormReset = function (o) {
      u.d.r(o);
    }),
    (lt.unstable_batchedUpdates = function (o, p) {
      return o(p);
    }),
    (lt.useFormState = function (o, p, T) {
      return j.H.useFormState(o, p, T);
    }),
    (lt.useFormStatus = function () {
      return j.H.useHostTransitionStatus();
    }),
    (lt.version = "19.1.0"),
    lt
  );
}
var Jf;
function rg() {
  if (Jf) return zr.exports;
  Jf = 1;
  function c() {
    if (!(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    ))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (d) {
        console.error(d);
      }
  }
  return (c(), (zr.exports = cg()), zr.exports);
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var em;
function og() {
  if (em) return qn;
  em = 1;
  var c = ig(),
    d = Pr(),
    h = rg();
  function u(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var a = 2; a < arguments.length; a++)
        t += "&args[]=" + encodeURIComponent(arguments[a]);
    }
    return (
      "Minified React error #" +
      e +
      "; visit " +
      t +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function y(e) {
    return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
  }
  function b(e) {
    var t = e,
      a = e;
    if (e.alternate) for (; t.return;) t = t.return;
    else {
      e = t;
      do ((t = e), (t.flags & 4098) !== 0 && (a = t.return), (e = t.return));
      while (e);
    }
    return t.tag === 3 ? a : null;
  }
  function j(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (
        (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
        t !== null)
      )
        return t.dehydrated;
    }
    return null;
  }
  function L(e) {
    if (b(e) !== e) throw Error(u(188));
  }
  function o(e) {
    var t = e.alternate;
    if (!t) {
      if (((t = b(e)), t === null)) throw Error(u(188));
      return t !== e ? null : e;
    }
    for (var a = e, n = t; ;) {
      var s = a.return;
      if (s === null) break;
      var i = s.alternate;
      if (i === null) {
        if (((n = s.return), n !== null)) {
          a = n;
          continue;
        }
        break;
      }
      if (s.child === i.child) {
        for (i = s.child; i;) {
          if (i === a) return (L(s), e);
          if (i === n) return (L(s), t);
          i = i.sibling;
        }
        throw Error(u(188));
      }
      if (a.return !== n.return) ((a = s), (n = i));
      else {
        for (var m = !1, v = s.child; v;) {
          if (v === a) {
            ((m = !0), (a = s), (n = i));
            break;
          }
          if (v === n) {
            ((m = !0), (n = s), (a = i));
            break;
          }
          v = v.sibling;
        }
        if (!m) {
          for (v = i.child; v;) {
            if (v === a) {
              ((m = !0), (a = i), (n = s));
              break;
            }
            if (v === n) {
              ((m = !0), (n = i), (a = s));
              break;
            }
            v = v.sibling;
          }
          if (!m) throw Error(u(189));
        }
      }
      if (a.alternate !== n) throw Error(u(190));
    }
    if (a.tag !== 3) throw Error(u(188));
    return a.stateNode.current === a ? e : t;
  }
  function p(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null;) {
      if (((t = p(e)), t !== null)) return t;
      e = e.sibling;
    }
    return null;
  }
  var T = Object.assign,
    K = Symbol.for("react.element"),
    F = Symbol.for("react.transitional.element"),
    z = Symbol.for("react.portal"),
    k = Symbol.for("react.fragment"),
    D = Symbol.for("react.strict_mode"),
    G = Symbol.for("react.profiler"),
    M = Symbol.for("react.provider"),
    $ = Symbol.for("react.consumer"),
    _ = Symbol.for("react.context"),
    P = Symbol.for("react.forward_ref"),
    V = Symbol.for("react.suspense"),
    se = Symbol.for("react.suspense_list"),
    ae = Symbol.for("react.memo"),
    ne = Symbol.for("react.lazy"),
    ce = Symbol.for("react.activity"),
    me = Symbol.for("react.memo_cache_sentinel"),
    he = Symbol.iterator;
  function de(e) {
    return e === null || typeof e != "object"
      ? null
      : ((e = (he && e[he]) || e["@@iterator"]),
        typeof e == "function" ? e : null);
  }
  var ye = Symbol.for("react.client.reference");
  function oe(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === ye ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case k:
        return "Fragment";
      case G:
        return "Profiler";
      case D:
        return "StrictMode";
      case V:
        return "Suspense";
      case se:
        return "SuspenseList";
      case ce:
        return "Activity";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case z:
          return "Portal";
        case _:
          return (e.displayName || "Context") + ".Provider";
        case $:
          return (e._context.displayName || "Context") + ".Consumer";
        case P:
          var t = e.render;
          return (
            (e = e.displayName),
            e ||
              ((e = t.displayName || t.name || ""),
              (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
            e
          );
        case ae:
          return (
            (t = e.displayName || null),
            t !== null ? t : oe(e.type) || "Memo"
          );
        case ne:
          ((t = e._payload), (e = e._init));
          try {
            return oe(e(t));
          } catch {}
      }
    return null;
  }
  var J = Array.isArray,
    H = d.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    le = h.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    ie = { pending: !1, data: null, method: null, action: null },
    R = [],
    r = -1;
  function f(e) {
    return { current: e };
  }
  function g(e) {
    0 > r || ((e.current = R[r]), (R[r] = null), r--);
  }
  function x(e, t) {
    (r++, (R[r] = e.current), (e.current = t));
  }
  var N = f(null),
    w = f(null),
    A = f(null),
    Z = f(null);
  function X(e, t) {
    switch ((x(A, t), x(w, e), x(N, null), t.nodeType)) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? xf(e) : 0;
        break;
      default:
        if (((e = t.tagName), (t = t.namespaceURI)))
          ((t = xf(t)), (e = Nf(t, e)));
        else
          switch (e) {
            case "svg":
              e = 1;
              break;
            case "math":
              e = 2;
              break;
            default:
              e = 0;
          }
    }
    (g(N), x(N, e));
  }
  function C() {
    (g(N), g(w), g(A));
  }
  function ue(e) {
    e.memoizedState !== null && x(Z, e);
    var t = N.current,
      a = Nf(t, e.type);
    t !== a && (x(w, e), x(N, a));
  }
  function we(e) {
    (w.current === e && (g(N), g(w)),
      Z.current === e && (g(Z), (kn._currentValue = ie)));
  }
  var ot = Object.prototype.hasOwnProperty,
    ua = c.unstable_scheduleCallback,
    xi = c.unstable_cancelCallback,
    Mm = c.unstable_shouldYield,
    Dm = c.unstable_requestPaint,
    zt = c.unstable_now,
    km = c.unstable_getCurrentPriorityLevel,
    Ir = c.unstable_ImmediatePriority,
    Jr = c.unstable_UserBlockingPriority,
    $n = c.unstable_NormalPriority,
    Bm = c.unstable_LowPriority,
    eo = c.unstable_IdlePriority,
    zm = c.log,
    Fm = c.unstable_setDisableYieldValue,
    Wl = null,
    pt = null;
  function da(e) {
    if (
      (typeof zm == "function" && Fm(e),
      pt && typeof pt.setStrictMode == "function")
    )
      try {
        pt.setStrictMode(Wl, e);
      } catch {}
  }
  var gt = Math.clz32 ? Math.clz32 : qm,
    Um = Math.log,
    Hm = Math.LN2;
  function qm(e) {
    return ((e >>>= 0), e === 0 ? 32 : (31 - ((Um(e) / Hm) | 0)) | 0);
  }
  var In = 256,
    Jn = 4194304;
  function ka(e) {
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
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 4194048;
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
  function es(e, t, a) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var s = 0,
      i = e.suspendedLanes,
      m = e.pingedLanes;
    e = e.warmLanes;
    var v = n & 134217727;
    return (
      v !== 0
        ? ((n = v & ~i),
          n !== 0
            ? (s = ka(n))
            : ((m &= v),
              m !== 0
                ? (s = ka(m))
                : a || ((a = v & ~e), a !== 0 && (s = ka(a)))))
        : ((v = n & ~i),
          v !== 0
            ? (s = ka(v))
            : m !== 0
              ? (s = ka(m))
              : a || ((a = n & ~e), a !== 0 && (s = ka(a)))),
      s === 0
        ? 0
        : t !== 0 &&
            t !== s &&
            (t & i) === 0 &&
            ((i = s & -s),
            (a = t & -t),
            i >= a || (i === 32 && (a & 4194048) !== 0))
          ? t
          : s
    );
  }
  function Yl(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Wm(e, t) {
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
  function to() {
    var e = In;
    return ((In <<= 1), (In & 4194048) === 0 && (In = 256), e);
  }
  function ao() {
    var e = Jn;
    return ((Jn <<= 1), (Jn & 62914560) === 0 && (Jn = 4194304), e);
  }
  function Ni(e) {
    for (var t = [], a = 0; 31 > a; a++) t.push(e);
    return t;
  }
  function Ql(e, t) {
    ((e.pendingLanes |= t),
      t !== 268435456 &&
        ((e.suspendedLanes = 0), (e.pingedLanes = 0), (e.warmLanes = 0)));
  }
  function Ym(e, t, a, n, s, i) {
    var m = e.pendingLanes;
    ((e.pendingLanes = a),
      (e.suspendedLanes = 0),
      (e.pingedLanes = 0),
      (e.warmLanes = 0),
      (e.expiredLanes &= a),
      (e.entangledLanes &= a),
      (e.errorRecoveryDisabledLanes &= a),
      (e.shellSuspendCounter = 0));
    var v = e.entanglements,
      E = e.expirationTimes,
      W = e.hiddenUpdates;
    for (a = m & ~a; 0 < a;) {
      var I = 31 - gt(a),
        te = 1 << I;
      ((v[I] = 0), (E[I] = -1));
      var Y = W[I];
      if (Y !== null)
        for (W[I] = null, I = 0; I < Y.length; I++) {
          var Q = Y[I];
          Q !== null && (Q.lane &= -536870913);
        }
      a &= ~te;
    }
    (n !== 0 && lo(e, n, 0),
      i !== 0 && s === 0 && e.tag !== 0 && (e.suspendedLanes |= i & ~(m & ~t)));
  }
  function lo(e, t, a) {
    ((e.pendingLanes |= t), (e.suspendedLanes &= ~t));
    var n = 31 - gt(t);
    ((e.entangledLanes |= t),
      (e.entanglements[n] = e.entanglements[n] | 1073741824 | (a & 4194090)));
  }
  function no(e, t) {
    var a = (e.entangledLanes |= t);
    for (e = e.entanglements; a;) {
      var n = 31 - gt(a),
        s = 1 << n;
      ((s & t) | (e[n] & t) && (e[n] |= t), (a &= ~s));
    }
  }
  function ji(e) {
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
  function Si(e) {
    return (
      (e &= -e),
      2 < e ? (8 < e ? ((e & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
    );
  }
  function so() {
    var e = le.p;
    return e !== 0 ? e : ((e = window.event), e === void 0 ? 32 : Hf(e.type));
  }
  function Qm(e, t) {
    var a = le.p;
    try {
      return ((le.p = e), t());
    } finally {
      le.p = a;
    }
  }
  var fa = Math.random().toString(36).slice(2),
    tt = "__reactFiber$" + fa,
    ut = "__reactProps$" + fa,
    al = "__reactContainer$" + fa,
    Ei = "__reactEvents$" + fa,
    Gm = "__reactListeners$" + fa,
    Pm = "__reactHandles$" + fa,
    io = "__reactResources$" + fa,
    Gl = "__reactMarker$" + fa;
  function wi(e) {
    (delete e[tt], delete e[ut], delete e[Ei], delete e[Gm], delete e[Pm]);
  }
  function ll(e) {
    var t = e[tt];
    if (t) return t;
    for (var a = e.parentNode; a;) {
      if ((t = a[al] || a[tt])) {
        if (
          ((a = t.alternate),
          t.child !== null || (a !== null && a.child !== null))
        )
          for (e = wf(e); e !== null;) {
            if ((a = e[tt])) return a;
            e = wf(e);
          }
        return t;
      }
      ((e = a), (a = e.parentNode));
    }
    return null;
  }
  function nl(e) {
    if ((e = e[tt] || e[al])) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function Pl(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(u(33));
  }
  function sl(e) {
    var t = e[io];
    return (
      t ||
        (t = e[io] =
          { hoistableStyles: new Map(), hoistableScripts: new Map() }),
      t
    );
  }
  function Ve(e) {
    e[Gl] = !0;
  }
  var co = new Set(),
    ro = {};
  function Ba(e, t) {
    (il(e, t), il(e + "Capture", t));
  }
  function il(e, t) {
    for (ro[e] = t, e = 0; e < t.length; e++) co.add(t[e]);
  }
  var Xm = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$",
    ),
    oo = {},
    uo = {};
  function Vm(e) {
    return ot.call(uo, e)
      ? !0
      : ot.call(oo, e)
        ? !1
        : Xm.test(e)
          ? (uo[e] = !0)
          : ((oo[e] = !0), !1);
  }
  function ts(e, t, a) {
    if (Vm(t))
      if (a === null) e.removeAttribute(t);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var n = t.toLowerCase().slice(0, 5);
            if (n !== "data-" && n !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, "" + a);
      }
  }
  function as(e, t, a) {
    if (a === null) e.removeAttribute(t);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, "" + a);
    }
  }
  function Gt(e, t, a, n) {
    if (n === null) e.removeAttribute(a);
    else {
      switch (typeof n) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(a);
          return;
      }
      e.setAttributeNS(t, a, "" + n);
    }
  }
  var Ti, fo;
  function cl(e) {
    if (Ti === void 0)
      try {
        throw Error();
      } catch (a) {
        var t = a.stack.trim().match(/\n( *(at )?)/);
        ((Ti = (t && t[1]) || ""),
          (fo =
            -1 <
            a.stack.indexOf(`
    at`)
              ? " (<anonymous>)"
              : -1 < a.stack.indexOf("@")
                ? "@unknown:0:0"
                : ""));
      }
    return (
      `
` +
      Ti +
      e +
      fo
    );
  }
  var Ri = !1;
  function Ci(e, t) {
    if (!e || Ri) return "";
    Ri = !0;
    var a = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var n = {
        DetermineComponentFrameRoot: function () {
          try {
            if (t) {
              var te = function () {
                throw Error();
              };
              if (
                (Object.defineProperty(te.prototype, "props", {
                  set: function () {
                    throw Error();
                  },
                }),
                typeof Reflect == "object" && Reflect.construct)
              ) {
                try {
                  Reflect.construct(te, []);
                } catch (Q) {
                  var Y = Q;
                }
                Reflect.construct(e, [], te);
              } else {
                try {
                  te.call();
                } catch (Q) {
                  Y = Q;
                }
                e.call(te.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (Q) {
                Y = Q;
              }
              (te = e()) &&
                typeof te.catch == "function" &&
                te.catch(function () {});
            }
          } catch (Q) {
            if (Q && Y && typeof Q.stack == "string") return [Q.stack, Y.stack];
          }
          return [null, null];
        },
      };
      n.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var s = Object.getOwnPropertyDescriptor(
        n.DetermineComponentFrameRoot,
        "name",
      );
      s &&
        s.configurable &&
        Object.defineProperty(n.DetermineComponentFrameRoot, "name", {
          value: "DetermineComponentFrameRoot",
        });
      var i = n.DetermineComponentFrameRoot(),
        m = i[0],
        v = i[1];
      if (m && v) {
        var E = m.split(`
`),
          W = v.split(`
`);
        for (
          s = n = 0;
          n < E.length && !E[n].includes("DetermineComponentFrameRoot");
        )
          n++;
        for (; s < W.length && !W[s].includes("DetermineComponentFrameRoot");)
          s++;
        if (n === E.length || s === W.length)
          for (
            n = E.length - 1, s = W.length - 1;
            1 <= n && 0 <= s && E[n] !== W[s];
          )
            s--;
        for (; 1 <= n && 0 <= s; n--, s--)
          if (E[n] !== W[s]) {
            if (n !== 1 || s !== 1)
              do
                if ((n--, s--, 0 > s || E[n] !== W[s])) {
                  var I =
                    `
` + E[n].replace(" at new ", " at ");
                  return (
                    e.displayName &&
                      I.includes("<anonymous>") &&
                      (I = I.replace("<anonymous>", e.displayName)),
                    I
                  );
                }
              while (1 <= n && 0 <= s);
            break;
          }
      }
    } finally {
      ((Ri = !1), (Error.prepareStackTrace = a));
    }
    return (a = e ? e.displayName || e.name : "") ? cl(a) : "";
  }
  function Km(e) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return cl(e.type);
      case 16:
        return cl("Lazy");
      case 13:
        return cl("Suspense");
      case 19:
        return cl("SuspenseList");
      case 0:
      case 15:
        return Ci(e.type, !1);
      case 11:
        return Ci(e.type.render, !1);
      case 1:
        return Ci(e.type, !0);
      case 31:
        return cl("Activity");
      default:
        return "";
    }
  }
  function mo(e) {
    try {
      var t = "";
      do ((t += Km(e)), (e = e.return));
      while (e);
      return t;
    } catch (a) {
      return (
        `
Error generating stack: ` +
        a.message +
        `
` +
        a.stack
      );
    }
  }
  function Et(e) {
    switch (typeof e) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function ho(e) {
    var t = e.type;
    return (
      (e = e.nodeName) &&
      e.toLowerCase() === "input" &&
      (t === "checkbox" || t === "radio")
    );
  }
  function Zm(e) {
    var t = ho(e) ? "checked" : "value",
      a = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
      n = "" + e[t];
    if (
      !e.hasOwnProperty(t) &&
      typeof a < "u" &&
      typeof a.get == "function" &&
      typeof a.set == "function"
    ) {
      var s = a.get,
        i = a.set;
      return (
        Object.defineProperty(e, t, {
          configurable: !0,
          get: function () {
            return s.call(this);
          },
          set: function (m) {
            ((n = "" + m), i.call(this, m));
          },
        }),
        Object.defineProperty(e, t, { enumerable: a.enumerable }),
        {
          getValue: function () {
            return n;
          },
          setValue: function (m) {
            n = "" + m;
          },
          stopTracking: function () {
            ((e._valueTracker = null), delete e[t]);
          },
        }
      );
    }
  }
  function ls(e) {
    e._valueTracker || (e._valueTracker = Zm(e));
  }
  function po(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var a = t.getValue(),
      n = "";
    return (
      e && (n = ho(e) ? (e.checked ? "true" : "false") : e.value),
      (e = n),
      e !== a ? (t.setValue(e), !0) : !1
    );
  }
  function ns(e) {
    if (
      ((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u")
    )
      return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  var $m = /[\n"\\]/g;
  function wt(e) {
    return e.replace($m, function (t) {
      return "\\" + t.charCodeAt(0).toString(16) + " ";
    });
  }
  function Oi(e, t, a, n, s, i, m, v) {
    ((e.name = ""),
      m != null &&
      typeof m != "function" &&
      typeof m != "symbol" &&
      typeof m != "boolean"
        ? (e.type = m)
        : e.removeAttribute("type"),
      t != null
        ? m === "number"
          ? ((t === 0 && e.value === "") || e.value != t) &&
            (e.value = "" + Et(t))
          : e.value !== "" + Et(t) && (e.value = "" + Et(t))
        : (m !== "submit" && m !== "reset") || e.removeAttribute("value"),
      t != null
        ? _i(e, m, Et(t))
        : a != null
          ? _i(e, m, Et(a))
          : n != null && e.removeAttribute("value"),
      s == null && i != null && (e.defaultChecked = !!i),
      s != null &&
        (e.checked = s && typeof s != "function" && typeof s != "symbol"),
      v != null &&
      typeof v != "function" &&
      typeof v != "symbol" &&
      typeof v != "boolean"
        ? (e.name = "" + Et(v))
        : e.removeAttribute("name"));
  }
  function go(e, t, a, n, s, i, m, v) {
    if (
      (i != null &&
        typeof i != "function" &&
        typeof i != "symbol" &&
        typeof i != "boolean" &&
        (e.type = i),
      t != null || a != null)
    ) {
      if (!((i !== "submit" && i !== "reset") || t != null)) return;
      ((a = a != null ? "" + Et(a) : ""),
        (t = t != null ? "" + Et(t) : a),
        v || t === e.value || (e.value = t),
        (e.defaultValue = t));
    }
    ((n = n ?? s),
      (n = typeof n != "function" && typeof n != "symbol" && !!n),
      (e.checked = v ? e.checked : !!n),
      (e.defaultChecked = !!n),
      m != null &&
        typeof m != "function" &&
        typeof m != "symbol" &&
        typeof m != "boolean" &&
        (e.name = m));
  }
  function _i(e, t, a) {
    (t === "number" && ns(e.ownerDocument) === e) ||
      e.defaultValue === "" + a ||
      (e.defaultValue = "" + a);
  }
  function rl(e, t, a, n) {
    if (((e = e.options), t)) {
      t = {};
      for (var s = 0; s < a.length; s++) t["$" + a[s]] = !0;
      for (a = 0; a < e.length; a++)
        ((s = t.hasOwnProperty("$" + e[a].value)),
          e[a].selected !== s && (e[a].selected = s),
          s && n && (e[a].defaultSelected = !0));
    } else {
      for (a = "" + Et(a), t = null, s = 0; s < e.length; s++) {
        if (e[s].value === a) {
          ((e[s].selected = !0), n && (e[s].defaultSelected = !0));
          return;
        }
        t !== null || e[s].disabled || (t = e[s]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function vo(e, t, a) {
    if (
      t != null &&
      ((t = "" + Et(t)), t !== e.value && (e.value = t), a == null)
    ) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = a != null ? "" + Et(a) : "";
  }
  function yo(e, t, a, n) {
    if (t == null) {
      if (n != null) {
        if (a != null) throw Error(u(92));
        if (J(n)) {
          if (1 < n.length) throw Error(u(93));
          n = n[0];
        }
        a = n;
      }
      (a == null && (a = ""), (t = a));
    }
    ((a = Et(t)),
      (e.defaultValue = a),
      (n = e.textContent),
      n === a && n !== "" && n !== null && (e.value = n));
  }
  function ol(e, t) {
    if (t) {
      var a = e.firstChild;
      if (a && a === e.lastChild && a.nodeType === 3) {
        a.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Im = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " ",
    ),
  );
  function bo(e, t, a) {
    var n = t.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === ""
      ? n
        ? e.setProperty(t, "")
        : t === "float"
          ? (e.cssFloat = "")
          : (e[t] = "")
      : n
        ? e.setProperty(t, a)
        : typeof a != "number" || a === 0 || Im.has(t)
          ? t === "float"
            ? (e.cssFloat = a)
            : (e[t] = ("" + a).trim())
          : (e[t] = a + "px");
  }
  function xo(e, t, a) {
    if (t != null && typeof t != "object") throw Error(u(62));
    if (((e = e.style), a != null)) {
      for (var n in a)
        !a.hasOwnProperty(n) ||
          (t != null && t.hasOwnProperty(n)) ||
          (n.indexOf("--") === 0
            ? e.setProperty(n, "")
            : n === "float"
              ? (e.cssFloat = "")
              : (e[n] = ""));
      for (var s in t)
        ((n = t[s]), t.hasOwnProperty(s) && a[s] !== n && bo(e, s, n));
    } else for (var i in t) t.hasOwnProperty(i) && bo(e, i, t[i]);
  }
  function Ai(e) {
    if (e.indexOf("-") === -1) return !1;
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var Jm = new Map([
      ["acceptCharset", "accept-charset"],
      ["htmlFor", "for"],
      ["httpEquiv", "http-equiv"],
      ["crossOrigin", "crossorigin"],
      ["accentHeight", "accent-height"],
      ["alignmentBaseline", "alignment-baseline"],
      ["arabicForm", "arabic-form"],
      ["baselineShift", "baseline-shift"],
      ["capHeight", "cap-height"],
      ["clipPath", "clip-path"],
      ["clipRule", "clip-rule"],
      ["colorInterpolation", "color-interpolation"],
      ["colorInterpolationFilters", "color-interpolation-filters"],
      ["colorProfile", "color-profile"],
      ["colorRendering", "color-rendering"],
      ["dominantBaseline", "dominant-baseline"],
      ["enableBackground", "enable-background"],
      ["fillOpacity", "fill-opacity"],
      ["fillRule", "fill-rule"],
      ["floodColor", "flood-color"],
      ["floodOpacity", "flood-opacity"],
      ["fontFamily", "font-family"],
      ["fontSize", "font-size"],
      ["fontSizeAdjust", "font-size-adjust"],
      ["fontStretch", "font-stretch"],
      ["fontStyle", "font-style"],
      ["fontVariant", "font-variant"],
      ["fontWeight", "font-weight"],
      ["glyphName", "glyph-name"],
      ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
      ["glyphOrientationVertical", "glyph-orientation-vertical"],
      ["horizAdvX", "horiz-adv-x"],
      ["horizOriginX", "horiz-origin-x"],
      ["imageRendering", "image-rendering"],
      ["letterSpacing", "letter-spacing"],
      ["lightingColor", "lighting-color"],
      ["markerEnd", "marker-end"],
      ["markerMid", "marker-mid"],
      ["markerStart", "marker-start"],
      ["overlinePosition", "overline-position"],
      ["overlineThickness", "overline-thickness"],
      ["paintOrder", "paint-order"],
      ["panose-1", "panose-1"],
      ["pointerEvents", "pointer-events"],
      ["renderingIntent", "rendering-intent"],
      ["shapeRendering", "shape-rendering"],
      ["stopColor", "stop-color"],
      ["stopOpacity", "stop-opacity"],
      ["strikethroughPosition", "strikethrough-position"],
      ["strikethroughThickness", "strikethrough-thickness"],
      ["strokeDasharray", "stroke-dasharray"],
      ["strokeDashoffset", "stroke-dashoffset"],
      ["strokeLinecap", "stroke-linecap"],
      ["strokeLinejoin", "stroke-linejoin"],
      ["strokeMiterlimit", "stroke-miterlimit"],
      ["strokeOpacity", "stroke-opacity"],
      ["strokeWidth", "stroke-width"],
      ["textAnchor", "text-anchor"],
      ["textDecoration", "text-decoration"],
      ["textRendering", "text-rendering"],
      ["transformOrigin", "transform-origin"],
      ["underlinePosition", "underline-position"],
      ["underlineThickness", "underline-thickness"],
      ["unicodeBidi", "unicode-bidi"],
      ["unicodeRange", "unicode-range"],
      ["unitsPerEm", "units-per-em"],
      ["vAlphabetic", "v-alphabetic"],
      ["vHanging", "v-hanging"],
      ["vIdeographic", "v-ideographic"],
      ["vMathematical", "v-mathematical"],
      ["vectorEffect", "vector-effect"],
      ["vertAdvY", "vert-adv-y"],
      ["vertOriginX", "vert-origin-x"],
      ["vertOriginY", "vert-origin-y"],
      ["wordSpacing", "word-spacing"],
      ["writingMode", "writing-mode"],
      ["xmlnsXlink", "xmlns:xlink"],
      ["xHeight", "x-height"],
    ]),
    eh =
      /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function ss(e) {
    return eh.test("" + e)
      ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
      : e;
  }
  var Li = null;
  function Mi(e) {
    return (
      (e = e.target || e.srcElement || window),
      e.correspondingUseElement && (e = e.correspondingUseElement),
      e.nodeType === 3 ? e.parentNode : e
    );
  }
  var ul = null,
    dl = null;
  function No(e) {
    var t = nl(e);
    if (t && (e = t.stateNode)) {
      var a = e[ut] || null;
      e: switch (((e = t.stateNode), t.type)) {
        case "input":
          if (
            (Oi(
              e,
              a.value,
              a.defaultValue,
              a.defaultValue,
              a.checked,
              a.defaultChecked,
              a.type,
              a.name,
            ),
            (t = a.name),
            a.type === "radio" && t != null)
          ) {
            for (a = e; a.parentNode;) a = a.parentNode;
            for (
              a = a.querySelectorAll(
                'input[name="' + wt("" + t) + '"][type="radio"]',
              ),
                t = 0;
              t < a.length;
              t++
            ) {
              var n = a[t];
              if (n !== e && n.form === e.form) {
                var s = n[ut] || null;
                if (!s) throw Error(u(90));
                Oi(
                  n,
                  s.value,
                  s.defaultValue,
                  s.defaultValue,
                  s.checked,
                  s.defaultChecked,
                  s.type,
                  s.name,
                );
              }
            }
            for (t = 0; t < a.length; t++)
              ((n = a[t]), n.form === e.form && po(n));
          }
          break e;
        case "textarea":
          vo(e, a.value, a.defaultValue);
          break e;
        case "select":
          ((t = a.value), t != null && rl(e, !!a.multiple, t, !1));
      }
    }
  }
  var Di = !1;
  function jo(e, t, a) {
    if (Di) return e(t, a);
    Di = !0;
    try {
      var n = e(t);
      return n;
    } finally {
      if (
        ((Di = !1),
        (ul !== null || dl !== null) &&
          (Qs(), ul && ((t = ul), (e = dl), (dl = ul = null), No(t), e)))
      )
        for (t = 0; t < e.length; t++) No(e[t]);
    }
  }
  function Xl(e, t) {
    var a = e.stateNode;
    if (a === null) return null;
    var n = a[ut] || null;
    if (n === null) return null;
    a = n[t];
    e: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        ((n = !n.disabled) ||
          ((e = e.type),
          (n = !(
            e === "button" ||
            e === "input" ||
            e === "select" ||
            e === "textarea"
          ))),
          (e = !n));
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (a && typeof a != "function") throw Error(u(231, t, typeof a));
    return a;
  }
  var Pt = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    ki = !1;
  if (Pt)
    try {
      var Vl = {};
      (Object.defineProperty(Vl, "passive", {
        get: function () {
          ki = !0;
        },
      }),
        window.addEventListener("test", Vl, Vl),
        window.removeEventListener("test", Vl, Vl));
    } catch {
      ki = !1;
    }
  var ma = null,
    Bi = null,
    is = null;
  function So() {
    if (is) return is;
    var e,
      t = Bi,
      a = t.length,
      n,
      s = "value" in ma ? ma.value : ma.textContent,
      i = s.length;
    for (e = 0; e < a && t[e] === s[e]; e++);
    var m = a - e;
    for (n = 1; n <= m && t[a - n] === s[i - n]; n++);
    return (is = s.slice(e, 1 < n ? 1 - n : void 0));
  }
  function cs(e) {
    var t = e.keyCode;
    return (
      "charCode" in e
        ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
        : (e = t),
      e === 10 && (e = 13),
      32 <= e || e === 13 ? e : 0
    );
  }
  function rs() {
    return !0;
  }
  function Eo() {
    return !1;
  }
  function dt(e) {
    function t(a, n, s, i, m) {
      ((this._reactName = a),
        (this._targetInst = s),
        (this.type = n),
        (this.nativeEvent = i),
        (this.target = m),
        (this.currentTarget = null));
      for (var v in e)
        e.hasOwnProperty(v) && ((a = e[v]), (this[v] = a ? a(i) : i[v]));
      return (
        (this.isDefaultPrevented = (
          i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1
        )
          ? rs
          : Eo),
        (this.isPropagationStopped = Eo),
        this
      );
    }
    return (
      T(t.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var a = this.nativeEvent;
          a &&
            (a.preventDefault
              ? a.preventDefault()
              : typeof a.returnValue != "unknown" && (a.returnValue = !1),
            (this.isDefaultPrevented = rs));
        },
        stopPropagation: function () {
          var a = this.nativeEvent;
          a &&
            (a.stopPropagation
              ? a.stopPropagation()
              : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0),
            (this.isPropagationStopped = rs));
        },
        persist: function () {},
        isPersistent: rs,
      }),
      t
    );
  }
  var za = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (e) {
        return e.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    os = dt(za),
    Kl = T({}, za, { view: 0, detail: 0 }),
    th = dt(Kl),
    zi,
    Fi,
    Zl,
    us = T({}, Kl, {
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
      getModifierState: Hi,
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
        return "movementX" in e
          ? e.movementX
          : (e !== Zl &&
              (Zl && e.type === "mousemove"
                ? ((zi = e.screenX - Zl.screenX), (Fi = e.screenY - Zl.screenY))
                : (Fi = zi = 0),
              (Zl = e)),
            zi);
      },
      movementY: function (e) {
        return "movementY" in e ? e.movementY : Fi;
      },
    }),
    wo = dt(us),
    ah = T({}, us, { dataTransfer: 0 }),
    lh = dt(ah),
    nh = T({}, Kl, { relatedTarget: 0 }),
    Ui = dt(nh),
    sh = T({}, za, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    ih = dt(sh),
    ch = T({}, za, {
      clipboardData: function (e) {
        return "clipboardData" in e ? e.clipboardData : window.clipboardData;
      },
    }),
    rh = dt(ch),
    oh = T({}, za, { data: 0 }),
    To = dt(oh),
    uh = {
      Esc: "Escape",
      Spacebar: " ",
      Left: "ArrowLeft",
      Up: "ArrowUp",
      Right: "ArrowRight",
      Down: "ArrowDown",
      Del: "Delete",
      Win: "OS",
      Menu: "ContextMenu",
      Apps: "ContextMenu",
      Scroll: "ScrollLock",
      MozPrintableKey: "Unidentified",
    },
    dh = {
      8: "Backspace",
      9: "Tab",
      12: "Clear",
      13: "Enter",
      16: "Shift",
      17: "Control",
      18: "Alt",
      19: "Pause",
      20: "CapsLock",
      27: "Escape",
      32: " ",
      33: "PageUp",
      34: "PageDown",
      35: "End",
      36: "Home",
      37: "ArrowLeft",
      38: "ArrowUp",
      39: "ArrowRight",
      40: "ArrowDown",
      45: "Insert",
      46: "Delete",
      112: "F1",
      113: "F2",
      114: "F3",
      115: "F4",
      116: "F5",
      117: "F6",
      118: "F7",
      119: "F8",
      120: "F9",
      121: "F10",
      122: "F11",
      123: "F12",
      144: "NumLock",
      145: "ScrollLock",
      224: "Meta",
    },
    fh = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function mh(e) {
    var t = this.nativeEvent;
    return t.getModifierState
      ? t.getModifierState(e)
      : (e = fh[e])
        ? !!t[e]
        : !1;
  }
  function Hi() {
    return mh;
  }
  var hh = T({}, Kl, {
      key: function (e) {
        if (e.key) {
          var t = uh[e.key] || e.key;
          if (t !== "Unidentified") return t;
        }
        return e.type === "keypress"
          ? ((e = cs(e)), e === 13 ? "Enter" : String.fromCharCode(e))
          : e.type === "keydown" || e.type === "keyup"
            ? dh[e.keyCode] || "Unidentified"
            : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: Hi,
      charCode: function (e) {
        return e.type === "keypress" ? cs(e) : 0;
      },
      keyCode: function (e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      },
      which: function (e) {
        return e.type === "keypress"
          ? cs(e)
          : e.type === "keydown" || e.type === "keyup"
            ? e.keyCode
            : 0;
      },
    }),
    ph = dt(hh),
    gh = T({}, us, {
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
    }),
    Ro = dt(gh),
    vh = T({}, Kl, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: Hi,
    }),
    yh = dt(vh),
    bh = T({}, za, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    xh = dt(bh),
    Nh = T({}, us, {
      deltaX: function (e) {
        return "deltaX" in e
          ? e.deltaX
          : "wheelDeltaX" in e
            ? -e.wheelDeltaX
            : 0;
      },
      deltaY: function (e) {
        return "deltaY" in e
          ? e.deltaY
          : "wheelDeltaY" in e
            ? -e.wheelDeltaY
            : "wheelDelta" in e
              ? -e.wheelDelta
              : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    jh = dt(Nh),
    Sh = T({}, za, { newState: 0, oldState: 0 }),
    Eh = dt(Sh),
    wh = [9, 13, 27, 32],
    qi = Pt && "CompositionEvent" in window,
    $l = null;
  Pt && "documentMode" in document && ($l = document.documentMode);
  var Th = Pt && "TextEvent" in window && !$l,
    Co = Pt && (!qi || ($l && 8 < $l && 11 >= $l)),
    Oo = " ",
    _o = !1;
  function Ao(e, t) {
    switch (e) {
      case "keyup":
        return wh.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Lo(e) {
    return (
      (e = e.detail),
      typeof e == "object" && "data" in e ? e.data : null
    );
  }
  var fl = !1;
  function Rh(e, t) {
    switch (e) {
      case "compositionend":
        return Lo(t);
      case "keypress":
        return t.which !== 32 ? null : ((_o = !0), Oo);
      case "textInput":
        return ((e = t.data), e === Oo && _o ? null : e);
      default:
        return null;
    }
  }
  function Ch(e, t) {
    if (fl)
      return e === "compositionend" || (!qi && Ao(e, t))
        ? ((e = So()), (is = Bi = ma = null), (fl = !1), e)
        : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
          if (t.char && 1 < t.char.length) return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return Co && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Oh = {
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
  function Mo(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Oh[e.type] : t === "textarea";
  }
  function Do(e, t, a, n) {
    (ul ? (dl ? dl.push(n) : (dl = [n])) : (ul = n),
      (t = Zs(t, "onChange")),
      0 < t.length &&
        ((a = new os("onChange", "change", null, a, n)),
        e.push({ event: a, listeners: t })));
  }
  var Il = null,
    Jl = null;
  function _h(e) {
    pf(e, 0);
  }
  function ds(e) {
    var t = Pl(e);
    if (po(t)) return e;
  }
  function ko(e, t) {
    if (e === "change") return t;
  }
  var Bo = !1;
  if (Pt) {
    var Wi;
    if (Pt) {
      var Yi = "oninput" in document;
      if (!Yi) {
        var zo = document.createElement("div");
        (zo.setAttribute("oninput", "return;"),
          (Yi = typeof zo.oninput == "function"));
      }
      Wi = Yi;
    } else Wi = !1;
    Bo = Wi && (!document.documentMode || 9 < document.documentMode);
  }
  function Fo() {
    Il && (Il.detachEvent("onpropertychange", Uo), (Jl = Il = null));
  }
  function Uo(e) {
    if (e.propertyName === "value" && ds(Jl)) {
      var t = [];
      (Do(t, Jl, e, Mi(e)), jo(_h, t));
    }
  }
  function Ah(e, t, a) {
    e === "focusin"
      ? (Fo(), (Il = t), (Jl = a), Il.attachEvent("onpropertychange", Uo))
      : e === "focusout" && Fo();
  }
  function Lh(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return ds(Jl);
  }
  function Mh(e, t) {
    if (e === "click") return ds(t);
  }
  function Dh(e, t) {
    if (e === "input" || e === "change") return ds(t);
  }
  function kh(e, t) {
    return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
  }
  var vt = typeof Object.is == "function" ? Object.is : kh;
  function en(e, t) {
    if (vt(e, t)) return !0;
    if (
      typeof e != "object" ||
      e === null ||
      typeof t != "object" ||
      t === null
    )
      return !1;
    var a = Object.keys(e),
      n = Object.keys(t);
    if (a.length !== n.length) return !1;
    for (n = 0; n < a.length; n++) {
      var s = a[n];
      if (!ot.call(t, s) || !vt(e[s], t[s])) return !1;
    }
    return !0;
  }
  function Ho(e) {
    for (; e && e.firstChild;) e = e.firstChild;
    return e;
  }
  function qo(e, t) {
    var a = Ho(e);
    e = 0;
    for (var n; a;) {
      if (a.nodeType === 3) {
        if (((n = e + a.textContent.length), e <= t && n >= t))
          return { node: a, offset: t - e };
        e = n;
      }
      e: {
        for (; a;) {
          if (a.nextSibling) {
            a = a.nextSibling;
            break e;
          }
          a = a.parentNode;
        }
        a = void 0;
      }
      a = Ho(a);
    }
  }
  function Wo(e, t) {
    return e && t
      ? e === t
        ? !0
        : e && e.nodeType === 3
          ? !1
          : t && t.nodeType === 3
            ? Wo(e, t.parentNode)
            : "contains" in e
              ? e.contains(t)
              : e.compareDocumentPosition
                ? !!(e.compareDocumentPosition(t) & 16)
                : !1
      : !1;
  }
  function Yo(e) {
    e =
      e != null &&
      e.ownerDocument != null &&
      e.ownerDocument.defaultView != null
        ? e.ownerDocument.defaultView
        : window;
    for (var t = ns(e.document); t instanceof e.HTMLIFrameElement;) {
      try {
        var a = typeof t.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) e = t.contentWindow;
      else break;
      t = ns(e.document);
    }
    return t;
  }
  function Qi(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return (
      t &&
      ((t === "input" &&
        (e.type === "text" ||
          e.type === "search" ||
          e.type === "tel" ||
          e.type === "url" ||
          e.type === "password")) ||
        t === "textarea" ||
        e.contentEditable === "true")
    );
  }
  var Bh = Pt && "documentMode" in document && 11 >= document.documentMode,
    ml = null,
    Gi = null,
    tn = null,
    Pi = !1;
  function Qo(e, t, a) {
    var n =
      a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    Pi ||
      ml == null ||
      ml !== ns(n) ||
      ((n = ml),
      "selectionStart" in n && Qi(n)
        ? (n = { start: n.selectionStart, end: n.selectionEnd })
        : ((n = (
            (n.ownerDocument && n.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (n = {
            anchorNode: n.anchorNode,
            anchorOffset: n.anchorOffset,
            focusNode: n.focusNode,
            focusOffset: n.focusOffset,
          })),
      (tn && en(tn, n)) ||
        ((tn = n),
        (n = Zs(Gi, "onSelect")),
        0 < n.length &&
          ((t = new os("onSelect", "select", null, t, a)),
          e.push({ event: t, listeners: n }),
          (t.target = ml))));
  }
  function Fa(e, t) {
    var a = {};
    return (
      (a[e.toLowerCase()] = t.toLowerCase()),
      (a["Webkit" + e] = "webkit" + t),
      (a["Moz" + e] = "moz" + t),
      a
    );
  }
  var hl = {
      animationend: Fa("Animation", "AnimationEnd"),
      animationiteration: Fa("Animation", "AnimationIteration"),
      animationstart: Fa("Animation", "AnimationStart"),
      transitionrun: Fa("Transition", "TransitionRun"),
      transitionstart: Fa("Transition", "TransitionStart"),
      transitioncancel: Fa("Transition", "TransitionCancel"),
      transitionend: Fa("Transition", "TransitionEnd"),
    },
    Xi = {},
    Go = {};
  Pt &&
    ((Go = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete hl.animationend.animation,
      delete hl.animationiteration.animation,
      delete hl.animationstart.animation),
    "TransitionEvent" in window || delete hl.transitionend.transition);
  function Ua(e) {
    if (Xi[e]) return Xi[e];
    if (!hl[e]) return e;
    var t = hl[e],
      a;
    for (a in t) if (t.hasOwnProperty(a) && a in Go) return (Xi[e] = t[a]);
    return e;
  }
  var Po = Ua("animationend"),
    Xo = Ua("animationiteration"),
    Vo = Ua("animationstart"),
    zh = Ua("transitionrun"),
    Fh = Ua("transitionstart"),
    Uh = Ua("transitioncancel"),
    Ko = Ua("transitionend"),
    Zo = new Map(),
    Vi =
      "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " ",
      );
  Vi.push("scrollEnd");
  function Mt(e, t) {
    (Zo.set(e, t), Ba(t, [e]));
  }
  var $o = new WeakMap();
  function Tt(e, t) {
    if (typeof e == "object" && e !== null) {
      var a = $o.get(e);
      return a !== void 0
        ? a
        : ((t = { value: e, source: t, stack: mo(t) }), $o.set(e, t), t);
    }
    return { value: e, source: t, stack: mo(t) };
  }
  var Rt = [],
    pl = 0,
    Ki = 0;
  function fs() {
    for (var e = pl, t = (Ki = pl = 0); t < e;) {
      var a = Rt[t];
      Rt[t++] = null;
      var n = Rt[t];
      Rt[t++] = null;
      var s = Rt[t];
      Rt[t++] = null;
      var i = Rt[t];
      if (((Rt[t++] = null), n !== null && s !== null)) {
        var m = n.pending;
        (m === null ? (s.next = s) : ((s.next = m.next), (m.next = s)),
          (n.pending = s));
      }
      i !== 0 && Io(a, s, i);
    }
  }
  function ms(e, t, a, n) {
    ((Rt[pl++] = e),
      (Rt[pl++] = t),
      (Rt[pl++] = a),
      (Rt[pl++] = n),
      (Ki |= n),
      (e.lanes |= n),
      (e = e.alternate),
      e !== null && (e.lanes |= n));
  }
  function Zi(e, t, a, n) {
    return (ms(e, t, a, n), hs(e));
  }
  function gl(e, t) {
    return (ms(e, null, null, t), hs(e));
  }
  function Io(e, t, a) {
    e.lanes |= a;
    var n = e.alternate;
    n !== null && (n.lanes |= a);
    for (var s = !1, i = e.return; i !== null;)
      ((i.childLanes |= a),
        (n = i.alternate),
        n !== null && (n.childLanes |= a),
        i.tag === 22 &&
          ((e = i.stateNode), e === null || e._visibility & 1 || (s = !0)),
        (e = i),
        (i = i.return));
    return e.tag === 3
      ? ((i = e.stateNode),
        s &&
          t !== null &&
          ((s = 31 - gt(a)),
          (e = i.hiddenUpdates),
          (n = e[s]),
          n === null ? (e[s] = [t]) : n.push(t),
          (t.lane = a | 536870912)),
        i)
      : null;
  }
  function hs(e) {
    if (50 < Rn) throw ((Rn = 0), (ar = null), Error(u(185)));
    for (var t = e.return; t !== null;) ((e = t), (t = e.return));
    return e.tag === 3 ? e.stateNode : null;
  }
  var vl = {};
  function Hh(e, t, a, n) {
    ((this.tag = e),
      (this.key = a),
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
      (this.mode = n),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null));
  }
  function yt(e, t, a, n) {
    return new Hh(e, t, a, n);
  }
  function $i(e) {
    return ((e = e.prototype), !(!e || !e.isReactComponent));
  }
  function Xt(e, t) {
    var a = e.alternate;
    return (
      a === null
        ? ((a = yt(e.tag, t, e.key, e.mode)),
          (a.elementType = e.elementType),
          (a.type = e.type),
          (a.stateNode = e.stateNode),
          (a.alternate = e),
          (e.alternate = a))
        : ((a.pendingProps = t),
          (a.type = e.type),
          (a.flags = 0),
          (a.subtreeFlags = 0),
          (a.deletions = null)),
      (a.flags = e.flags & 65011712),
      (a.childLanes = e.childLanes),
      (a.lanes = e.lanes),
      (a.child = e.child),
      (a.memoizedProps = e.memoizedProps),
      (a.memoizedState = e.memoizedState),
      (a.updateQueue = e.updateQueue),
      (t = e.dependencies),
      (a.dependencies =
        t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
      (a.sibling = e.sibling),
      (a.index = e.index),
      (a.ref = e.ref),
      (a.refCleanup = e.refCleanup),
      a
    );
  }
  function Jo(e, t) {
    e.flags &= 65011714;
    var a = e.alternate;
    return (
      a === null
        ? ((e.childLanes = 0),
          (e.lanes = t),
          (e.child = null),
          (e.subtreeFlags = 0),
          (e.memoizedProps = null),
          (e.memoizedState = null),
          (e.updateQueue = null),
          (e.dependencies = null),
          (e.stateNode = null))
        : ((e.childLanes = a.childLanes),
          (e.lanes = a.lanes),
          (e.child = a.child),
          (e.subtreeFlags = 0),
          (e.deletions = null),
          (e.memoizedProps = a.memoizedProps),
          (e.memoizedState = a.memoizedState),
          (e.updateQueue = a.updateQueue),
          (e.type = a.type),
          (t = a.dependencies),
          (e.dependencies =
            t === null
              ? null
              : { lanes: t.lanes, firstContext: t.firstContext })),
      e
    );
  }
  function ps(e, t, a, n, s, i) {
    var m = 0;
    if (((n = e), typeof e == "function")) $i(e) && (m = 1);
    else if (typeof e == "string")
      m = Wp(e, a, N.current)
        ? 26
        : e === "html" || e === "head" || e === "body"
          ? 27
          : 5;
    else
      e: switch (e) {
        case ce:
          return (
            (e = yt(31, a, t, s)),
            (e.elementType = ce),
            (e.lanes = i),
            e
          );
        case k:
          return Ha(a.children, s, i, t);
        case D:
          ((m = 8), (s |= 24));
          break;
        case G:
          return (
            (e = yt(12, a, t, s | 2)),
            (e.elementType = G),
            (e.lanes = i),
            e
          );
        case V:
          return ((e = yt(13, a, t, s)), (e.elementType = V), (e.lanes = i), e);
        case se:
          return (
            (e = yt(19, a, t, s)),
            (e.elementType = se),
            (e.lanes = i),
            e
          );
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case M:
              case _:
                m = 10;
                break e;
              case $:
                m = 9;
                break e;
              case P:
                m = 11;
                break e;
              case ae:
                m = 14;
                break e;
              case ne:
                ((m = 16), (n = null));
                break e;
            }
          ((m = 29),
            (a = Error(u(130, e === null ? "null" : typeof e, ""))),
            (n = null));
      }
    return (
      (t = yt(m, a, t, s)),
      (t.elementType = e),
      (t.type = n),
      (t.lanes = i),
      t
    );
  }
  function Ha(e, t, a, n) {
    return ((e = yt(7, e, n, t)), (e.lanes = a), e);
  }
  function Ii(e, t, a) {
    return ((e = yt(6, e, null, t)), (e.lanes = a), e);
  }
  function Ji(e, t, a) {
    return (
      (t = yt(4, e.children !== null ? e.children : [], e.key, t)),
      (t.lanes = a),
      (t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation,
      }),
      t
    );
  }
  var yl = [],
    bl = 0,
    gs = null,
    vs = 0,
    Ct = [],
    Ot = 0,
    qa = null,
    Vt = 1,
    Kt = "";
  function Wa(e, t) {
    ((yl[bl++] = vs), (yl[bl++] = gs), (gs = e), (vs = t));
  }
  function eu(e, t, a) {
    ((Ct[Ot++] = Vt), (Ct[Ot++] = Kt), (Ct[Ot++] = qa), (qa = e));
    var n = Vt;
    e = Kt;
    var s = 32 - gt(n) - 1;
    ((n &= ~(1 << s)), (a += 1));
    var i = 32 - gt(t) + s;
    if (30 < i) {
      var m = s - (s % 5);
      ((i = (n & ((1 << m) - 1)).toString(32)),
        (n >>= m),
        (s -= m),
        (Vt = (1 << (32 - gt(t) + s)) | (a << s) | n),
        (Kt = i + e));
    } else ((Vt = (1 << i) | (a << s) | n), (Kt = e));
  }
  function ec(e) {
    e.return !== null && (Wa(e, 1), eu(e, 1, 0));
  }
  function tc(e) {
    for (; e === gs;)
      ((gs = yl[--bl]), (yl[bl] = null), (vs = yl[--bl]), (yl[bl] = null));
    for (; e === qa;)
      ((qa = Ct[--Ot]),
        (Ct[Ot] = null),
        (Kt = Ct[--Ot]),
        (Ct[Ot] = null),
        (Vt = Ct[--Ot]),
        (Ct[Ot] = null));
  }
  var st = null,
    Ue = null,
    Re = !1,
    Ya = null,
    Ft = !1,
    ac = Error(u(519));
  function Qa(e) {
    var t = Error(u(418, ""));
    throw (nn(Tt(t, e)), ac);
  }
  function tu(e) {
    var t = e.stateNode,
      a = e.type,
      n = e.memoizedProps;
    switch (((t[tt] = e), (t[ut] = n), a)) {
      case "dialog":
        (Se("cancel", t), Se("close", t));
        break;
      case "iframe":
      case "object":
      case "embed":
        Se("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < On.length; a++) Se(On[a], t);
        break;
      case "source":
        Se("error", t);
        break;
      case "img":
      case "image":
      case "link":
        (Se("error", t), Se("load", t));
        break;
      case "details":
        Se("toggle", t);
        break;
      case "input":
        (Se("invalid", t),
          go(
            t,
            n.value,
            n.defaultValue,
            n.checked,
            n.defaultChecked,
            n.type,
            n.name,
            !0,
          ),
          ls(t));
        break;
      case "select":
        Se("invalid", t);
        break;
      case "textarea":
        (Se("invalid", t), yo(t, n.value, n.defaultValue, n.children), ls(t));
    }
    ((a = n.children),
      (typeof a != "string" && typeof a != "number" && typeof a != "bigint") ||
      t.textContent === "" + a ||
      n.suppressHydrationWarning === !0 ||
      bf(t.textContent, a)
        ? (n.popover != null && (Se("beforetoggle", t), Se("toggle", t)),
          n.onScroll != null && Se("scroll", t),
          n.onScrollEnd != null && Se("scrollend", t),
          n.onClick != null && (t.onclick = $s),
          (t = !0))
        : (t = !1),
      t || Qa(e));
  }
  function au(e) {
    for (st = e.return; st;)
      switch (st.tag) {
        case 5:
        case 13:
          Ft = !1;
          return;
        case 27:
        case 3:
          Ft = !0;
          return;
        default:
          st = st.return;
      }
  }
  function an(e) {
    if (e !== st) return !1;
    if (!Re) return (au(e), (Re = !0), !1);
    var t = e.tag,
      a;
    if (
      ((a = t !== 3 && t !== 27) &&
        ((a = t === 5) &&
          ((a = e.type),
          (a =
            !(a !== "form" && a !== "button") || yr(e.type, e.memoizedProps))),
        (a = !a)),
      a && Ue && Qa(e),
      au(e),
      t === 13)
    ) {
      if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
        throw Error(u(317));
      e: {
        for (e = e.nextSibling, t = 0; e;) {
          if (e.nodeType === 8)
            if (((a = e.data), a === "/$")) {
              if (t === 0) {
                Ue = kt(e.nextSibling);
                break e;
              }
              t--;
            } else (a !== "$" && a !== "$!" && a !== "$?") || t++;
          e = e.nextSibling;
        }
        Ue = null;
      }
    } else
      t === 27
        ? ((t = Ue), Oa(e.type) ? ((e = jr), (jr = null), (Ue = e)) : (Ue = t))
        : (Ue = st ? kt(e.stateNode.nextSibling) : null);
    return !0;
  }
  function ln() {
    ((Ue = st = null), (Re = !1));
  }
  function lu() {
    var e = Ya;
    return (
      e !== null &&
        (ht === null ? (ht = e) : ht.push.apply(ht, e), (Ya = null)),
      e
    );
  }
  function nn(e) {
    Ya === null ? (Ya = [e]) : Ya.push(e);
  }
  var lc = f(null),
    Ga = null,
    Zt = null;
  function ha(e, t, a) {
    (x(lc, t._currentValue), (t._currentValue = a));
  }
  function $t(e) {
    ((e._currentValue = lc.current), g(lc));
  }
  function nc(e, t, a) {
    for (; e !== null;) {
      var n = e.alternate;
      if (
        ((e.childLanes & t) !== t
          ? ((e.childLanes |= t), n !== null && (n.childLanes |= t))
          : n !== null && (n.childLanes & t) !== t && (n.childLanes |= t),
        e === a)
      )
        break;
      e = e.return;
    }
  }
  function sc(e, t, a, n) {
    var s = e.child;
    for (s !== null && (s.return = e); s !== null;) {
      var i = s.dependencies;
      if (i !== null) {
        var m = s.child;
        i = i.firstContext;
        e: for (; i !== null;) {
          var v = i;
          i = s;
          for (var E = 0; E < t.length; E++)
            if (v.context === t[E]) {
              ((i.lanes |= a),
                (v = i.alternate),
                v !== null && (v.lanes |= a),
                nc(i.return, a, e),
                n || (m = null));
              break e;
            }
          i = v.next;
        }
      } else if (s.tag === 18) {
        if (((m = s.return), m === null)) throw Error(u(341));
        ((m.lanes |= a),
          (i = m.alternate),
          i !== null && (i.lanes |= a),
          nc(m, a, e),
          (m = null));
      } else m = s.child;
      if (m !== null) m.return = s;
      else
        for (m = s; m !== null;) {
          if (m === e) {
            m = null;
            break;
          }
          if (((s = m.sibling), s !== null)) {
            ((s.return = m.return), (m = s));
            break;
          }
          m = m.return;
        }
      s = m;
    }
  }
  function sn(e, t, a, n) {
    e = null;
    for (var s = t, i = !1; s !== null;) {
      if (!i) {
        if ((s.flags & 524288) !== 0) i = !0;
        else if ((s.flags & 262144) !== 0) break;
      }
      if (s.tag === 10) {
        var m = s.alternate;
        if (m === null) throw Error(u(387));
        if (((m = m.memoizedProps), m !== null)) {
          var v = s.type;
          vt(s.pendingProps.value, m.value) ||
            (e !== null ? e.push(v) : (e = [v]));
        }
      } else if (s === Z.current) {
        if (((m = s.alternate), m === null)) throw Error(u(387));
        m.memoizedState.memoizedState !== s.memoizedState.memoizedState &&
          (e !== null ? e.push(kn) : (e = [kn]));
      }
      s = s.return;
    }
    (e !== null && sc(t, e, a, n), (t.flags |= 262144));
  }
  function ys(e) {
    for (e = e.firstContext; e !== null;) {
      if (!vt(e.context._currentValue, e.memoizedValue)) return !0;
      e = e.next;
    }
    return !1;
  }
  function Pa(e) {
    ((Ga = e),
      (Zt = null),
      (e = e.dependencies),
      e !== null && (e.firstContext = null));
  }
  function at(e) {
    return nu(Ga, e);
  }
  function bs(e, t) {
    return (Ga === null && Pa(e), nu(e, t));
  }
  function nu(e, t) {
    var a = t._currentValue;
    if (((t = { context: t, memoizedValue: a, next: null }), Zt === null)) {
      if (e === null) throw Error(u(308));
      ((Zt = t),
        (e.dependencies = { lanes: 0, firstContext: t }),
        (e.flags |= 524288));
    } else Zt = Zt.next = t;
    return a;
  }
  var qh =
      typeof AbortController < "u"
        ? AbortController
        : function () {
            var e = [],
              t = (this.signal = {
                aborted: !1,
                addEventListener: function (a, n) {
                  e.push(n);
                },
              });
            this.abort = function () {
              ((t.aborted = !0),
                e.forEach(function (a) {
                  return a();
                }));
            };
          },
    Wh = c.unstable_scheduleCallback,
    Yh = c.unstable_NormalPriority,
    Ge = {
      $$typeof: _,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0,
    };
  function ic() {
    return { controller: new qh(), data: new Map(), refCount: 0 };
  }
  function cn(e) {
    (e.refCount--,
      e.refCount === 0 &&
        Wh(Yh, function () {
          e.controller.abort();
        }));
  }
  var rn = null,
    cc = 0,
    xl = 0,
    Nl = null;
  function Qh(e, t) {
    if (rn === null) {
      var a = (rn = []);
      ((cc = 0),
        (xl = or()),
        (Nl = {
          status: "pending",
          value: void 0,
          then: function (n) {
            a.push(n);
          },
        }));
    }
    return (cc++, t.then(su, su), t);
  }
  function su() {
    if (--cc === 0 && rn !== null) {
      Nl !== null && (Nl.status = "fulfilled");
      var e = rn;
      ((rn = null), (xl = 0), (Nl = null));
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function Gh(e, t) {
    var a = [],
      n = {
        status: "pending",
        value: null,
        reason: null,
        then: function (s) {
          a.push(s);
        },
      };
    return (
      e.then(
        function () {
          ((n.status = "fulfilled"), (n.value = t));
          for (var s = 0; s < a.length; s++) (0, a[s])(t);
        },
        function (s) {
          for (n.status = "rejected", n.reason = s, s = 0; s < a.length; s++)
            (0, a[s])(void 0);
        },
      ),
      n
    );
  }
  var iu = H.S;
  H.S = function (e, t) {
    (typeof t == "object" &&
      t !== null &&
      typeof t.then == "function" &&
      Qh(e, t),
      iu !== null && iu(e, t));
  };
  var Xa = f(null);
  function rc() {
    var e = Xa.current;
    return e !== null ? e : De.pooledCache;
  }
  function xs(e, t) {
    t === null ? x(Xa, Xa.current) : x(Xa, t.pool);
  }
  function cu() {
    var e = rc();
    return e === null ? null : { parent: Ge._currentValue, pool: e };
  }
  var on = Error(u(460)),
    ru = Error(u(474)),
    Ns = Error(u(542)),
    oc = { then: function () {} };
  function ou(e) {
    return ((e = e.status), e === "fulfilled" || e === "rejected");
  }
  function js() {}
  function uu(e, t, a) {
    switch (
      ((a = e[a]),
      a === void 0 ? e.push(t) : a !== t && (t.then(js, js), (t = a)),
      t.status)
    ) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw ((e = t.reason), fu(e), e);
      default:
        if (typeof t.status == "string") t.then(js, js);
        else {
          if (((e = De), e !== null && 100 < e.shellSuspendCounter))
            throw Error(u(482));
          ((e = t),
            (e.status = "pending"),
            e.then(
              function (n) {
                if (t.status === "pending") {
                  var s = t;
                  ((s.status = "fulfilled"), (s.value = n));
                }
              },
              function (n) {
                if (t.status === "pending") {
                  var s = t;
                  ((s.status = "rejected"), (s.reason = n));
                }
              },
            ));
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw ((e = t.reason), fu(e), e);
        }
        throw ((un = t), on);
    }
  }
  var un = null;
  function du() {
    if (un === null) throw Error(u(459));
    var e = un;
    return ((un = null), e);
  }
  function fu(e) {
    if (e === on || e === Ns) throw Error(u(483));
  }
  var pa = !1;
  function uc(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null,
    };
  }
  function dc(e, t) {
    ((e = e.updateQueue),
      t.updateQueue === e &&
        (t.updateQueue = {
          baseState: e.baseState,
          firstBaseUpdate: e.firstBaseUpdate,
          lastBaseUpdate: e.lastBaseUpdate,
          shared: e.shared,
          callbacks: null,
        }));
  }
  function ga(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function va(e, t, a) {
    var n = e.updateQueue;
    if (n === null) return null;
    if (((n = n.shared), (Ce & 2) !== 0)) {
      var s = n.pending;
      return (
        s === null ? (t.next = t) : ((t.next = s.next), (s.next = t)),
        (n.pending = t),
        (t = hs(e)),
        Io(e, null, a),
        t
      );
    }
    return (ms(e, n, t, a), hs(e));
  }
  function dn(e, t, a) {
    if (
      ((t = t.updateQueue), t !== null && ((t = t.shared), (a & 4194048) !== 0))
    ) {
      var n = t.lanes;
      ((n &= e.pendingLanes), (a |= n), (t.lanes = a), no(e, a));
    }
  }
  function fc(e, t) {
    var a = e.updateQueue,
      n = e.alternate;
    if (n !== null && ((n = n.updateQueue), a === n)) {
      var s = null,
        i = null;
      if (((a = a.firstBaseUpdate), a !== null)) {
        do {
          var m = {
            lane: a.lane,
            tag: a.tag,
            payload: a.payload,
            callback: null,
            next: null,
          };
          (i === null ? (s = i = m) : (i = i.next = m), (a = a.next));
        } while (a !== null);
        i === null ? (s = i = t) : (i = i.next = t);
      } else s = i = t;
      ((a = {
        baseState: n.baseState,
        firstBaseUpdate: s,
        lastBaseUpdate: i,
        shared: n.shared,
        callbacks: n.callbacks,
      }),
        (e.updateQueue = a));
      return;
    }
    ((e = a.lastBaseUpdate),
      e === null ? (a.firstBaseUpdate = t) : (e.next = t),
      (a.lastBaseUpdate = t));
  }
  var mc = !1;
  function fn() {
    if (mc) {
      var e = Nl;
      if (e !== null) throw e;
    }
  }
  function mn(e, t, a, n) {
    mc = !1;
    var s = e.updateQueue;
    pa = !1;
    var i = s.firstBaseUpdate,
      m = s.lastBaseUpdate,
      v = s.shared.pending;
    if (v !== null) {
      s.shared.pending = null;
      var E = v,
        W = E.next;
      ((E.next = null), m === null ? (i = W) : (m.next = W), (m = E));
      var I = e.alternate;
      I !== null &&
        ((I = I.updateQueue),
        (v = I.lastBaseUpdate),
        v !== m &&
          (v === null ? (I.firstBaseUpdate = W) : (v.next = W),
          (I.lastBaseUpdate = E)));
    }
    if (i !== null) {
      var te = s.baseState;
      ((m = 0), (I = W = E = null), (v = i));
      do {
        var Y = v.lane & -536870913,
          Q = Y !== v.lane;
        if (Q ? (Ee & Y) === Y : (n & Y) === Y) {
          (Y !== 0 && Y === xl && (mc = !0),
            I !== null &&
              (I = I.next =
                {
                  lane: 0,
                  tag: v.tag,
                  payload: v.payload,
                  callback: null,
                  next: null,
                }));
          e: {
            var ve = e,
              pe = v;
            Y = t;
            var Le = a;
            switch (pe.tag) {
              case 1:
                if (((ve = pe.payload), typeof ve == "function")) {
                  te = ve.call(Le, te, Y);
                  break e;
                }
                te = ve;
                break e;
              case 3:
                ve.flags = (ve.flags & -65537) | 128;
              case 0:
                if (
                  ((ve = pe.payload),
                  (Y = typeof ve == "function" ? ve.call(Le, te, Y) : ve),
                  Y == null)
                )
                  break e;
                te = T({}, te, Y);
                break e;
              case 2:
                pa = !0;
            }
          }
          ((Y = v.callback),
            Y !== null &&
              ((e.flags |= 64),
              Q && (e.flags |= 8192),
              (Q = s.callbacks),
              Q === null ? (s.callbacks = [Y]) : Q.push(Y)));
        } else
          ((Q = {
            lane: Y,
            tag: v.tag,
            payload: v.payload,
            callback: v.callback,
            next: null,
          }),
            I === null ? ((W = I = Q), (E = te)) : (I = I.next = Q),
            (m |= Y));
        if (((v = v.next), v === null)) {
          if (((v = s.shared.pending), v === null)) break;
          ((Q = v),
            (v = Q.next),
            (Q.next = null),
            (s.lastBaseUpdate = Q),
            (s.shared.pending = null));
        }
      } while (!0);
      (I === null && (E = te),
        (s.baseState = E),
        (s.firstBaseUpdate = W),
        (s.lastBaseUpdate = I),
        i === null && (s.shared.lanes = 0),
        (wa |= m),
        (e.lanes = m),
        (e.memoizedState = te));
    }
  }
  function mu(e, t) {
    if (typeof e != "function") throw Error(u(191, e));
    e.call(t);
  }
  function hu(e, t) {
    var a = e.callbacks;
    if (a !== null)
      for (e.callbacks = null, e = 0; e < a.length; e++) mu(a[e], t);
  }
  var jl = f(null),
    Ss = f(0);
  function pu(e, t) {
    ((e = na), x(Ss, e), x(jl, t), (na = e | t.baseLanes));
  }
  function hc() {
    (x(Ss, na), x(jl, jl.current));
  }
  function pc() {
    ((na = Ss.current), g(jl), g(Ss));
  }
  var ya = 0,
    xe = null,
    _e = null,
    Ye = null,
    Es = !1,
    Sl = !1,
    Va = !1,
    ws = 0,
    hn = 0,
    El = null,
    Ph = 0;
  function qe() {
    throw Error(u(321));
  }
  function gc(e, t) {
    if (t === null) return !1;
    for (var a = 0; a < t.length && a < e.length; a++)
      if (!vt(e[a], t[a])) return !1;
    return !0;
  }
  function vc(e, t, a, n, s, i) {
    return (
      (ya = i),
      (xe = t),
      (t.memoizedState = null),
      (t.updateQueue = null),
      (t.lanes = 0),
      (H.H = e === null || e.memoizedState === null ? Iu : Ju),
      (Va = !1),
      (i = a(n, s)),
      (Va = !1),
      Sl && (i = vu(t, a, n, s)),
      gu(e),
      i
    );
  }
  function gu(e) {
    H.H = As;
    var t = _e !== null && _e.next !== null;
    if (((ya = 0), (Ye = _e = xe = null), (Es = !1), (hn = 0), (El = null), t))
      throw Error(u(300));
    e === null ||
      Ke ||
      ((e = e.dependencies), e !== null && ys(e) && (Ke = !0));
  }
  function vu(e, t, a, n) {
    xe = e;
    var s = 0;
    do {
      if ((Sl && (El = null), (hn = 0), (Sl = !1), 25 <= s))
        throw Error(u(301));
      if (((s += 1), (Ye = _e = null), e.updateQueue != null)) {
        var i = e.updateQueue;
        ((i.lastEffect = null),
          (i.events = null),
          (i.stores = null),
          i.memoCache != null && (i.memoCache.index = 0));
      }
      ((H.H = Jh), (i = t(a, n)));
    } while (Sl);
    return i;
  }
  function Xh() {
    var e = H.H,
      t = e.useState()[0];
    return (
      (t = typeof t.then == "function" ? pn(t) : t),
      (e = e.useState()[0]),
      (_e !== null ? _e.memoizedState : null) !== e && (xe.flags |= 1024),
      t
    );
  }
  function yc() {
    var e = ws !== 0;
    return ((ws = 0), e);
  }
  function bc(e, t, a) {
    ((t.updateQueue = e.updateQueue), (t.flags &= -2053), (e.lanes &= ~a));
  }
  function xc(e) {
    if (Es) {
      for (e = e.memoizedState; e !== null;) {
        var t = e.queue;
        (t !== null && (t.pending = null), (e = e.next));
      }
      Es = !1;
    }
    ((ya = 0), (Ye = _e = xe = null), (Sl = !1), (hn = ws = 0), (El = null));
  }
  function ft() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return (Ye === null ? (xe.memoizedState = Ye = e) : (Ye = Ye.next = e), Ye);
  }
  function Qe() {
    if (_e === null) {
      var e = xe.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = _e.next;
    var t = Ye === null ? xe.memoizedState : Ye.next;
    if (t !== null) ((Ye = t), (_e = e));
    else {
      if (e === null)
        throw xe.alternate === null ? Error(u(467)) : Error(u(310));
      ((_e = e),
        (e = {
          memoizedState: _e.memoizedState,
          baseState: _e.baseState,
          baseQueue: _e.baseQueue,
          queue: _e.queue,
          next: null,
        }),
        Ye === null ? (xe.memoizedState = Ye = e) : (Ye = Ye.next = e));
    }
    return Ye;
  }
  function Nc() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function pn(e) {
    var t = hn;
    return (
      (hn += 1),
      El === null && (El = []),
      (e = uu(El, e, t)),
      (t = xe),
      (Ye === null ? t.memoizedState : Ye.next) === null &&
        ((t = t.alternate),
        (H.H = t === null || t.memoizedState === null ? Iu : Ju)),
      e
    );
  }
  function Ts(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return pn(e);
      if (e.$$typeof === _) return at(e);
    }
    throw Error(u(438, String(e)));
  }
  function jc(e) {
    var t = null,
      a = xe.updateQueue;
    if ((a !== null && (t = a.memoCache), t == null)) {
      var n = xe.alternate;
      n !== null &&
        ((n = n.updateQueue),
        n !== null &&
          ((n = n.memoCache),
          n != null &&
            (t = {
              data: n.data.map(function (s) {
                return s.slice();
              }),
              index: 0,
            })));
    }
    if (
      (t == null && (t = { data: [], index: 0 }),
      a === null && ((a = Nc()), (xe.updateQueue = a)),
      (a.memoCache = t),
      (a = t.data[t.index]),
      a === void 0)
    )
      for (a = t.data[t.index] = Array(e), n = 0; n < e; n++) a[n] = me;
    return (t.index++, a);
  }
  function It(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Rs(e) {
    var t = Qe();
    return Sc(t, _e, e);
  }
  function Sc(e, t, a) {
    var n = e.queue;
    if (n === null) throw Error(u(311));
    n.lastRenderedReducer = a;
    var s = e.baseQueue,
      i = n.pending;
    if (i !== null) {
      if (s !== null) {
        var m = s.next;
        ((s.next = i.next), (i.next = m));
      }
      ((t.baseQueue = s = i), (n.pending = null));
    }
    if (((i = e.baseState), s === null)) e.memoizedState = i;
    else {
      t = s.next;
      var v = (m = null),
        E = null,
        W = t,
        I = !1;
      do {
        var te = W.lane & -536870913;
        if (te !== W.lane ? (Ee & te) === te : (ya & te) === te) {
          var Y = W.revertLane;
          if (Y === 0)
            (E !== null &&
              (E = E.next =
                {
                  lane: 0,
                  revertLane: 0,
                  action: W.action,
                  hasEagerState: W.hasEagerState,
                  eagerState: W.eagerState,
                  next: null,
                }),
              te === xl && (I = !0));
          else if ((ya & Y) === Y) {
            ((W = W.next), Y === xl && (I = !0));
            continue;
          } else
            ((te = {
              lane: 0,
              revertLane: W.revertLane,
              action: W.action,
              hasEagerState: W.hasEagerState,
              eagerState: W.eagerState,
              next: null,
            }),
              E === null ? ((v = E = te), (m = i)) : (E = E.next = te),
              (xe.lanes |= Y),
              (wa |= Y));
          ((te = W.action),
            Va && a(i, te),
            (i = W.hasEagerState ? W.eagerState : a(i, te)));
        } else
          ((Y = {
            lane: te,
            revertLane: W.revertLane,
            action: W.action,
            hasEagerState: W.hasEagerState,
            eagerState: W.eagerState,
            next: null,
          }),
            E === null ? ((v = E = Y), (m = i)) : (E = E.next = Y),
            (xe.lanes |= te),
            (wa |= te));
        W = W.next;
      } while (W !== null && W !== t);
      if (
        (E === null ? (m = i) : (E.next = v),
        !vt(i, e.memoizedState) && ((Ke = !0), I && ((a = Nl), a !== null)))
      )
        throw a;
      ((e.memoizedState = i),
        (e.baseState = m),
        (e.baseQueue = E),
        (n.lastRenderedState = i));
    }
    return (s === null && (n.lanes = 0), [e.memoizedState, n.dispatch]);
  }
  function Ec(e) {
    var t = Qe(),
      a = t.queue;
    if (a === null) throw Error(u(311));
    a.lastRenderedReducer = e;
    var n = a.dispatch,
      s = a.pending,
      i = t.memoizedState;
    if (s !== null) {
      a.pending = null;
      var m = (s = s.next);
      do ((i = e(i, m.action)), (m = m.next));
      while (m !== s);
      (vt(i, t.memoizedState) || (Ke = !0),
        (t.memoizedState = i),
        t.baseQueue === null && (t.baseState = i),
        (a.lastRenderedState = i));
    }
    return [i, n];
  }
  function yu(e, t, a) {
    var n = xe,
      s = Qe(),
      i = Re;
    if (i) {
      if (a === void 0) throw Error(u(407));
      a = a();
    } else a = t();
    var m = !vt((_e || s).memoizedState, a);
    (m && ((s.memoizedState = a), (Ke = !0)), (s = s.queue));
    var v = Nu.bind(null, n, s, e);
    if (
      (gn(2048, 8, v, [e]),
      s.getSnapshot !== t || m || (Ye !== null && Ye.memoizedState.tag & 1))
    ) {
      if (
        ((n.flags |= 2048),
        wl(9, Cs(), xu.bind(null, n, s, a, t), null),
        De === null)
      )
        throw Error(u(349));
      i || (ya & 124) !== 0 || bu(n, t, a);
    }
    return a;
  }
  function bu(e, t, a) {
    ((e.flags |= 16384),
      (e = { getSnapshot: t, value: a }),
      (t = xe.updateQueue),
      t === null
        ? ((t = Nc()), (xe.updateQueue = t), (t.stores = [e]))
        : ((a = t.stores), a === null ? (t.stores = [e]) : a.push(e)));
  }
  function xu(e, t, a, n) {
    ((t.value = a), (t.getSnapshot = n), ju(t) && Su(e));
  }
  function Nu(e, t, a) {
    return a(function () {
      ju(t) && Su(e);
    });
  }
  function ju(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var a = t();
      return !vt(e, a);
    } catch {
      return !0;
    }
  }
  function Su(e) {
    var t = gl(e, 2);
    t !== null && St(t, e, 2);
  }
  function wc(e) {
    var t = ft();
    if (typeof e == "function") {
      var a = e;
      if (((e = a()), Va)) {
        da(!0);
        try {
          a();
        } finally {
          da(!1);
        }
      }
    }
    return (
      (t.memoizedState = t.baseState = e),
      (t.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: It,
        lastRenderedState: e,
      }),
      t
    );
  }
  function Eu(e, t, a, n) {
    return ((e.baseState = a), Sc(e, _e, typeof n == "function" ? n : It));
  }
  function Vh(e, t, a, n, s) {
    if (_s(e)) throw Error(u(485));
    if (((e = t.action), e !== null)) {
      var i = {
        payload: s,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function (m) {
          i.listeners.push(m);
        },
      };
      (H.T !== null ? a(!0) : (i.isTransition = !1),
        n(i),
        (a = t.pending),
        a === null
          ? ((i.next = t.pending = i), wu(t, i))
          : ((i.next = a.next), (t.pending = a.next = i)));
    }
  }
  function wu(e, t) {
    var a = t.action,
      n = t.payload,
      s = e.state;
    if (t.isTransition) {
      var i = H.T,
        m = {};
      H.T = m;
      try {
        var v = a(s, n),
          E = H.S;
        (E !== null && E(m, v), Tu(e, t, v));
      } catch (W) {
        Tc(e, t, W);
      } finally {
        H.T = i;
      }
    } else
      try {
        ((i = a(s, n)), Tu(e, t, i));
      } catch (W) {
        Tc(e, t, W);
      }
  }
  function Tu(e, t, a) {
    a !== null && typeof a == "object" && typeof a.then == "function"
      ? a.then(
          function (n) {
            Ru(e, t, n);
          },
          function (n) {
            return Tc(e, t, n);
          },
        )
      : Ru(e, t, a);
  }
  function Ru(e, t, a) {
    ((t.status = "fulfilled"),
      (t.value = a),
      Cu(t),
      (e.state = a),
      (t = e.pending),
      t !== null &&
        ((a = t.next),
        a === t ? (e.pending = null) : ((a = a.next), (t.next = a), wu(e, a))));
  }
  function Tc(e, t, a) {
    var n = e.pending;
    if (((e.pending = null), n !== null)) {
      n = n.next;
      do ((t.status = "rejected"), (t.reason = a), Cu(t), (t = t.next));
      while (t !== n);
    }
    e.action = null;
  }
  function Cu(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function Ou(e, t) {
    return t;
  }
  function _u(e, t) {
    if (Re) {
      var a = De.formState;
      if (a !== null) {
        e: {
          var n = xe;
          if (Re) {
            if (Ue) {
              t: {
                for (var s = Ue, i = Ft; s.nodeType !== 8;) {
                  if (!i) {
                    s = null;
                    break t;
                  }
                  if (((s = kt(s.nextSibling)), s === null)) {
                    s = null;
                    break t;
                  }
                }
                ((i = s.data), (s = i === "F!" || i === "F" ? s : null));
              }
              if (s) {
                ((Ue = kt(s.nextSibling)), (n = s.data === "F!"));
                break e;
              }
            }
            Qa(n);
          }
          n = !1;
        }
        n && (t = a[0]);
      }
    }
    return (
      (a = ft()),
      (a.memoizedState = a.baseState = t),
      (n = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ou,
        lastRenderedState: t,
      }),
      (a.queue = n),
      (a = Ku.bind(null, xe, n)),
      (n.dispatch = a),
      (n = wc(!1)),
      (i = Ac.bind(null, xe, !1, n.queue)),
      (n = ft()),
      (s = { state: t, dispatch: null, action: e, pending: null }),
      (n.queue = s),
      (a = Vh.bind(null, xe, s, i, a)),
      (s.dispatch = a),
      (n.memoizedState = e),
      [t, a, !1]
    );
  }
  function Au(e) {
    var t = Qe();
    return Lu(t, _e, e);
  }
  function Lu(e, t, a) {
    if (
      ((t = Sc(e, t, Ou)[0]),
      (e = Rs(It)[0]),
      typeof t == "object" && t !== null && typeof t.then == "function")
    )
      try {
        var n = pn(t);
      } catch (m) {
        throw m === on ? Ns : m;
      }
    else n = t;
    t = Qe();
    var s = t.queue,
      i = s.dispatch;
    return (
      a !== t.memoizedState &&
        ((xe.flags |= 2048), wl(9, Cs(), Kh.bind(null, s, a), null)),
      [n, i, e]
    );
  }
  function Kh(e, t) {
    e.action = t;
  }
  function Mu(e) {
    var t = Qe(),
      a = _e;
    if (a !== null) return Lu(t, a, e);
    (Qe(), (t = t.memoizedState), (a = Qe()));
    var n = a.queue.dispatch;
    return ((a.memoizedState = e), [t, n, !1]);
  }
  function wl(e, t, a, n) {
    return (
      (e = { tag: e, create: a, deps: n, inst: t, next: null }),
      (t = xe.updateQueue),
      t === null && ((t = Nc()), (xe.updateQueue = t)),
      (a = t.lastEffect),
      a === null
        ? (t.lastEffect = e.next = e)
        : ((n = a.next), (a.next = e), (e.next = n), (t.lastEffect = e)),
      e
    );
  }
  function Cs() {
    return { destroy: void 0, resource: void 0 };
  }
  function Du() {
    return Qe().memoizedState;
  }
  function Os(e, t, a, n) {
    var s = ft();
    ((n = n === void 0 ? null : n),
      (xe.flags |= e),
      (s.memoizedState = wl(1 | t, Cs(), a, n)));
  }
  function gn(e, t, a, n) {
    var s = Qe();
    n = n === void 0 ? null : n;
    var i = s.memoizedState.inst;
    _e !== null && n !== null && gc(n, _e.memoizedState.deps)
      ? (s.memoizedState = wl(t, i, a, n))
      : ((xe.flags |= e), (s.memoizedState = wl(1 | t, i, a, n)));
  }
  function ku(e, t) {
    Os(8390656, 8, e, t);
  }
  function Bu(e, t) {
    gn(2048, 8, e, t);
  }
  function zu(e, t) {
    return gn(4, 2, e, t);
  }
  function Fu(e, t) {
    return gn(4, 4, e, t);
  }
  function Uu(e, t) {
    if (typeof t == "function") {
      e = e();
      var a = t(e);
      return function () {
        typeof a == "function" ? a() : t(null);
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
  function Hu(e, t, a) {
    ((a = a != null ? a.concat([e]) : null), gn(4, 4, Uu.bind(null, t, e), a));
  }
  function Rc() {}
  function qu(e, t) {
    var a = Qe();
    t = t === void 0 ? null : t;
    var n = a.memoizedState;
    return t !== null && gc(t, n[1]) ? n[0] : ((a.memoizedState = [e, t]), e);
  }
  function Wu(e, t) {
    var a = Qe();
    t = t === void 0 ? null : t;
    var n = a.memoizedState;
    if (t !== null && gc(t, n[1])) return n[0];
    if (((n = e()), Va)) {
      da(!0);
      try {
        e();
      } finally {
        da(!1);
      }
    }
    return ((a.memoizedState = [n, t]), n);
  }
  function Cc(e, t, a) {
    return a === void 0 || (ya & 1073741824) !== 0
      ? (e.memoizedState = t)
      : ((e.memoizedState = a), (e = Gd()), (xe.lanes |= e), (wa |= e), a);
  }
  function Yu(e, t, a, n) {
    return vt(a, t)
      ? a
      : jl.current !== null
        ? ((e = Cc(e, a, n)), vt(e, t) || (Ke = !0), e)
        : (ya & 42) === 0
          ? ((Ke = !0), (e.memoizedState = a))
          : ((e = Gd()), (xe.lanes |= e), (wa |= e), t);
  }
  function Qu(e, t, a, n, s) {
    var i = le.p;
    le.p = i !== 0 && 8 > i ? i : 8;
    var m = H.T,
      v = {};
    ((H.T = v), Ac(e, !1, t, a));
    try {
      var E = s(),
        W = H.S;
      if (
        (W !== null && W(v, E),
        E !== null && typeof E == "object" && typeof E.then == "function")
      ) {
        var I = Gh(E, n);
        vn(e, t, I, jt(e));
      } else vn(e, t, n, jt(e));
    } catch (te) {
      vn(e, t, { then: function () {}, status: "rejected", reason: te }, jt());
    } finally {
      ((le.p = i), (H.T = m));
    }
  }
  function Zh() {}
  function Oc(e, t, a, n) {
    if (e.tag !== 5) throw Error(u(476));
    var s = Gu(e).queue;
    Qu(
      e,
      s,
      t,
      ie,
      a === null
        ? Zh
        : function () {
            return (Pu(e), a(n));
          },
    );
  }
  function Gu(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: ie,
      baseState: ie,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: It,
        lastRenderedState: ie,
      },
      next: null,
    };
    var a = {};
    return (
      (t.next = {
        memoizedState: a,
        baseState: a,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: It,
          lastRenderedState: a,
        },
        next: null,
      }),
      (e.memoizedState = t),
      (e = e.alternate),
      e !== null && (e.memoizedState = t),
      t
    );
  }
  function Pu(e) {
    var t = Gu(e).next.queue;
    vn(e, t, {}, jt());
  }
  function _c() {
    return at(kn);
  }
  function Xu() {
    return Qe().memoizedState;
  }
  function Vu() {
    return Qe().memoizedState;
  }
  function $h(e) {
    for (var t = e.return; t !== null;) {
      switch (t.tag) {
        case 24:
        case 3:
          var a = jt();
          e = ga(a);
          var n = va(t, e, a);
          (n !== null && (St(n, t, a), dn(n, t, a)),
            (t = { cache: ic() }),
            (e.payload = t));
          return;
      }
      t = t.return;
    }
  }
  function Ih(e, t, a) {
    var n = jt();
    ((a = {
      lane: n,
      revertLane: 0,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
      _s(e)
        ? Zu(t, a)
        : ((a = Zi(e, t, a, n)), a !== null && (St(a, e, n), $u(a, t, n))));
  }
  function Ku(e, t, a) {
    var n = jt();
    vn(e, t, a, n);
  }
  function vn(e, t, a, n) {
    var s = {
      lane: n,
      revertLane: 0,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    };
    if (_s(e)) Zu(t, s);
    else {
      var i = e.alternate;
      if (
        e.lanes === 0 &&
        (i === null || i.lanes === 0) &&
        ((i = t.lastRenderedReducer), i !== null)
      )
        try {
          var m = t.lastRenderedState,
            v = i(m, a);
          if (((s.hasEagerState = !0), (s.eagerState = v), vt(v, m)))
            return (ms(e, t, s, 0), De === null && fs(), !1);
        } catch {
        } finally {
        }
      if (((a = Zi(e, t, s, n)), a !== null))
        return (St(a, e, n), $u(a, t, n), !0);
    }
    return !1;
  }
  function Ac(e, t, a, n) {
    if (
      ((n = {
        lane: 2,
        revertLane: or(),
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      _s(e))
    ) {
      if (t) throw Error(u(479));
    } else ((t = Zi(e, a, n, 2)), t !== null && St(t, e, 2));
  }
  function _s(e) {
    var t = e.alternate;
    return e === xe || (t !== null && t === xe);
  }
  function Zu(e, t) {
    Sl = Es = !0;
    var a = e.pending;
    (a === null ? (t.next = t) : ((t.next = a.next), (a.next = t)),
      (e.pending = t));
  }
  function $u(e, t, a) {
    if ((a & 4194048) !== 0) {
      var n = t.lanes;
      ((n &= e.pendingLanes), (a |= n), (t.lanes = a), no(e, a));
    }
  }
  var As = {
      readContext: at,
      use: Ts,
      useCallback: qe,
      useContext: qe,
      useEffect: qe,
      useImperativeHandle: qe,
      useLayoutEffect: qe,
      useInsertionEffect: qe,
      useMemo: qe,
      useReducer: qe,
      useRef: qe,
      useState: qe,
      useDebugValue: qe,
      useDeferredValue: qe,
      useTransition: qe,
      useSyncExternalStore: qe,
      useId: qe,
      useHostTransitionStatus: qe,
      useFormState: qe,
      useActionState: qe,
      useOptimistic: qe,
      useMemoCache: qe,
      useCacheRefresh: qe,
    },
    Iu = {
      readContext: at,
      use: Ts,
      useCallback: function (e, t) {
        return ((ft().memoizedState = [e, t === void 0 ? null : t]), e);
      },
      useContext: at,
      useEffect: ku,
      useImperativeHandle: function (e, t, a) {
        ((a = a != null ? a.concat([e]) : null),
          Os(4194308, 4, Uu.bind(null, t, e), a));
      },
      useLayoutEffect: function (e, t) {
        return Os(4194308, 4, e, t);
      },
      useInsertionEffect: function (e, t) {
        Os(4, 2, e, t);
      },
      useMemo: function (e, t) {
        var a = ft();
        t = t === void 0 ? null : t;
        var n = e();
        if (Va) {
          da(!0);
          try {
            e();
          } finally {
            da(!1);
          }
        }
        return ((a.memoizedState = [n, t]), n);
      },
      useReducer: function (e, t, a) {
        var n = ft();
        if (a !== void 0) {
          var s = a(t);
          if (Va) {
            da(!0);
            try {
              a(t);
            } finally {
              da(!1);
            }
          }
        } else s = t;
        return (
          (n.memoizedState = n.baseState = s),
          (e = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: e,
            lastRenderedState: s,
          }),
          (n.queue = e),
          (e = e.dispatch = Ih.bind(null, xe, e)),
          [n.memoizedState, e]
        );
      },
      useRef: function (e) {
        var t = ft();
        return ((e = { current: e }), (t.memoizedState = e));
      },
      useState: function (e) {
        e = wc(e);
        var t = e.queue,
          a = Ku.bind(null, xe, t);
        return ((t.dispatch = a), [e.memoizedState, a]);
      },
      useDebugValue: Rc,
      useDeferredValue: function (e, t) {
        var a = ft();
        return Cc(a, e, t);
      },
      useTransition: function () {
        var e = wc(!1);
        return (
          (e = Qu.bind(null, xe, e.queue, !0, !1)),
          (ft().memoizedState = e),
          [!1, e]
        );
      },
      useSyncExternalStore: function (e, t, a) {
        var n = xe,
          s = ft();
        if (Re) {
          if (a === void 0) throw Error(u(407));
          a = a();
        } else {
          if (((a = t()), De === null)) throw Error(u(349));
          (Ee & 124) !== 0 || bu(n, t, a);
        }
        s.memoizedState = a;
        var i = { value: a, getSnapshot: t };
        return (
          (s.queue = i),
          ku(Nu.bind(null, n, i, e), [e]),
          (n.flags |= 2048),
          wl(9, Cs(), xu.bind(null, n, i, a, t), null),
          a
        );
      },
      useId: function () {
        var e = ft(),
          t = De.identifierPrefix;
        if (Re) {
          var a = Kt,
            n = Vt;
          ((a = (n & ~(1 << (32 - gt(n) - 1))).toString(32) + a),
            (t = "«" + t + "R" + a),
            (a = ws++),
            0 < a && (t += "H" + a.toString(32)),
            (t += "»"));
        } else ((a = Ph++), (t = "«" + t + "r" + a.toString(32) + "»"));
        return (e.memoizedState = t);
      },
      useHostTransitionStatus: _c,
      useFormState: _u,
      useActionState: _u,
      useOptimistic: function (e) {
        var t = ft();
        t.memoizedState = t.baseState = e;
        var a = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: null,
          lastRenderedState: null,
        };
        return (
          (t.queue = a),
          (t = Ac.bind(null, xe, !0, a)),
          (a.dispatch = t),
          [e, t]
        );
      },
      useMemoCache: jc,
      useCacheRefresh: function () {
        return (ft().memoizedState = $h.bind(null, xe));
      },
    },
    Ju = {
      readContext: at,
      use: Ts,
      useCallback: qu,
      useContext: at,
      useEffect: Bu,
      useImperativeHandle: Hu,
      useInsertionEffect: zu,
      useLayoutEffect: Fu,
      useMemo: Wu,
      useReducer: Rs,
      useRef: Du,
      useState: function () {
        return Rs(It);
      },
      useDebugValue: Rc,
      useDeferredValue: function (e, t) {
        var a = Qe();
        return Yu(a, _e.memoizedState, e, t);
      },
      useTransition: function () {
        var e = Rs(It)[0],
          t = Qe().memoizedState;
        return [typeof e == "boolean" ? e : pn(e), t];
      },
      useSyncExternalStore: yu,
      useId: Xu,
      useHostTransitionStatus: _c,
      useFormState: Au,
      useActionState: Au,
      useOptimistic: function (e, t) {
        var a = Qe();
        return Eu(a, _e, e, t);
      },
      useMemoCache: jc,
      useCacheRefresh: Vu,
    },
    Jh = {
      readContext: at,
      use: Ts,
      useCallback: qu,
      useContext: at,
      useEffect: Bu,
      useImperativeHandle: Hu,
      useInsertionEffect: zu,
      useLayoutEffect: Fu,
      useMemo: Wu,
      useReducer: Ec,
      useRef: Du,
      useState: function () {
        return Ec(It);
      },
      useDebugValue: Rc,
      useDeferredValue: function (e, t) {
        var a = Qe();
        return _e === null ? Cc(a, e, t) : Yu(a, _e.memoizedState, e, t);
      },
      useTransition: function () {
        var e = Ec(It)[0],
          t = Qe().memoizedState;
        return [typeof e == "boolean" ? e : pn(e), t];
      },
      useSyncExternalStore: yu,
      useId: Xu,
      useHostTransitionStatus: _c,
      useFormState: Mu,
      useActionState: Mu,
      useOptimistic: function (e, t) {
        var a = Qe();
        return _e !== null
          ? Eu(a, _e, e, t)
          : ((a.baseState = e), [e, a.queue.dispatch]);
      },
      useMemoCache: jc,
      useCacheRefresh: Vu,
    },
    Tl = null,
    yn = 0;
  function Ls(e) {
    var t = yn;
    return ((yn += 1), Tl === null && (Tl = []), uu(Tl, e, t));
  }
  function bn(e, t) {
    ((t = t.props.ref), (e.ref = t !== void 0 ? t : null));
  }
  function Ms(e, t) {
    throw t.$$typeof === K
      ? Error(u(525))
      : ((e = Object.prototype.toString.call(t)),
        Error(
          u(
            31,
            e === "[object Object]"
              ? "object with keys {" + Object.keys(t).join(", ") + "}"
              : e,
          ),
        ));
  }
  function ed(e) {
    var t = e._init;
    return t(e._payload);
  }
  function td(e) {
    function t(B, O) {
      if (e) {
        var q = B.deletions;
        q === null ? ((B.deletions = [O]), (B.flags |= 16)) : q.push(O);
      }
    }
    function a(B, O) {
      if (!e) return null;
      for (; O !== null;) (t(B, O), (O = O.sibling));
      return null;
    }
    function n(B) {
      for (var O = new Map(); B !== null;)
        (B.key !== null ? O.set(B.key, B) : O.set(B.index, B), (B = B.sibling));
      return O;
    }
    function s(B, O) {
      return ((B = Xt(B, O)), (B.index = 0), (B.sibling = null), B);
    }
    function i(B, O, q) {
      return (
        (B.index = q),
        e
          ? ((q = B.alternate),
            q !== null
              ? ((q = q.index), q < O ? ((B.flags |= 67108866), O) : q)
              : ((B.flags |= 67108866), O))
          : ((B.flags |= 1048576), O)
      );
    }
    function m(B) {
      return (e && B.alternate === null && (B.flags |= 67108866), B);
    }
    function v(B, O, q, ee) {
      return O === null || O.tag !== 6
        ? ((O = Ii(q, B.mode, ee)), (O.return = B), O)
        : ((O = s(O, q)), (O.return = B), O);
    }
    function E(B, O, q, ee) {
      var re = q.type;
      return re === k
        ? I(B, O, q.props.children, ee, q.key)
        : O !== null &&
            (O.elementType === re ||
              (typeof re == "object" &&
                re !== null &&
                re.$$typeof === ne &&
                ed(re) === O.type))
          ? ((O = s(O, q.props)), bn(O, q), (O.return = B), O)
          : ((O = ps(q.type, q.key, q.props, null, B.mode, ee)),
            bn(O, q),
            (O.return = B),
            O);
    }
    function W(B, O, q, ee) {
      return O === null ||
        O.tag !== 4 ||
        O.stateNode.containerInfo !== q.containerInfo ||
        O.stateNode.implementation !== q.implementation
        ? ((O = Ji(q, B.mode, ee)), (O.return = B), O)
        : ((O = s(O, q.children || [])), (O.return = B), O);
    }
    function I(B, O, q, ee, re) {
      return O === null || O.tag !== 7
        ? ((O = Ha(q, B.mode, ee, re)), (O.return = B), O)
        : ((O = s(O, q)), (O.return = B), O);
    }
    function te(B, O, q) {
      if (
        (typeof O == "string" && O !== "") ||
        typeof O == "number" ||
        typeof O == "bigint"
      )
        return ((O = Ii("" + O, B.mode, q)), (O.return = B), O);
      if (typeof O == "object" && O !== null) {
        switch (O.$$typeof) {
          case F:
            return (
              (q = ps(O.type, O.key, O.props, null, B.mode, q)),
              bn(q, O),
              (q.return = B),
              q
            );
          case z:
            return ((O = Ji(O, B.mode, q)), (O.return = B), O);
          case ne:
            var ee = O._init;
            return ((O = ee(O._payload)), te(B, O, q));
        }
        if (J(O) || de(O))
          return ((O = Ha(O, B.mode, q, null)), (O.return = B), O);
        if (typeof O.then == "function") return te(B, Ls(O), q);
        if (O.$$typeof === _) return te(B, bs(B, O), q);
        Ms(B, O);
      }
      return null;
    }
    function Y(B, O, q, ee) {
      var re = O !== null ? O.key : null;
      if (
        (typeof q == "string" && q !== "") ||
        typeof q == "number" ||
        typeof q == "bigint"
      )
        return re !== null ? null : v(B, O, "" + q, ee);
      if (typeof q == "object" && q !== null) {
        switch (q.$$typeof) {
          case F:
            return q.key === re ? E(B, O, q, ee) : null;
          case z:
            return q.key === re ? W(B, O, q, ee) : null;
          case ne:
            return ((re = q._init), (q = re(q._payload)), Y(B, O, q, ee));
        }
        if (J(q) || de(q)) return re !== null ? null : I(B, O, q, ee, null);
        if (typeof q.then == "function") return Y(B, O, Ls(q), ee);
        if (q.$$typeof === _) return Y(B, O, bs(B, q), ee);
        Ms(B, q);
      }
      return null;
    }
    function Q(B, O, q, ee, re) {
      if (
        (typeof ee == "string" && ee !== "") ||
        typeof ee == "number" ||
        typeof ee == "bigint"
      )
        return ((B = B.get(q) || null), v(O, B, "" + ee, re));
      if (typeof ee == "object" && ee !== null) {
        switch (ee.$$typeof) {
          case F:
            return (
              (B = B.get(ee.key === null ? q : ee.key) || null),
              E(O, B, ee, re)
            );
          case z:
            return (
              (B = B.get(ee.key === null ? q : ee.key) || null),
              W(O, B, ee, re)
            );
          case ne:
            var Ne = ee._init;
            return ((ee = Ne(ee._payload)), Q(B, O, q, ee, re));
        }
        if (J(ee) || de(ee))
          return ((B = B.get(q) || null), I(O, B, ee, re, null));
        if (typeof ee.then == "function") return Q(B, O, q, Ls(ee), re);
        if (ee.$$typeof === _) return Q(B, O, q, bs(O, ee), re);
        Ms(O, ee);
      }
      return null;
    }
    function ve(B, O, q, ee) {
      for (
        var re = null, Ne = null, fe = O, ge = (O = 0), $e = null;
        fe !== null && ge < q.length;
        ge++
      ) {
        fe.index > ge ? (($e = fe), (fe = null)) : ($e = fe.sibling);
        var Te = Y(B, fe, q[ge], ee);
        if (Te === null) {
          fe === null && (fe = $e);
          break;
        }
        (e && fe && Te.alternate === null && t(B, fe),
          (O = i(Te, O, ge)),
          Ne === null ? (re = Te) : (Ne.sibling = Te),
          (Ne = Te),
          (fe = $e));
      }
      if (ge === q.length) return (a(B, fe), Re && Wa(B, ge), re);
      if (fe === null) {
        for (; ge < q.length; ge++)
          ((fe = te(B, q[ge], ee)),
            fe !== null &&
              ((O = i(fe, O, ge)),
              Ne === null ? (re = fe) : (Ne.sibling = fe),
              (Ne = fe)));
        return (Re && Wa(B, ge), re);
      }
      for (fe = n(fe); ge < q.length; ge++)
        (($e = Q(fe, B, ge, q[ge], ee)),
          $e !== null &&
            (e &&
              $e.alternate !== null &&
              fe.delete($e.key === null ? ge : $e.key),
            (O = i($e, O, ge)),
            Ne === null ? (re = $e) : (Ne.sibling = $e),
            (Ne = $e)));
      return (
        e &&
          fe.forEach(function (Da) {
            return t(B, Da);
          }),
        Re && Wa(B, ge),
        re
      );
    }
    function pe(B, O, q, ee) {
      if (q == null) throw Error(u(151));
      for (
        var re = null,
          Ne = null,
          fe = O,
          ge = (O = 0),
          $e = null,
          Te = q.next();
        fe !== null && !Te.done;
        ge++, Te = q.next()
      ) {
        fe.index > ge ? (($e = fe), (fe = null)) : ($e = fe.sibling);
        var Da = Y(B, fe, Te.value, ee);
        if (Da === null) {
          fe === null && (fe = $e);
          break;
        }
        (e && fe && Da.alternate === null && t(B, fe),
          (O = i(Da, O, ge)),
          Ne === null ? (re = Da) : (Ne.sibling = Da),
          (Ne = Da),
          (fe = $e));
      }
      if (Te.done) return (a(B, fe), Re && Wa(B, ge), re);
      if (fe === null) {
        for (; !Te.done; ge++, Te = q.next())
          ((Te = te(B, Te.value, ee)),
            Te !== null &&
              ((O = i(Te, O, ge)),
              Ne === null ? (re = Te) : (Ne.sibling = Te),
              (Ne = Te)));
        return (Re && Wa(B, ge), re);
      }
      for (fe = n(fe); !Te.done; ge++, Te = q.next())
        ((Te = Q(fe, B, ge, Te.value, ee)),
          Te !== null &&
            (e &&
              Te.alternate !== null &&
              fe.delete(Te.key === null ? ge : Te.key),
            (O = i(Te, O, ge)),
            Ne === null ? (re = Te) : (Ne.sibling = Te),
            (Ne = Te)));
      return (
        e &&
          fe.forEach(function (eg) {
            return t(B, eg);
          }),
        Re && Wa(B, ge),
        re
      );
    }
    function Le(B, O, q, ee) {
      if (
        (typeof q == "object" &&
          q !== null &&
          q.type === k &&
          q.key === null &&
          (q = q.props.children),
        typeof q == "object" && q !== null)
      ) {
        switch (q.$$typeof) {
          case F:
            e: {
              for (var re = q.key; O !== null;) {
                if (O.key === re) {
                  if (((re = q.type), re === k)) {
                    if (O.tag === 7) {
                      (a(B, O.sibling),
                        (ee = s(O, q.props.children)),
                        (ee.return = B),
                        (B = ee));
                      break e;
                    }
                  } else if (
                    O.elementType === re ||
                    (typeof re == "object" &&
                      re !== null &&
                      re.$$typeof === ne &&
                      ed(re) === O.type)
                  ) {
                    (a(B, O.sibling),
                      (ee = s(O, q.props)),
                      bn(ee, q),
                      (ee.return = B),
                      (B = ee));
                    break e;
                  }
                  a(B, O);
                  break;
                } else t(B, O);
                O = O.sibling;
              }
              q.type === k
                ? ((ee = Ha(q.props.children, B.mode, ee, q.key)),
                  (ee.return = B),
                  (B = ee))
                : ((ee = ps(q.type, q.key, q.props, null, B.mode, ee)),
                  bn(ee, q),
                  (ee.return = B),
                  (B = ee));
            }
            return m(B);
          case z:
            e: {
              for (re = q.key; O !== null;) {
                if (O.key === re)
                  if (
                    O.tag === 4 &&
                    O.stateNode.containerInfo === q.containerInfo &&
                    O.stateNode.implementation === q.implementation
                  ) {
                    (a(B, O.sibling),
                      (ee = s(O, q.children || [])),
                      (ee.return = B),
                      (B = ee));
                    break e;
                  } else {
                    a(B, O);
                    break;
                  }
                else t(B, O);
                O = O.sibling;
              }
              ((ee = Ji(q, B.mode, ee)), (ee.return = B), (B = ee));
            }
            return m(B);
          case ne:
            return ((re = q._init), (q = re(q._payload)), Le(B, O, q, ee));
        }
        if (J(q)) return ve(B, O, q, ee);
        if (de(q)) {
          if (((re = de(q)), typeof re != "function")) throw Error(u(150));
          return ((q = re.call(q)), pe(B, O, q, ee));
        }
        if (typeof q.then == "function") return Le(B, O, Ls(q), ee);
        if (q.$$typeof === _) return Le(B, O, bs(B, q), ee);
        Ms(B, q);
      }
      return (typeof q == "string" && q !== "") ||
        typeof q == "number" ||
        typeof q == "bigint"
        ? ((q = "" + q),
          O !== null && O.tag === 6
            ? (a(B, O.sibling), (ee = s(O, q)), (ee.return = B), (B = ee))
            : (a(B, O), (ee = Ii(q, B.mode, ee)), (ee.return = B), (B = ee)),
          m(B))
        : a(B, O);
    }
    return function (B, O, q, ee) {
      try {
        yn = 0;
        var re = Le(B, O, q, ee);
        return ((Tl = null), re);
      } catch (fe) {
        if (fe === on || fe === Ns) throw fe;
        var Ne = yt(29, fe, null, B.mode);
        return ((Ne.lanes = ee), (Ne.return = B), Ne);
      } finally {
      }
    };
  }
  var Rl = td(!0),
    ad = td(!1),
    _t = f(null),
    Ut = null;
  function ba(e) {
    var t = e.alternate;
    (x(Pe, Pe.current & 1),
      x(_t, e),
      Ut === null &&
        (t === null || jl.current !== null || t.memoizedState !== null) &&
        (Ut = e));
  }
  function ld(e) {
    if (e.tag === 22) {
      if ((x(Pe, Pe.current), x(_t, e), Ut === null)) {
        var t = e.alternate;
        t !== null && t.memoizedState !== null && (Ut = e);
      }
    } else xa();
  }
  function xa() {
    (x(Pe, Pe.current), x(_t, _t.current));
  }
  function Jt(e) {
    (g(_t), Ut === e && (Ut = null), g(Pe));
  }
  var Pe = f(0);
  function Ds(e) {
    for (var t = e; t !== null;) {
      if (t.tag === 13) {
        var a = t.memoizedState;
        if (
          a !== null &&
          ((a = a.dehydrated), a === null || a.data === "$?" || Nr(a))
        )
          return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        ((t.child.return = t), (t = t.child));
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null;) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      ((t.sibling.return = t.return), (t = t.sibling));
    }
    return null;
  }
  function Lc(e, t, a, n) {
    ((t = e.memoizedState),
      (a = a(n, t)),
      (a = a == null ? t : T({}, t, a)),
      (e.memoizedState = a),
      e.lanes === 0 && (e.updateQueue.baseState = a));
  }
  var Mc = {
    enqueueSetState: function (e, t, a) {
      e = e._reactInternals;
      var n = jt(),
        s = ga(n);
      ((s.payload = t),
        a != null && (s.callback = a),
        (t = va(e, s, n)),
        t !== null && (St(t, e, n), dn(t, e, n)));
    },
    enqueueReplaceState: function (e, t, a) {
      e = e._reactInternals;
      var n = jt(),
        s = ga(n);
      ((s.tag = 1),
        (s.payload = t),
        a != null && (s.callback = a),
        (t = va(e, s, n)),
        t !== null && (St(t, e, n), dn(t, e, n)));
    },
    enqueueForceUpdate: function (e, t) {
      e = e._reactInternals;
      var a = jt(),
        n = ga(a);
      ((n.tag = 2),
        t != null && (n.callback = t),
        (t = va(e, n, a)),
        t !== null && (St(t, e, a), dn(t, e, a)));
    },
  };
  function nd(e, t, a, n, s, i, m) {
    return (
      (e = e.stateNode),
      typeof e.shouldComponentUpdate == "function"
        ? e.shouldComponentUpdate(n, i, m)
        : t.prototype && t.prototype.isPureReactComponent
          ? !en(a, n) || !en(s, i)
          : !0
    );
  }
  function sd(e, t, a, n) {
    ((e = t.state),
      typeof t.componentWillReceiveProps == "function" &&
        t.componentWillReceiveProps(a, n),
      typeof t.UNSAFE_componentWillReceiveProps == "function" &&
        t.UNSAFE_componentWillReceiveProps(a, n),
      t.state !== e && Mc.enqueueReplaceState(t, t.state, null));
  }
  function Ka(e, t) {
    var a = t;
    if ("ref" in t) {
      a = {};
      for (var n in t) n !== "ref" && (a[n] = t[n]);
    }
    if ((e = e.defaultProps)) {
      a === t && (a = T({}, a));
      for (var s in e) a[s] === void 0 && (a[s] = e[s]);
    }
    return a;
  }
  var ks =
    typeof reportError == "function"
      ? reportError
      : function (e) {
          if (
            typeof window == "object" &&
            typeof window.ErrorEvent == "function"
          ) {
            var t = new window.ErrorEvent("error", {
              bubbles: !0,
              cancelable: !0,
              message:
                typeof e == "object" &&
                e !== null &&
                typeof e.message == "string"
                  ? String(e.message)
                  : String(e),
              error: e,
            });
            if (!window.dispatchEvent(t)) return;
          } else if (
            typeof process == "object" &&
            typeof process.emit == "function"
          ) {
            process.emit("uncaughtException", e);
            return;
          }
          console.error(e);
        };
  function id(e) {
    ks(e);
  }
  function cd(e) {
    console.error(e);
  }
  function rd(e) {
    ks(e);
  }
  function Bs(e, t) {
    try {
      var a = e.onUncaughtError;
      a(t.value, { componentStack: t.stack });
    } catch (n) {
      setTimeout(function () {
        throw n;
      });
    }
  }
  function od(e, t, a) {
    try {
      var n = e.onCaughtError;
      n(a.value, {
        componentStack: a.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null,
      });
    } catch (s) {
      setTimeout(function () {
        throw s;
      });
    }
  }
  function Dc(e, t, a) {
    return (
      (a = ga(a)),
      (a.tag = 3),
      (a.payload = { element: null }),
      (a.callback = function () {
        Bs(e, t);
      }),
      a
    );
  }
  function ud(e) {
    return ((e = ga(e)), (e.tag = 3), e);
  }
  function dd(e, t, a, n) {
    var s = a.type.getDerivedStateFromError;
    if (typeof s == "function") {
      var i = n.value;
      ((e.payload = function () {
        return s(i);
      }),
        (e.callback = function () {
          od(t, a, n);
        }));
    }
    var m = a.stateNode;
    m !== null &&
      typeof m.componentDidCatch == "function" &&
      (e.callback = function () {
        (od(t, a, n),
          typeof s != "function" &&
            (Ta === null ? (Ta = new Set([this])) : Ta.add(this)));
        var v = n.stack;
        this.componentDidCatch(n.value, {
          componentStack: v !== null ? v : "",
        });
      });
  }
  function ep(e, t, a, n, s) {
    if (
      ((a.flags |= 32768),
      n !== null && typeof n == "object" && typeof n.then == "function")
    ) {
      if (
        ((t = a.alternate),
        t !== null && sn(t, a, s, !0),
        (a = _t.current),
        a !== null)
      ) {
        switch (a.tag) {
          case 13:
            return (
              Ut === null ? nr() : a.alternate === null && He === 0 && (He = 3),
              (a.flags &= -257),
              (a.flags |= 65536),
              (a.lanes = s),
              n === oc
                ? (a.flags |= 16384)
                : ((t = a.updateQueue),
                  t === null ? (a.updateQueue = new Set([n])) : t.add(n),
                  ir(e, n, s)),
              !1
            );
          case 22:
            return (
              (a.flags |= 65536),
              n === oc
                ? (a.flags |= 16384)
                : ((t = a.updateQueue),
                  t === null
                    ? ((t = {
                        transitions: null,
                        markerInstances: null,
                        retryQueue: new Set([n]),
                      }),
                      (a.updateQueue = t))
                    : ((a = t.retryQueue),
                      a === null ? (t.retryQueue = new Set([n])) : a.add(n)),
                  ir(e, n, s)),
              !1
            );
        }
        throw Error(u(435, a.tag));
      }
      return (ir(e, n, s), nr(), !1);
    }
    if (Re)
      return (
        (t = _t.current),
        t !== null
          ? ((t.flags & 65536) === 0 && (t.flags |= 256),
            (t.flags |= 65536),
            (t.lanes = s),
            n !== ac && ((e = Error(u(422), { cause: n })), nn(Tt(e, a))))
          : (n !== ac && ((t = Error(u(423), { cause: n })), nn(Tt(t, a))),
            (e = e.current.alternate),
            (e.flags |= 65536),
            (s &= -s),
            (e.lanes |= s),
            (n = Tt(n, a)),
            (s = Dc(e.stateNode, n, s)),
            fc(e, s),
            He !== 4 && (He = 2)),
        !1
      );
    var i = Error(u(520), { cause: n });
    if (
      ((i = Tt(i, a)),
      Tn === null ? (Tn = [i]) : Tn.push(i),
      He !== 4 && (He = 2),
      t === null)
    )
      return !0;
    ((n = Tt(n, a)), (a = t));
    do {
      switch (a.tag) {
        case 3:
          return (
            (a.flags |= 65536),
            (e = s & -s),
            (a.lanes |= e),
            (e = Dc(a.stateNode, n, e)),
            fc(a, e),
            !1
          );
        case 1:
          if (
            ((t = a.type),
            (i = a.stateNode),
            (a.flags & 128) === 0 &&
              (typeof t.getDerivedStateFromError == "function" ||
                (i !== null &&
                  typeof i.componentDidCatch == "function" &&
                  (Ta === null || !Ta.has(i)))))
          )
            return (
              (a.flags |= 65536),
              (s &= -s),
              (a.lanes |= s),
              (s = ud(s)),
              dd(s, e, a, n),
              fc(a, s),
              !1
            );
      }
      a = a.return;
    } while (a !== null);
    return !1;
  }
  var fd = Error(u(461)),
    Ke = !1;
  function Ie(e, t, a, n) {
    t.child = e === null ? ad(t, null, a, n) : Rl(t, e.child, a, n);
  }
  function md(e, t, a, n, s) {
    a = a.render;
    var i = t.ref;
    if ("ref" in n) {
      var m = {};
      for (var v in n) v !== "ref" && (m[v] = n[v]);
    } else m = n;
    return (
      Pa(t),
      (n = vc(e, t, a, m, i, s)),
      (v = yc()),
      e !== null && !Ke
        ? (bc(e, t, s), ea(e, t, s))
        : (Re && v && ec(t), (t.flags |= 1), Ie(e, t, n, s), t.child)
    );
  }
  function hd(e, t, a, n, s) {
    if (e === null) {
      var i = a.type;
      return typeof i == "function" &&
        !$i(i) &&
        i.defaultProps === void 0 &&
        a.compare === null
        ? ((t.tag = 15), (t.type = i), pd(e, t, i, n, s))
        : ((e = ps(a.type, null, n, t, t.mode, s)),
          (e.ref = t.ref),
          (e.return = t),
          (t.child = e));
    }
    if (((i = e.child), !Wc(e, s))) {
      var m = i.memoizedProps;
      if (
        ((a = a.compare), (a = a !== null ? a : en), a(m, n) && e.ref === t.ref)
      )
        return ea(e, t, s);
    }
    return (
      (t.flags |= 1),
      (e = Xt(i, n)),
      (e.ref = t.ref),
      (e.return = t),
      (t.child = e)
    );
  }
  function pd(e, t, a, n, s) {
    if (e !== null) {
      var i = e.memoizedProps;
      if (en(i, n) && e.ref === t.ref)
        if (((Ke = !1), (t.pendingProps = n = i), Wc(e, s)))
          (e.flags & 131072) !== 0 && (Ke = !0);
        else return ((t.lanes = e.lanes), ea(e, t, s));
    }
    return kc(e, t, a, n, s);
  }
  function gd(e, t, a) {
    var n = t.pendingProps,
      s = n.children,
      i = e !== null ? e.memoizedState : null;
    if (n.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (((n = i !== null ? i.baseLanes | a : a), e !== null)) {
          for (s = t.child = e.child, i = 0; s !== null;)
            ((i = i | s.lanes | s.childLanes), (s = s.sibling));
          t.childLanes = i & ~n;
        } else ((t.childLanes = 0), (t.child = null));
        return vd(e, t, n, a);
      }
      if ((a & 536870912) !== 0)
        ((t.memoizedState = { baseLanes: 0, cachePool: null }),
          e !== null && xs(t, i !== null ? i.cachePool : null),
          i !== null ? pu(t, i) : hc(),
          ld(t));
      else
        return (
          (t.lanes = t.childLanes = 536870912),
          vd(e, t, i !== null ? i.baseLanes | a : a, a)
        );
    } else
      i !== null
        ? (xs(t, i.cachePool), pu(t, i), xa(), (t.memoizedState = null))
        : (e !== null && xs(t, null), hc(), xa());
    return (Ie(e, t, s, a), t.child);
  }
  function vd(e, t, a, n) {
    var s = rc();
    return (
      (s = s === null ? null : { parent: Ge._currentValue, pool: s }),
      (t.memoizedState = { baseLanes: a, cachePool: s }),
      e !== null && xs(t, null),
      hc(),
      ld(t),
      e !== null && sn(e, t, n, !0),
      null
    );
  }
  function zs(e, t) {
    var a = t.ref;
    if (a === null) e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof a != "function" && typeof a != "object") throw Error(u(284));
      (e === null || e.ref !== a) && (t.flags |= 4194816);
    }
  }
  function kc(e, t, a, n, s) {
    return (
      Pa(t),
      (a = vc(e, t, a, n, void 0, s)),
      (n = yc()),
      e !== null && !Ke
        ? (bc(e, t, s), ea(e, t, s))
        : (Re && n && ec(t), (t.flags |= 1), Ie(e, t, a, s), t.child)
    );
  }
  function yd(e, t, a, n, s, i) {
    return (
      Pa(t),
      (t.updateQueue = null),
      (a = vu(t, n, a, s)),
      gu(e),
      (n = yc()),
      e !== null && !Ke
        ? (bc(e, t, i), ea(e, t, i))
        : (Re && n && ec(t), (t.flags |= 1), Ie(e, t, a, i), t.child)
    );
  }
  function bd(e, t, a, n, s) {
    if ((Pa(t), t.stateNode === null)) {
      var i = vl,
        m = a.contextType;
      (typeof m == "object" && m !== null && (i = at(m)),
        (i = new a(n, i)),
        (t.memoizedState =
          i.state !== null && i.state !== void 0 ? i.state : null),
        (i.updater = Mc),
        (t.stateNode = i),
        (i._reactInternals = t),
        (i = t.stateNode),
        (i.props = n),
        (i.state = t.memoizedState),
        (i.refs = {}),
        uc(t),
        (m = a.contextType),
        (i.context = typeof m == "object" && m !== null ? at(m) : vl),
        (i.state = t.memoizedState),
        (m = a.getDerivedStateFromProps),
        typeof m == "function" && (Lc(t, a, m, n), (i.state = t.memoizedState)),
        typeof a.getDerivedStateFromProps == "function" ||
          typeof i.getSnapshotBeforeUpdate == "function" ||
          (typeof i.UNSAFE_componentWillMount != "function" &&
            typeof i.componentWillMount != "function") ||
          ((m = i.state),
          typeof i.componentWillMount == "function" && i.componentWillMount(),
          typeof i.UNSAFE_componentWillMount == "function" &&
            i.UNSAFE_componentWillMount(),
          m !== i.state && Mc.enqueueReplaceState(i, i.state, null),
          mn(t, n, i, s),
          fn(),
          (i.state = t.memoizedState)),
        typeof i.componentDidMount == "function" && (t.flags |= 4194308),
        (n = !0));
    } else if (e === null) {
      i = t.stateNode;
      var v = t.memoizedProps,
        E = Ka(a, v);
      i.props = E;
      var W = i.context,
        I = a.contextType;
      ((m = vl), typeof I == "object" && I !== null && (m = at(I)));
      var te = a.getDerivedStateFromProps;
      ((I =
        typeof te == "function" ||
        typeof i.getSnapshotBeforeUpdate == "function"),
        (v = t.pendingProps !== v),
        I ||
          (typeof i.UNSAFE_componentWillReceiveProps != "function" &&
            typeof i.componentWillReceiveProps != "function") ||
          ((v || W !== m) && sd(t, i, n, m)),
        (pa = !1));
      var Y = t.memoizedState;
      ((i.state = Y),
        mn(t, n, i, s),
        fn(),
        (W = t.memoizedState),
        v || Y !== W || pa
          ? (typeof te == "function" &&
              (Lc(t, a, te, n), (W = t.memoizedState)),
            (E = pa || nd(t, a, E, n, Y, W, m))
              ? (I ||
                  (typeof i.UNSAFE_componentWillMount != "function" &&
                    typeof i.componentWillMount != "function") ||
                  (typeof i.componentWillMount == "function" &&
                    i.componentWillMount(),
                  typeof i.UNSAFE_componentWillMount == "function" &&
                    i.UNSAFE_componentWillMount()),
                typeof i.componentDidMount == "function" &&
                  (t.flags |= 4194308))
              : (typeof i.componentDidMount == "function" &&
                  (t.flags |= 4194308),
                (t.memoizedProps = n),
                (t.memoizedState = W)),
            (i.props = n),
            (i.state = W),
            (i.context = m),
            (n = E))
          : (typeof i.componentDidMount == "function" && (t.flags |= 4194308),
            (n = !1)));
    } else {
      ((i = t.stateNode),
        dc(e, t),
        (m = t.memoizedProps),
        (I = Ka(a, m)),
        (i.props = I),
        (te = t.pendingProps),
        (Y = i.context),
        (W = a.contextType),
        (E = vl),
        typeof W == "object" && W !== null && (E = at(W)),
        (v = a.getDerivedStateFromProps),
        (W =
          typeof v == "function" ||
          typeof i.getSnapshotBeforeUpdate == "function") ||
          (typeof i.UNSAFE_componentWillReceiveProps != "function" &&
            typeof i.componentWillReceiveProps != "function") ||
          ((m !== te || Y !== E) && sd(t, i, n, E)),
        (pa = !1),
        (Y = t.memoizedState),
        (i.state = Y),
        mn(t, n, i, s),
        fn());
      var Q = t.memoizedState;
      m !== te ||
      Y !== Q ||
      pa ||
      (e !== null && e.dependencies !== null && ys(e.dependencies))
        ? (typeof v == "function" && (Lc(t, a, v, n), (Q = t.memoizedState)),
          (I =
            pa ||
            nd(t, a, I, n, Y, Q, E) ||
            (e !== null && e.dependencies !== null && ys(e.dependencies)))
            ? (W ||
                (typeof i.UNSAFE_componentWillUpdate != "function" &&
                  typeof i.componentWillUpdate != "function") ||
                (typeof i.componentWillUpdate == "function" &&
                  i.componentWillUpdate(n, Q, E),
                typeof i.UNSAFE_componentWillUpdate == "function" &&
                  i.UNSAFE_componentWillUpdate(n, Q, E)),
              typeof i.componentDidUpdate == "function" && (t.flags |= 4),
              typeof i.getSnapshotBeforeUpdate == "function" &&
                (t.flags |= 1024))
            : (typeof i.componentDidUpdate != "function" ||
                (m === e.memoizedProps && Y === e.memoizedState) ||
                (t.flags |= 4),
              typeof i.getSnapshotBeforeUpdate != "function" ||
                (m === e.memoizedProps && Y === e.memoizedState) ||
                (t.flags |= 1024),
              (t.memoizedProps = n),
              (t.memoizedState = Q)),
          (i.props = n),
          (i.state = Q),
          (i.context = E),
          (n = I))
        : (typeof i.componentDidUpdate != "function" ||
            (m === e.memoizedProps && Y === e.memoizedState) ||
            (t.flags |= 4),
          typeof i.getSnapshotBeforeUpdate != "function" ||
            (m === e.memoizedProps && Y === e.memoizedState) ||
            (t.flags |= 1024),
          (n = !1));
    }
    return (
      (i = n),
      zs(e, t),
      (n = (t.flags & 128) !== 0),
      i || n
        ? ((i = t.stateNode),
          (a =
            n && typeof a.getDerivedStateFromError != "function"
              ? null
              : i.render()),
          (t.flags |= 1),
          e !== null && n
            ? ((t.child = Rl(t, e.child, null, s)),
              (t.child = Rl(t, null, a, s)))
            : Ie(e, t, a, s),
          (t.memoizedState = i.state),
          (e = t.child))
        : (e = ea(e, t, s)),
      e
    );
  }
  function xd(e, t, a, n) {
    return (ln(), (t.flags |= 256), Ie(e, t, a, n), t.child);
  }
  var Bc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null,
  };
  function zc(e) {
    return { baseLanes: e, cachePool: cu() };
  }
  function Fc(e, t, a) {
    return ((e = e !== null ? e.childLanes & ~a : 0), t && (e |= At), e);
  }
  function Nd(e, t, a) {
    var n = t.pendingProps,
      s = !1,
      i = (t.flags & 128) !== 0,
      m;
    if (
      ((m = i) ||
        (m =
          e !== null && e.memoizedState === null ? !1 : (Pe.current & 2) !== 0),
      m && ((s = !0), (t.flags &= -129)),
      (m = (t.flags & 32) !== 0),
      (t.flags &= -33),
      e === null)
    ) {
      if (Re) {
        if ((s ? ba(t) : xa(), Re)) {
          var v = Ue,
            E;
          if ((E = v)) {
            e: {
              for (E = v, v = Ft; E.nodeType !== 8;) {
                if (!v) {
                  v = null;
                  break e;
                }
                if (((E = kt(E.nextSibling)), E === null)) {
                  v = null;
                  break e;
                }
              }
              v = E;
            }
            v !== null
              ? ((t.memoizedState = {
                  dehydrated: v,
                  treeContext: qa !== null ? { id: Vt, overflow: Kt } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (E = yt(18, null, null, 0)),
                (E.stateNode = v),
                (E.return = t),
                (t.child = E),
                (st = t),
                (Ue = null),
                (E = !0))
              : (E = !1);
          }
          E || Qa(t);
        }
        if (
          ((v = t.memoizedState),
          v !== null && ((v = v.dehydrated), v !== null))
        )
          return (Nr(v) ? (t.lanes = 32) : (t.lanes = 536870912), null);
        Jt(t);
      }
      return (
        (v = n.children),
        (n = n.fallback),
        s
          ? (xa(),
            (s = t.mode),
            (v = Fs({ mode: "hidden", children: v }, s)),
            (n = Ha(n, s, a, null)),
            (v.return = t),
            (n.return = t),
            (v.sibling = n),
            (t.child = v),
            (s = t.child),
            (s.memoizedState = zc(a)),
            (s.childLanes = Fc(e, m, a)),
            (t.memoizedState = Bc),
            n)
          : (ba(t), Uc(t, v))
      );
    }
    if (
      ((E = e.memoizedState), E !== null && ((v = E.dehydrated), v !== null))
    ) {
      if (i)
        t.flags & 256
          ? (ba(t), (t.flags &= -257), (t = Hc(e, t, a)))
          : t.memoizedState !== null
            ? (xa(), (t.child = e.child), (t.flags |= 128), (t = null))
            : (xa(),
              (s = n.fallback),
              (v = t.mode),
              (n = Fs({ mode: "visible", children: n.children }, v)),
              (s = Ha(s, v, a, null)),
              (s.flags |= 2),
              (n.return = t),
              (s.return = t),
              (n.sibling = s),
              (t.child = n),
              Rl(t, e.child, null, a),
              (n = t.child),
              (n.memoizedState = zc(a)),
              (n.childLanes = Fc(e, m, a)),
              (t.memoizedState = Bc),
              (t = s));
      else if ((ba(t), Nr(v))) {
        if (((m = v.nextSibling && v.nextSibling.dataset), m)) var W = m.dgst;
        ((m = W),
          (n = Error(u(419))),
          (n.stack = ""),
          (n.digest = m),
          nn({ value: n, source: null, stack: null }),
          (t = Hc(e, t, a)));
      } else if (
        (Ke || sn(e, t, a, !1), (m = (a & e.childLanes) !== 0), Ke || m)
      ) {
        if (
          ((m = De),
          m !== null &&
            ((n = a & -a),
            (n = (n & 42) !== 0 ? 1 : ji(n)),
            (n = (n & (m.suspendedLanes | a)) !== 0 ? 0 : n),
            n !== 0 && n !== E.retryLane))
        )
          throw ((E.retryLane = n), gl(e, n), St(m, e, n), fd);
        (v.data === "$?" || nr(), (t = Hc(e, t, a)));
      } else
        v.data === "$?"
          ? ((t.flags |= 192), (t.child = e.child), (t = null))
          : ((e = E.treeContext),
            (Ue = kt(v.nextSibling)),
            (st = t),
            (Re = !0),
            (Ya = null),
            (Ft = !1),
            e !== null &&
              ((Ct[Ot++] = Vt),
              (Ct[Ot++] = Kt),
              (Ct[Ot++] = qa),
              (Vt = e.id),
              (Kt = e.overflow),
              (qa = t)),
            (t = Uc(t, n.children)),
            (t.flags |= 4096));
      return t;
    }
    return s
      ? (xa(),
        (s = n.fallback),
        (v = t.mode),
        (E = e.child),
        (W = E.sibling),
        (n = Xt(E, { mode: "hidden", children: n.children })),
        (n.subtreeFlags = E.subtreeFlags & 65011712),
        W !== null ? (s = Xt(W, s)) : ((s = Ha(s, v, a, null)), (s.flags |= 2)),
        (s.return = t),
        (n.return = t),
        (n.sibling = s),
        (t.child = n),
        (n = s),
        (s = t.child),
        (v = e.child.memoizedState),
        v === null
          ? (v = zc(a))
          : ((E = v.cachePool),
            E !== null
              ? ((W = Ge._currentValue),
                (E = E.parent !== W ? { parent: W, pool: W } : E))
              : (E = cu()),
            (v = { baseLanes: v.baseLanes | a, cachePool: E })),
        (s.memoizedState = v),
        (s.childLanes = Fc(e, m, a)),
        (t.memoizedState = Bc),
        n)
      : (ba(t),
        (a = e.child),
        (e = a.sibling),
        (a = Xt(a, { mode: "visible", children: n.children })),
        (a.return = t),
        (a.sibling = null),
        e !== null &&
          ((m = t.deletions),
          m === null ? ((t.deletions = [e]), (t.flags |= 16)) : m.push(e)),
        (t.child = a),
        (t.memoizedState = null),
        a);
  }
  function Uc(e, t) {
    return (
      (t = Fs({ mode: "visible", children: t }, e.mode)),
      (t.return = e),
      (e.child = t)
    );
  }
  function Fs(e, t) {
    return (
      (e = yt(22, e, null, t)),
      (e.lanes = 0),
      (e.stateNode = {
        _visibility: 1,
        _pendingMarkers: null,
        _retryCache: null,
        _transitions: null,
      }),
      e
    );
  }
  function Hc(e, t, a) {
    return (
      Rl(t, e.child, null, a),
      (e = Uc(t, t.pendingProps.children)),
      (e.flags |= 2),
      (t.memoizedState = null),
      e
    );
  }
  function jd(e, t, a) {
    e.lanes |= t;
    var n = e.alternate;
    (n !== null && (n.lanes |= t), nc(e.return, t, a));
  }
  function qc(e, t, a, n, s) {
    var i = e.memoizedState;
    i === null
      ? (e.memoizedState = {
          isBackwards: t,
          rendering: null,
          renderingStartTime: 0,
          last: n,
          tail: a,
          tailMode: s,
        })
      : ((i.isBackwards = t),
        (i.rendering = null),
        (i.renderingStartTime = 0),
        (i.last = n),
        (i.tail = a),
        (i.tailMode = s));
  }
  function Sd(e, t, a) {
    var n = t.pendingProps,
      s = n.revealOrder,
      i = n.tail;
    if ((Ie(e, t, n.children, a), (n = Pe.current), (n & 2) !== 0))
      ((n = (n & 1) | 2), (t.flags |= 128));
    else {
      if (e !== null && (e.flags & 128) !== 0)
        e: for (e = t.child; e !== null;) {
          if (e.tag === 13) e.memoizedState !== null && jd(e, a, t);
          else if (e.tag === 19) jd(e, a, t);
          else if (e.child !== null) {
            ((e.child.return = e), (e = e.child));
            continue;
          }
          if (e === t) break e;
          for (; e.sibling === null;) {
            if (e.return === null || e.return === t) break e;
            e = e.return;
          }
          ((e.sibling.return = e.return), (e = e.sibling));
        }
      n &= 1;
    }
    switch ((x(Pe, n), s)) {
      case "forwards":
        for (a = t.child, s = null; a !== null;)
          ((e = a.alternate),
            e !== null && Ds(e) === null && (s = a),
            (a = a.sibling));
        ((a = s),
          a === null
            ? ((s = t.child), (t.child = null))
            : ((s = a.sibling), (a.sibling = null)),
          qc(t, !1, s, a, i));
        break;
      case "backwards":
        for (a = null, s = t.child, t.child = null; s !== null;) {
          if (((e = s.alternate), e !== null && Ds(e) === null)) {
            t.child = s;
            break;
          }
          ((e = s.sibling), (s.sibling = a), (a = s), (s = e));
        }
        qc(t, !0, a, null, i);
        break;
      case "together":
        qc(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function ea(e, t, a) {
    if (
      (e !== null && (t.dependencies = e.dependencies),
      (wa |= t.lanes),
      (a & t.childLanes) === 0)
    )
      if (e !== null) {
        if ((sn(e, t, a, !1), (a & t.childLanes) === 0)) return null;
      } else return null;
    if (e !== null && t.child !== e.child) throw Error(u(153));
    if (t.child !== null) {
      for (
        e = t.child, a = Xt(e, e.pendingProps), t.child = a, a.return = t;
        e.sibling !== null;
      )
        ((e = e.sibling),
          (a = a.sibling = Xt(e, e.pendingProps)),
          (a.return = t));
      a.sibling = null;
    }
    return t.child;
  }
  function Wc(e, t) {
    return (e.lanes & t) !== 0
      ? !0
      : ((e = e.dependencies), !!(e !== null && ys(e)));
  }
  function tp(e, t, a) {
    switch (t.tag) {
      case 3:
        (X(t, t.stateNode.containerInfo),
          ha(t, Ge, e.memoizedState.cache),
          ln());
        break;
      case 27:
      case 5:
        ue(t);
        break;
      case 4:
        X(t, t.stateNode.containerInfo);
        break;
      case 10:
        ha(t, t.type, t.memoizedProps.value);
        break;
      case 13:
        var n = t.memoizedState;
        if (n !== null)
          return n.dehydrated !== null
            ? (ba(t), (t.flags |= 128), null)
            : (a & t.child.childLanes) !== 0
              ? Nd(e, t, a)
              : (ba(t), (e = ea(e, t, a)), e !== null ? e.sibling : null);
        ba(t);
        break;
      case 19:
        var s = (e.flags & 128) !== 0;
        if (
          ((n = (a & t.childLanes) !== 0),
          n || (sn(e, t, a, !1), (n = (a & t.childLanes) !== 0)),
          s)
        ) {
          if (n) return Sd(e, t, a);
          t.flags |= 128;
        }
        if (
          ((s = t.memoizedState),
          s !== null &&
            ((s.rendering = null), (s.tail = null), (s.lastEffect = null)),
          x(Pe, Pe.current),
          n)
        )
          break;
        return null;
      case 22:
      case 23:
        return ((t.lanes = 0), gd(e, t, a));
      case 24:
        ha(t, Ge, e.memoizedState.cache);
    }
    return ea(e, t, a);
  }
  function Ed(e, t, a) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps) Ke = !0;
      else {
        if (!Wc(e, a) && (t.flags & 128) === 0) return ((Ke = !1), tp(e, t, a));
        Ke = (e.flags & 131072) !== 0;
      }
    else ((Ke = !1), Re && (t.flags & 1048576) !== 0 && eu(t, vs, t.index));
    switch (((t.lanes = 0), t.tag)) {
      case 16:
        e: {
          e = t.pendingProps;
          var n = t.elementType,
            s = n._init;
          if (((n = s(n._payload)), (t.type = n), typeof n == "function"))
            $i(n)
              ? ((e = Ka(n, e)), (t.tag = 1), (t = bd(null, t, n, e, a)))
              : ((t.tag = 0), (t = kc(null, t, n, e, a)));
          else {
            if (n != null) {
              if (((s = n.$$typeof), s === P)) {
                ((t.tag = 11), (t = md(null, t, n, e, a)));
                break e;
              } else if (s === ae) {
                ((t.tag = 14), (t = hd(null, t, n, e, a)));
                break e;
              }
            }
            throw ((t = oe(n) || n), Error(u(306, t, "")));
          }
        }
        return t;
      case 0:
        return kc(e, t, t.type, t.pendingProps, a);
      case 1:
        return ((n = t.type), (s = Ka(n, t.pendingProps)), bd(e, t, n, s, a));
      case 3:
        e: {
          if ((X(t, t.stateNode.containerInfo), e === null))
            throw Error(u(387));
          n = t.pendingProps;
          var i = t.memoizedState;
          ((s = i.element), dc(e, t), mn(t, n, null, a));
          var m = t.memoizedState;
          if (
            ((n = m.cache),
            ha(t, Ge, n),
            n !== i.cache && sc(t, [Ge], a, !0),
            fn(),
            (n = m.element),
            i.isDehydrated)
          )
            if (
              ((i = { element: n, isDehydrated: !1, cache: m.cache }),
              (t.updateQueue.baseState = i),
              (t.memoizedState = i),
              t.flags & 256)
            ) {
              t = xd(e, t, n, a);
              break e;
            } else if (n !== s) {
              ((s = Tt(Error(u(424)), t)), nn(s), (t = xd(e, t, n, a)));
              break e;
            } else {
              switch (((e = t.stateNode.containerInfo), e.nodeType)) {
                case 9:
                  e = e.body;
                  break;
                default:
                  e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
              }
              for (
                Ue = kt(e.firstChild),
                  st = t,
                  Re = !0,
                  Ya = null,
                  Ft = !0,
                  a = ad(t, null, n, a),
                  t.child = a;
                a;
              )
                ((a.flags = (a.flags & -3) | 4096), (a = a.sibling));
            }
          else {
            if ((ln(), n === s)) {
              t = ea(e, t, a);
              break e;
            }
            Ie(e, t, n, a);
          }
          t = t.child;
        }
        return t;
      case 26:
        return (
          zs(e, t),
          e === null
            ? (a = Of(t.type, null, t.pendingProps, null))
              ? (t.memoizedState = a)
              : Re ||
                ((a = t.type),
                (e = t.pendingProps),
                (n = Is(A.current).createElement(a)),
                (n[tt] = t),
                (n[ut] = e),
                et(n, a, e),
                Ve(n),
                (t.stateNode = n))
            : (t.memoizedState = Of(
                t.type,
                e.memoizedProps,
                t.pendingProps,
                e.memoizedState,
              )),
          null
        );
      case 27:
        return (
          ue(t),
          e === null &&
            Re &&
            ((n = t.stateNode = Tf(t.type, t.pendingProps, A.current)),
            (st = t),
            (Ft = !0),
            (s = Ue),
            Oa(t.type) ? ((jr = s), (Ue = kt(n.firstChild))) : (Ue = s)),
          Ie(e, t, t.pendingProps.children, a),
          zs(e, t),
          e === null && (t.flags |= 4194304),
          t.child
        );
      case 5:
        return (
          e === null &&
            Re &&
            ((s = n = Ue) &&
              ((n = Op(n, t.type, t.pendingProps, Ft)),
              n !== null
                ? ((t.stateNode = n),
                  (st = t),
                  (Ue = kt(n.firstChild)),
                  (Ft = !1),
                  (s = !0))
                : (s = !1)),
            s || Qa(t)),
          ue(t),
          (s = t.type),
          (i = t.pendingProps),
          (m = e !== null ? e.memoizedProps : null),
          (n = i.children),
          yr(s, i) ? (n = null) : m !== null && yr(s, m) && (t.flags |= 32),
          t.memoizedState !== null &&
            ((s = vc(e, t, Xh, null, null, a)), (kn._currentValue = s)),
          zs(e, t),
          Ie(e, t, n, a),
          t.child
        );
      case 6:
        return (
          e === null &&
            Re &&
            ((e = a = Ue) &&
              ((a = _p(a, t.pendingProps, Ft)),
              a !== null
                ? ((t.stateNode = a), (st = t), (Ue = null), (e = !0))
                : (e = !1)),
            e || Qa(t)),
          null
        );
      case 13:
        return Nd(e, t, a);
      case 4:
        return (
          X(t, t.stateNode.containerInfo),
          (n = t.pendingProps),
          e === null ? (t.child = Rl(t, null, n, a)) : Ie(e, t, n, a),
          t.child
        );
      case 11:
        return md(e, t, t.type, t.pendingProps, a);
      case 7:
        return (Ie(e, t, t.pendingProps, a), t.child);
      case 8:
        return (Ie(e, t, t.pendingProps.children, a), t.child);
      case 12:
        return (Ie(e, t, t.pendingProps.children, a), t.child);
      case 10:
        return (
          (n = t.pendingProps),
          ha(t, t.type, n.value),
          Ie(e, t, n.children, a),
          t.child
        );
      case 9:
        return (
          (s = t.type._context),
          (n = t.pendingProps.children),
          Pa(t),
          (s = at(s)),
          (n = n(s)),
          (t.flags |= 1),
          Ie(e, t, n, a),
          t.child
        );
      case 14:
        return hd(e, t, t.type, t.pendingProps, a);
      case 15:
        return pd(e, t, t.type, t.pendingProps, a);
      case 19:
        return Sd(e, t, a);
      case 31:
        return (
          (n = t.pendingProps),
          (a = t.mode),
          (n = { mode: n.mode, children: n.children }),
          e === null
            ? ((a = Fs(n, a)),
              (a.ref = t.ref),
              (t.child = a),
              (a.return = t),
              (t = a))
            : ((a = Xt(e.child, n)),
              (a.ref = t.ref),
              (t.child = a),
              (a.return = t),
              (t = a)),
          t
        );
      case 22:
        return gd(e, t, a);
      case 24:
        return (
          Pa(t),
          (n = at(Ge)),
          e === null
            ? ((s = rc()),
              s === null &&
                ((s = De),
                (i = ic()),
                (s.pooledCache = i),
                i.refCount++,
                i !== null && (s.pooledCacheLanes |= a),
                (s = i)),
              (t.memoizedState = { parent: n, cache: s }),
              uc(t),
              ha(t, Ge, s))
            : ((e.lanes & a) !== 0 && (dc(e, t), mn(t, null, null, a), fn()),
              (s = e.memoizedState),
              (i = t.memoizedState),
              s.parent !== n
                ? ((s = { parent: n, cache: n }),
                  (t.memoizedState = s),
                  t.lanes === 0 &&
                    (t.memoizedState = t.updateQueue.baseState = s),
                  ha(t, Ge, n))
                : ((n = i.cache),
                  ha(t, Ge, n),
                  n !== s.cache && sc(t, [Ge], a, !0))),
          Ie(e, t, t.pendingProps.children, a),
          t.child
        );
      case 29:
        throw t.pendingProps;
    }
    throw Error(u(156, t.tag));
  }
  function ta(e) {
    e.flags |= 4;
  }
  function wd(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (((e.flags |= 16777216), !Df(t))) {
      if (
        ((t = _t.current),
        t !== null &&
          ((Ee & 4194048) === Ee
            ? Ut !== null
            : ((Ee & 62914560) !== Ee && (Ee & 536870912) === 0) || t !== Ut))
      )
        throw ((un = oc), ru);
      e.flags |= 8192;
    }
  }
  function Us(e, t) {
    (t !== null && (e.flags |= 4),
      e.flags & 16384 &&
        ((t = e.tag !== 22 ? ao() : 536870912), (e.lanes |= t), (Al |= t)));
  }
  function xn(e, t) {
    if (!Re)
      switch (e.tailMode) {
        case "hidden":
          t = e.tail;
          for (var a = null; t !== null;)
            (t.alternate !== null && (a = t), (t = t.sibling));
          a === null ? (e.tail = null) : (a.sibling = null);
          break;
        case "collapsed":
          a = e.tail;
          for (var n = null; a !== null;)
            (a.alternate !== null && (n = a), (a = a.sibling));
          n === null
            ? t || e.tail === null
              ? (e.tail = null)
              : (e.tail.sibling = null)
            : (n.sibling = null);
      }
  }
  function ze(e) {
    var t = e.alternate !== null && e.alternate.child === e.child,
      a = 0,
      n = 0;
    if (t)
      for (var s = e.child; s !== null;)
        ((a |= s.lanes | s.childLanes),
          (n |= s.subtreeFlags & 65011712),
          (n |= s.flags & 65011712),
          (s.return = e),
          (s = s.sibling));
    else
      for (s = e.child; s !== null;)
        ((a |= s.lanes | s.childLanes),
          (n |= s.subtreeFlags),
          (n |= s.flags),
          (s.return = e),
          (s = s.sibling));
    return ((e.subtreeFlags |= n), (e.childLanes = a), t);
  }
  function ap(e, t, a) {
    var n = t.pendingProps;
    switch ((tc(t), t.tag)) {
      case 31:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return (ze(t), null);
      case 1:
        return (ze(t), null);
      case 3:
        return (
          (a = t.stateNode),
          (n = null),
          e !== null && (n = e.memoizedState.cache),
          t.memoizedState.cache !== n && (t.flags |= 2048),
          $t(Ge),
          C(),
          a.pendingContext &&
            ((a.context = a.pendingContext), (a.pendingContext = null)),
          (e === null || e.child === null) &&
            (an(t)
              ? ta(t)
              : e === null ||
                (e.memoizedState.isDehydrated && (t.flags & 256) === 0) ||
                ((t.flags |= 1024), lu())),
          ze(t),
          null
        );
      case 26:
        return (
          (a = t.memoizedState),
          e === null
            ? (ta(t),
              a !== null ? (ze(t), wd(t, a)) : (ze(t), (t.flags &= -16777217)))
            : a
              ? a !== e.memoizedState
                ? (ta(t), ze(t), wd(t, a))
                : (ze(t), (t.flags &= -16777217))
              : (e.memoizedProps !== n && ta(t), ze(t), (t.flags &= -16777217)),
          null
        );
      case 27:
        (we(t), (a = A.current));
        var s = t.type;
        if (e !== null && t.stateNode != null) e.memoizedProps !== n && ta(t);
        else {
          if (!n) {
            if (t.stateNode === null) throw Error(u(166));
            return (ze(t), null);
          }
          ((e = N.current),
            an(t) ? tu(t) : ((e = Tf(s, n, a)), (t.stateNode = e), ta(t)));
        }
        return (ze(t), null);
      case 5:
        if ((we(t), (a = t.type), e !== null && t.stateNode != null))
          e.memoizedProps !== n && ta(t);
        else {
          if (!n) {
            if (t.stateNode === null) throw Error(u(166));
            return (ze(t), null);
          }
          if (((e = N.current), an(t))) tu(t);
          else {
            switch (((s = Is(A.current)), e)) {
              case 1:
                e = s.createElementNS("http://www.w3.org/2000/svg", a);
                break;
              case 2:
                e = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
                break;
              default:
                switch (a) {
                  case "svg":
                    e = s.createElementNS("http://www.w3.org/2000/svg", a);
                    break;
                  case "math":
                    e = s.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      a,
                    );
                    break;
                  case "script":
                    ((e = s.createElement("div")),
                      (e.innerHTML = "<script><\/script>"),
                      (e = e.removeChild(e.firstChild)));
                    break;
                  case "select":
                    ((e =
                      typeof n.is == "string"
                        ? s.createElement("select", { is: n.is })
                        : s.createElement("select")),
                      n.multiple
                        ? (e.multiple = !0)
                        : n.size && (e.size = n.size));
                    break;
                  default:
                    e =
                      typeof n.is == "string"
                        ? s.createElement(a, { is: n.is })
                        : s.createElement(a);
                }
            }
            ((e[tt] = t), (e[ut] = n));
            e: for (s = t.child; s !== null;) {
              if (s.tag === 5 || s.tag === 6) e.appendChild(s.stateNode);
              else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
                ((s.child.return = s), (s = s.child));
                continue;
              }
              if (s === t) break e;
              for (; s.sibling === null;) {
                if (s.return === null || s.return === t) break e;
                s = s.return;
              }
              ((s.sibling.return = s.return), (s = s.sibling));
            }
            t.stateNode = e;
            e: switch ((et(e, a, n), a)) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                e = !!n.autoFocus;
                break e;
              case "img":
                e = !0;
                break e;
              default:
                e = !1;
            }
            e && ta(t);
          }
        }
        return (ze(t), (t.flags &= -16777217), null);
      case 6:
        if (e && t.stateNode != null) e.memoizedProps !== n && ta(t);
        else {
          if (typeof n != "string" && t.stateNode === null) throw Error(u(166));
          if (((e = A.current), an(t))) {
            if (
              ((e = t.stateNode),
              (a = t.memoizedProps),
              (n = null),
              (s = st),
              s !== null)
            )
              switch (s.tag) {
                case 27:
                case 5:
                  n = s.memoizedProps;
              }
            ((e[tt] = t),
              (e = !!(
                e.nodeValue === a ||
                (n !== null && n.suppressHydrationWarning === !0) ||
                bf(e.nodeValue, a)
              )),
              e || Qa(t));
          } else
            ((e = Is(e).createTextNode(n)), (e[tt] = t), (t.stateNode = e));
        }
        return (ze(t), null);
      case 13:
        if (
          ((n = t.memoizedState),
          e === null ||
            (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
        ) {
          if (((s = an(t)), n !== null && n.dehydrated !== null)) {
            if (e === null) {
              if (!s) throw Error(u(318));
              if (
                ((s = t.memoizedState),
                (s = s !== null ? s.dehydrated : null),
                !s)
              )
                throw Error(u(317));
              s[tt] = t;
            } else
              (ln(),
                (t.flags & 128) === 0 && (t.memoizedState = null),
                (t.flags |= 4));
            (ze(t), (s = !1));
          } else
            ((s = lu()),
              e !== null &&
                e.memoizedState !== null &&
                (e.memoizedState.hydrationErrors = s),
              (s = !0));
          if (!s) return t.flags & 256 ? (Jt(t), t) : (Jt(t), null);
        }
        if ((Jt(t), (t.flags & 128) !== 0)) return ((t.lanes = a), t);
        if (
          ((a = n !== null), (e = e !== null && e.memoizedState !== null), a)
        ) {
          ((n = t.child),
            (s = null),
            n.alternate !== null &&
              n.alternate.memoizedState !== null &&
              n.alternate.memoizedState.cachePool !== null &&
              (s = n.alternate.memoizedState.cachePool.pool));
          var i = null;
          (n.memoizedState !== null &&
            n.memoizedState.cachePool !== null &&
            (i = n.memoizedState.cachePool.pool),
            i !== s && (n.flags |= 2048));
        }
        return (
          a !== e && a && (t.child.flags |= 8192),
          Us(t, t.updateQueue),
          ze(t),
          null
        );
      case 4:
        return (C(), e === null && mr(t.stateNode.containerInfo), ze(t), null);
      case 10:
        return ($t(t.type), ze(t), null);
      case 19:
        if ((g(Pe), (s = t.memoizedState), s === null)) return (ze(t), null);
        if (((n = (t.flags & 128) !== 0), (i = s.rendering), i === null))
          if (n) xn(s, !1);
          else {
            if (He !== 0 || (e !== null && (e.flags & 128) !== 0))
              for (e = t.child; e !== null;) {
                if (((i = Ds(e)), i !== null)) {
                  for (
                    t.flags |= 128,
                      xn(s, !1),
                      e = i.updateQueue,
                      t.updateQueue = e,
                      Us(t, e),
                      t.subtreeFlags = 0,
                      e = a,
                      a = t.child;
                    a !== null;
                  )
                    (Jo(a, e), (a = a.sibling));
                  return (x(Pe, (Pe.current & 1) | 2), t.child);
                }
                e = e.sibling;
              }
            s.tail !== null &&
              zt() > Ws &&
              ((t.flags |= 128), (n = !0), xn(s, !1), (t.lanes = 4194304));
          }
        else {
          if (!n)
            if (((e = Ds(i)), e !== null)) {
              if (
                ((t.flags |= 128),
                (n = !0),
                (e = e.updateQueue),
                (t.updateQueue = e),
                Us(t, e),
                xn(s, !0),
                s.tail === null &&
                  s.tailMode === "hidden" &&
                  !i.alternate &&
                  !Re)
              )
                return (ze(t), null);
            } else
              2 * zt() - s.renderingStartTime > Ws &&
                a !== 536870912 &&
                ((t.flags |= 128), (n = !0), xn(s, !1), (t.lanes = 4194304));
          s.isBackwards
            ? ((i.sibling = t.child), (t.child = i))
            : ((e = s.last),
              e !== null ? (e.sibling = i) : (t.child = i),
              (s.last = i));
        }
        return s.tail !== null
          ? ((t = s.tail),
            (s.rendering = t),
            (s.tail = t.sibling),
            (s.renderingStartTime = zt()),
            (t.sibling = null),
            (e = Pe.current),
            x(Pe, n ? (e & 1) | 2 : e & 1),
            t)
          : (ze(t), null);
      case 22:
      case 23:
        return (
          Jt(t),
          pc(),
          (n = t.memoizedState !== null),
          e !== null
            ? (e.memoizedState !== null) !== n && (t.flags |= 8192)
            : n && (t.flags |= 8192),
          n
            ? (a & 536870912) !== 0 &&
              (t.flags & 128) === 0 &&
              (ze(t), t.subtreeFlags & 6 && (t.flags |= 8192))
            : ze(t),
          (a = t.updateQueue),
          a !== null && Us(t, a.retryQueue),
          (a = null),
          e !== null &&
            e.memoizedState !== null &&
            e.memoizedState.cachePool !== null &&
            (a = e.memoizedState.cachePool.pool),
          (n = null),
          t.memoizedState !== null &&
            t.memoizedState.cachePool !== null &&
            (n = t.memoizedState.cachePool.pool),
          n !== a && (t.flags |= 2048),
          e !== null && g(Xa),
          null
        );
      case 24:
        return (
          (a = null),
          e !== null && (a = e.memoizedState.cache),
          t.memoizedState.cache !== a && (t.flags |= 2048),
          $t(Ge),
          ze(t),
          null
        );
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(u(156, t.tag));
  }
  function lp(e, t) {
    switch ((tc(t), t.tag)) {
      case 1:
        return (
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 3:
        return (
          $t(Ge),
          C(),
          (e = t.flags),
          (e & 65536) !== 0 && (e & 128) === 0
            ? ((t.flags = (e & -65537) | 128), t)
            : null
        );
      case 26:
      case 27:
      case 5:
        return (we(t), null);
      case 13:
        if (
          (Jt(t), (e = t.memoizedState), e !== null && e.dehydrated !== null)
        ) {
          if (t.alternate === null) throw Error(u(340));
          ln();
        }
        return (
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 19:
        return (g(Pe), null);
      case 4:
        return (C(), null);
      case 10:
        return ($t(t.type), null);
      case 22:
      case 23:
        return (
          Jt(t),
          pc(),
          e !== null && g(Xa),
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 24:
        return ($t(Ge), null);
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Td(e, t) {
    switch ((tc(t), t.tag)) {
      case 3:
        ($t(Ge), C());
        break;
      case 26:
      case 27:
      case 5:
        we(t);
        break;
      case 4:
        C();
        break;
      case 13:
        Jt(t);
        break;
      case 19:
        g(Pe);
        break;
      case 10:
        $t(t.type);
        break;
      case 22:
      case 23:
        (Jt(t), pc(), e !== null && g(Xa));
        break;
      case 24:
        $t(Ge);
    }
  }
  function Nn(e, t) {
    try {
      var a = t.updateQueue,
        n = a !== null ? a.lastEffect : null;
      if (n !== null) {
        var s = n.next;
        a = s;
        do {
          if ((a.tag & e) === e) {
            n = void 0;
            var i = a.create,
              m = a.inst;
            ((n = i()), (m.destroy = n));
          }
          a = a.next;
        } while (a !== s);
      }
    } catch (v) {
      Me(t, t.return, v);
    }
  }
  function Na(e, t, a) {
    try {
      var n = t.updateQueue,
        s = n !== null ? n.lastEffect : null;
      if (s !== null) {
        var i = s.next;
        n = i;
        do {
          if ((n.tag & e) === e) {
            var m = n.inst,
              v = m.destroy;
            if (v !== void 0) {
              ((m.destroy = void 0), (s = t));
              var E = a,
                W = v;
              try {
                W();
              } catch (I) {
                Me(s, E, I);
              }
            }
          }
          n = n.next;
        } while (n !== i);
      }
    } catch (I) {
      Me(t, t.return, I);
    }
  }
  function Rd(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var a = e.stateNode;
      try {
        hu(t, a);
      } catch (n) {
        Me(e, e.return, n);
      }
    }
  }
  function Cd(e, t, a) {
    ((a.props = Ka(e.type, e.memoizedProps)), (a.state = e.memoizedState));
    try {
      a.componentWillUnmount();
    } catch (n) {
      Me(e, t, n);
    }
  }
  function jn(e, t) {
    try {
      var a = e.ref;
      if (a !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var n = e.stateNode;
            break;
          case 30:
            n = e.stateNode;
            break;
          default:
            n = e.stateNode;
        }
        typeof a == "function" ? (e.refCleanup = a(n)) : (a.current = n);
      }
    } catch (s) {
      Me(e, t, s);
    }
  }
  function Ht(e, t) {
    var a = e.ref,
      n = e.refCleanup;
    if (a !== null)
      if (typeof n == "function")
        try {
          n();
        } catch (s) {
          Me(e, t, s);
        } finally {
          ((e.refCleanup = null),
            (e = e.alternate),
            e != null && (e.refCleanup = null));
        }
      else if (typeof a == "function")
        try {
          a(null);
        } catch (s) {
          Me(e, t, s);
        }
      else a.current = null;
  }
  function Od(e) {
    var t = e.type,
      a = e.memoizedProps,
      n = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          a.autoFocus && n.focus();
          break e;
        case "img":
          a.src ? (n.src = a.src) : a.srcSet && (n.srcset = a.srcSet);
      }
    } catch (s) {
      Me(e, e.return, s);
    }
  }
  function Yc(e, t, a) {
    try {
      var n = e.stateNode;
      (Ep(n, e.type, a, t), (n[ut] = t));
    } catch (s) {
      Me(e, e.return, s);
    }
  }
  function _d(e) {
    return (
      e.tag === 5 ||
      e.tag === 3 ||
      e.tag === 26 ||
      (e.tag === 27 && Oa(e.type)) ||
      e.tag === 4
    );
  }
  function Qc(e) {
    e: for (;;) {
      for (; e.sibling === null;) {
        if (e.return === null || _d(e.return)) return null;
        e = e.return;
      }
      for (
        e.sibling.return = e.return, e = e.sibling;
        e.tag !== 5 && e.tag !== 6 && e.tag !== 18;
      ) {
        if (
          (e.tag === 27 && Oa(e.type)) ||
          e.flags & 2 ||
          e.child === null ||
          e.tag === 4
        )
          continue e;
        ((e.child.return = e), (e = e.child));
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Gc(e, t, a) {
    var n = e.tag;
    if (n === 5 || n === 6)
      ((e = e.stateNode),
        t
          ? (a.nodeType === 9
              ? a.body
              : a.nodeName === "HTML"
                ? a.ownerDocument.body
                : a
            ).insertBefore(e, t)
          : ((t =
              a.nodeType === 9
                ? a.body
                : a.nodeName === "HTML"
                  ? a.ownerDocument.body
                  : a),
            t.appendChild(e),
            (a = a._reactRootContainer),
            a != null || t.onclick !== null || (t.onclick = $s)));
    else if (
      n !== 4 &&
      (n === 27 && Oa(e.type) && ((a = e.stateNode), (t = null)),
      (e = e.child),
      e !== null)
    )
      for (Gc(e, t, a), e = e.sibling; e !== null;)
        (Gc(e, t, a), (e = e.sibling));
  }
  function Hs(e, t, a) {
    var n = e.tag;
    if (n === 5 || n === 6)
      ((e = e.stateNode), t ? a.insertBefore(e, t) : a.appendChild(e));
    else if (
      n !== 4 &&
      (n === 27 && Oa(e.type) && (a = e.stateNode), (e = e.child), e !== null)
    )
      for (Hs(e, t, a), e = e.sibling; e !== null;)
        (Hs(e, t, a), (e = e.sibling));
  }
  function Ad(e) {
    var t = e.stateNode,
      a = e.memoizedProps;
    try {
      for (var n = e.type, s = t.attributes; s.length;)
        t.removeAttributeNode(s[0]);
      (et(t, n, a), (t[tt] = e), (t[ut] = a));
    } catch (i) {
      Me(e, e.return, i);
    }
  }
  var aa = !1,
    We = !1,
    Pc = !1,
    Ld = typeof WeakSet == "function" ? WeakSet : Set,
    Ze = null;
  function np(e, t) {
    if (((e = e.containerInfo), (gr = ni), (e = Yo(e)), Qi(e))) {
      if ("selectionStart" in e)
        var a = { start: e.selectionStart, end: e.selectionEnd };
      else
        e: {
          a = ((a = e.ownerDocument) && a.defaultView) || window;
          var n = a.getSelection && a.getSelection();
          if (n && n.rangeCount !== 0) {
            a = n.anchorNode;
            var s = n.anchorOffset,
              i = n.focusNode;
            n = n.focusOffset;
            try {
              (a.nodeType, i.nodeType);
            } catch {
              a = null;
              break e;
            }
            var m = 0,
              v = -1,
              E = -1,
              W = 0,
              I = 0,
              te = e,
              Y = null;
            t: for (;;) {
              for (
                var Q;
                te !== a || (s !== 0 && te.nodeType !== 3) || (v = m + s),
                  te !== i || (n !== 0 && te.nodeType !== 3) || (E = m + n),
                  te.nodeType === 3 && (m += te.nodeValue.length),
                  (Q = te.firstChild) !== null;
              )
                ((Y = te), (te = Q));
              for (;;) {
                if (te === e) break t;
                if (
                  (Y === a && ++W === s && (v = m),
                  Y === i && ++I === n && (E = m),
                  (Q = te.nextSibling) !== null)
                )
                  break;
                ((te = Y), (Y = te.parentNode));
              }
              te = Q;
            }
            a = v === -1 || E === -1 ? null : { start: v, end: E };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (
      vr = { focusedElem: e, selectionRange: a }, ni = !1, Ze = t;
      Ze !== null;
    )
      if (
        ((t = Ze), (e = t.child), (t.subtreeFlags & 1024) !== 0 && e !== null)
      )
        ((e.return = t), (Ze = e));
      else
        for (; Ze !== null;) {
          switch (((t = Ze), (i = t.alternate), (e = t.flags), t.tag)) {
            case 0:
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((e & 1024) !== 0 && i !== null) {
                ((e = void 0),
                  (a = t),
                  (s = i.memoizedProps),
                  (i = i.memoizedState),
                  (n = a.stateNode));
                try {
                  var ve = Ka(a.type, s, a.elementType === a.type);
                  ((e = n.getSnapshotBeforeUpdate(ve, i)),
                    (n.__reactInternalSnapshotBeforeUpdate = e));
                } catch (pe) {
                  Me(a, a.return, pe);
                }
              }
              break;
            case 3:
              if ((e & 1024) !== 0) {
                if (
                  ((e = t.stateNode.containerInfo), (a = e.nodeType), a === 9)
                )
                  xr(e);
                else if (a === 1)
                  switch (e.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      xr(e);
                      break;
                    default:
                      e.textContent = "";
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
            default:
              if ((e & 1024) !== 0) throw Error(u(163));
          }
          if (((e = t.sibling), e !== null)) {
            ((e.return = t.return), (Ze = e));
            break;
          }
          Ze = t.return;
        }
  }
  function Md(e, t, a) {
    var n = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        (ja(e, a), n & 4 && Nn(5, a));
        break;
      case 1:
        if ((ja(e, a), n & 4))
          if (((e = a.stateNode), t === null))
            try {
              e.componentDidMount();
            } catch (m) {
              Me(a, a.return, m);
            }
          else {
            var s = Ka(a.type, t.memoizedProps);
            t = t.memoizedState;
            try {
              e.componentDidUpdate(s, t, e.__reactInternalSnapshotBeforeUpdate);
            } catch (m) {
              Me(a, a.return, m);
            }
          }
        (n & 64 && Rd(a), n & 512 && jn(a, a.return));
        break;
      case 3:
        if ((ja(e, a), n & 64 && ((e = a.updateQueue), e !== null))) {
          if (((t = null), a.child !== null))
            switch (a.child.tag) {
              case 27:
              case 5:
                t = a.child.stateNode;
                break;
              case 1:
                t = a.child.stateNode;
            }
          try {
            hu(e, t);
          } catch (m) {
            Me(a, a.return, m);
          }
        }
        break;
      case 27:
        t === null && n & 4 && Ad(a);
      case 26:
      case 5:
        (ja(e, a), t === null && n & 4 && Od(a), n & 512 && jn(a, a.return));
        break;
      case 12:
        ja(e, a);
        break;
      case 13:
        (ja(e, a),
          n & 4 && Bd(e, a),
          n & 64 &&
            ((e = a.memoizedState),
            e !== null &&
              ((e = e.dehydrated),
              e !== null && ((a = mp.bind(null, a)), Ap(e, a)))));
        break;
      case 22:
        if (((n = a.memoizedState !== null || aa), !n)) {
          ((t = (t !== null && t.memoizedState !== null) || We), (s = aa));
          var i = We;
          ((aa = n),
            (We = t) && !i ? Sa(e, a, (a.subtreeFlags & 8772) !== 0) : ja(e, a),
            (aa = s),
            (We = i));
        }
        break;
      case 30:
        break;
      default:
        ja(e, a);
    }
  }
  function Dd(e) {
    var t = e.alternate;
    (t !== null && ((e.alternate = null), Dd(t)),
      (e.child = null),
      (e.deletions = null),
      (e.sibling = null),
      e.tag === 5 && ((t = e.stateNode), t !== null && wi(t)),
      (e.stateNode = null),
      (e.return = null),
      (e.dependencies = null),
      (e.memoizedProps = null),
      (e.memoizedState = null),
      (e.pendingProps = null),
      (e.stateNode = null),
      (e.updateQueue = null));
  }
  var Be = null,
    mt = !1;
  function la(e, t, a) {
    for (a = a.child; a !== null;) (kd(e, t, a), (a = a.sibling));
  }
  function kd(e, t, a) {
    if (pt && typeof pt.onCommitFiberUnmount == "function")
      try {
        pt.onCommitFiberUnmount(Wl, a);
      } catch {}
    switch (a.tag) {
      case 26:
        (We || Ht(a, t),
          la(e, t, a),
          a.memoizedState
            ? a.memoizedState.count--
            : a.stateNode && ((a = a.stateNode), a.parentNode.removeChild(a)));
        break;
      case 27:
        We || Ht(a, t);
        var n = Be,
          s = mt;
        (Oa(a.type) && ((Be = a.stateNode), (mt = !1)),
          la(e, t, a),
          An(a.stateNode),
          (Be = n),
          (mt = s));
        break;
      case 5:
        We || Ht(a, t);
      case 6:
        if (
          ((n = Be),
          (s = mt),
          (Be = null),
          la(e, t, a),
          (Be = n),
          (mt = s),
          Be !== null)
        )
          if (mt)
            try {
              (Be.nodeType === 9
                ? Be.body
                : Be.nodeName === "HTML"
                  ? Be.ownerDocument.body
                  : Be
              ).removeChild(a.stateNode);
            } catch (i) {
              Me(a, t, i);
            }
          else
            try {
              Be.removeChild(a.stateNode);
            } catch (i) {
              Me(a, t, i);
            }
        break;
      case 18:
        Be !== null &&
          (mt
            ? ((e = Be),
              Ef(
                e.nodeType === 9
                  ? e.body
                  : e.nodeName === "HTML"
                    ? e.ownerDocument.body
                    : e,
                a.stateNode,
              ),
              Un(e))
            : Ef(Be, a.stateNode));
        break;
      case 4:
        ((n = Be),
          (s = mt),
          (Be = a.stateNode.containerInfo),
          (mt = !0),
          la(e, t, a),
          (Be = n),
          (mt = s));
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        (We || Na(2, a, t), We || Na(4, a, t), la(e, t, a));
        break;
      case 1:
        (We ||
          (Ht(a, t),
          (n = a.stateNode),
          typeof n.componentWillUnmount == "function" && Cd(a, t, n)),
          la(e, t, a));
        break;
      case 21:
        la(e, t, a);
        break;
      case 22:
        ((We = (n = We) || a.memoizedState !== null), la(e, t, a), (We = n));
        break;
      default:
        la(e, t, a);
    }
  }
  function Bd(e, t) {
    if (
      t.memoizedState === null &&
      ((e = t.alternate),
      e !== null &&
        ((e = e.memoizedState), e !== null && ((e = e.dehydrated), e !== null)))
    )
      try {
        Un(e);
      } catch (a) {
        Me(t, t.return, a);
      }
  }
  function sp(e) {
    switch (e.tag) {
      case 13:
      case 19:
        var t = e.stateNode;
        return (t === null && (t = e.stateNode = new Ld()), t);
      case 22:
        return (
          (e = e.stateNode),
          (t = e._retryCache),
          t === null && (t = e._retryCache = new Ld()),
          t
        );
      default:
        throw Error(u(435, e.tag));
    }
  }
  function Xc(e, t) {
    var a = sp(e);
    t.forEach(function (n) {
      var s = hp.bind(null, e, n);
      a.has(n) || (a.add(n), n.then(s, s));
    });
  }
  function bt(e, t) {
    var a = t.deletions;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var s = a[n],
          i = e,
          m = t,
          v = m;
        e: for (; v !== null;) {
          switch (v.tag) {
            case 27:
              if (Oa(v.type)) {
                ((Be = v.stateNode), (mt = !1));
                break e;
              }
              break;
            case 5:
              ((Be = v.stateNode), (mt = !1));
              break e;
            case 3:
            case 4:
              ((Be = v.stateNode.containerInfo), (mt = !0));
              break e;
          }
          v = v.return;
        }
        if (Be === null) throw Error(u(160));
        (kd(i, m, s),
          (Be = null),
          (mt = !1),
          (i = s.alternate),
          i !== null && (i.return = null),
          (s.return = null));
      }
    if (t.subtreeFlags & 13878)
      for (t = t.child; t !== null;) (zd(t, e), (t = t.sibling));
  }
  var Dt = null;
  function zd(e, t) {
    var a = e.alternate,
      n = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        (bt(t, e),
          xt(e),
          n & 4 && (Na(3, e, e.return), Nn(3, e), Na(5, e, e.return)));
        break;
      case 1:
        (bt(t, e),
          xt(e),
          n & 512 && (We || a === null || Ht(a, a.return)),
          n & 64 &&
            aa &&
            ((e = e.updateQueue),
            e !== null &&
              ((n = e.callbacks),
              n !== null &&
                ((a = e.shared.hiddenCallbacks),
                (e.shared.hiddenCallbacks = a === null ? n : a.concat(n))))));
        break;
      case 26:
        var s = Dt;
        if (
          (bt(t, e),
          xt(e),
          n & 512 && (We || a === null || Ht(a, a.return)),
          n & 4)
        ) {
          var i = a !== null ? a.memoizedState : null;
          if (((n = e.memoizedState), a === null))
            if (n === null)
              if (e.stateNode === null) {
                e: {
                  ((n = e.type),
                    (a = e.memoizedProps),
                    (s = s.ownerDocument || s));
                  t: switch (n) {
                    case "title":
                      ((i = s.getElementsByTagName("title")[0]),
                        (!i ||
                          i[Gl] ||
                          i[tt] ||
                          i.namespaceURI === "http://www.w3.org/2000/svg" ||
                          i.hasAttribute("itemprop")) &&
                          ((i = s.createElement(n)),
                          s.head.insertBefore(
                            i,
                            s.querySelector("head > title"),
                          )),
                        et(i, n, a),
                        (i[tt] = e),
                        Ve(i),
                        (n = i));
                      break e;
                    case "link":
                      var m = Lf("link", "href", s).get(n + (a.href || ""));
                      if (m) {
                        for (var v = 0; v < m.length; v++)
                          if (
                            ((i = m[v]),
                            i.getAttribute("href") ===
                              (a.href == null || a.href === ""
                                ? null
                                : a.href) &&
                              i.getAttribute("rel") ===
                                (a.rel == null ? null : a.rel) &&
                              i.getAttribute("title") ===
                                (a.title == null ? null : a.title) &&
                              i.getAttribute("crossorigin") ===
                                (a.crossOrigin == null ? null : a.crossOrigin))
                          ) {
                            m.splice(v, 1);
                            break t;
                          }
                      }
                      ((i = s.createElement(n)),
                        et(i, n, a),
                        s.head.appendChild(i));
                      break;
                    case "meta":
                      if (
                        (m = Lf("meta", "content", s).get(
                          n + (a.content || ""),
                        ))
                      ) {
                        for (v = 0; v < m.length; v++)
                          if (
                            ((i = m[v]),
                            i.getAttribute("content") ===
                              (a.content == null ? null : "" + a.content) &&
                              i.getAttribute("name") ===
                                (a.name == null ? null : a.name) &&
                              i.getAttribute("property") ===
                                (a.property == null ? null : a.property) &&
                              i.getAttribute("http-equiv") ===
                                (a.httpEquiv == null ? null : a.httpEquiv) &&
                              i.getAttribute("charset") ===
                                (a.charSet == null ? null : a.charSet))
                          ) {
                            m.splice(v, 1);
                            break t;
                          }
                      }
                      ((i = s.createElement(n)),
                        et(i, n, a),
                        s.head.appendChild(i));
                      break;
                    default:
                      throw Error(u(468, n));
                  }
                  ((i[tt] = e), Ve(i), (n = i));
                }
                e.stateNode = n;
              } else Mf(s, e.type, e.stateNode);
            else e.stateNode = Af(s, n, e.memoizedProps);
          else
            i !== n
              ? (i === null
                  ? a.stateNode !== null &&
                    ((a = a.stateNode), a.parentNode.removeChild(a))
                  : i.count--,
                n === null
                  ? Mf(s, e.type, e.stateNode)
                  : Af(s, n, e.memoizedProps))
              : n === null &&
                e.stateNode !== null &&
                Yc(e, e.memoizedProps, a.memoizedProps);
        }
        break;
      case 27:
        (bt(t, e),
          xt(e),
          n & 512 && (We || a === null || Ht(a, a.return)),
          a !== null && n & 4 && Yc(e, e.memoizedProps, a.memoizedProps));
        break;
      case 5:
        if (
          (bt(t, e),
          xt(e),
          n & 512 && (We || a === null || Ht(a, a.return)),
          e.flags & 32)
        ) {
          s = e.stateNode;
          try {
            ol(s, "");
          } catch (Q) {
            Me(e, e.return, Q);
          }
        }
        (n & 4 &&
          e.stateNode != null &&
          ((s = e.memoizedProps), Yc(e, s, a !== null ? a.memoizedProps : s)),
          n & 1024 && (Pc = !0));
        break;
      case 6:
        if ((bt(t, e), xt(e), n & 4)) {
          if (e.stateNode === null) throw Error(u(162));
          ((n = e.memoizedProps), (a = e.stateNode));
          try {
            a.nodeValue = n;
          } catch (Q) {
            Me(e, e.return, Q);
          }
        }
        break;
      case 3:
        if (
          ((ti = null),
          (s = Dt),
          (Dt = Js(t.containerInfo)),
          bt(t, e),
          (Dt = s),
          xt(e),
          n & 4 && a !== null && a.memoizedState.isDehydrated)
        )
          try {
            Un(t.containerInfo);
          } catch (Q) {
            Me(e, e.return, Q);
          }
        Pc && ((Pc = !1), Fd(e));
        break;
      case 4:
        ((n = Dt),
          (Dt = Js(e.stateNode.containerInfo)),
          bt(t, e),
          xt(e),
          (Dt = n));
        break;
      case 12:
        (bt(t, e), xt(e));
        break;
      case 13:
        (bt(t, e),
          xt(e),
          e.child.flags & 8192 &&
            (e.memoizedState !== null) !=
              (a !== null && a.memoizedState !== null) &&
            (Jc = zt()),
          n & 4 &&
            ((n = e.updateQueue),
            n !== null && ((e.updateQueue = null), Xc(e, n))));
        break;
      case 22:
        s = e.memoizedState !== null;
        var E = a !== null && a.memoizedState !== null,
          W = aa,
          I = We;
        if (
          ((aa = W || s),
          (We = I || E),
          bt(t, e),
          (We = I),
          (aa = W),
          xt(e),
          n & 8192)
        )
          e: for (
            t = e.stateNode,
              t._visibility = s ? t._visibility & -2 : t._visibility | 1,
              s && (a === null || E || aa || We || Za(e)),
              a = null,
              t = e;
            ;
          ) {
            if (t.tag === 5 || t.tag === 26) {
              if (a === null) {
                E = a = t;
                try {
                  if (((i = E.stateNode), s))
                    ((m = i.style),
                      typeof m.setProperty == "function"
                        ? m.setProperty("display", "none", "important")
                        : (m.display = "none"));
                  else {
                    v = E.stateNode;
                    var te = E.memoizedProps.style,
                      Y =
                        te != null && te.hasOwnProperty("display")
                          ? te.display
                          : null;
                    v.style.display =
                      Y == null || typeof Y == "boolean" ? "" : ("" + Y).trim();
                  }
                } catch (Q) {
                  Me(E, E.return, Q);
                }
              }
            } else if (t.tag === 6) {
              if (a === null) {
                E = t;
                try {
                  E.stateNode.nodeValue = s ? "" : E.memoizedProps;
                } catch (Q) {
                  Me(E, E.return, Q);
                }
              }
            } else if (
              ((t.tag !== 22 && t.tag !== 23) ||
                t.memoizedState === null ||
                t === e) &&
              t.child !== null
            ) {
              ((t.child.return = t), (t = t.child));
              continue;
            }
            if (t === e) break e;
            for (; t.sibling === null;) {
              if (t.return === null || t.return === e) break e;
              (a === t && (a = null), (t = t.return));
            }
            (a === t && (a = null),
              (t.sibling.return = t.return),
              (t = t.sibling));
          }
        n & 4 &&
          ((n = e.updateQueue),
          n !== null &&
            ((a = n.retryQueue),
            a !== null && ((n.retryQueue = null), Xc(e, a))));
        break;
      case 19:
        (bt(t, e),
          xt(e),
          n & 4 &&
            ((n = e.updateQueue),
            n !== null && ((e.updateQueue = null), Xc(e, n))));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        (bt(t, e), xt(e));
    }
  }
  function xt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var a, n = e.return; n !== null;) {
          if (_d(n)) {
            a = n;
            break;
          }
          n = n.return;
        }
        if (a == null) throw Error(u(160));
        switch (a.tag) {
          case 27:
            var s = a.stateNode,
              i = Qc(e);
            Hs(e, i, s);
            break;
          case 5:
            var m = a.stateNode;
            a.flags & 32 && (ol(m, ""), (a.flags &= -33));
            var v = Qc(e);
            Hs(e, v, m);
            break;
          case 3:
          case 4:
            var E = a.stateNode.containerInfo,
              W = Qc(e);
            Gc(e, W, E);
            break;
          default:
            throw Error(u(161));
        }
      } catch (I) {
        Me(e, e.return, I);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Fd(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null;) {
        var t = e;
        (Fd(t),
          t.tag === 5 && t.flags & 1024 && t.stateNode.reset(),
          (e = e.sibling));
      }
  }
  function ja(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null;) (Md(e, t.alternate, t), (t = t.sibling));
  }
  function Za(e) {
    for (e = e.child; e !== null;) {
      var t = e;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          (Na(4, t, t.return), Za(t));
          break;
        case 1:
          Ht(t, t.return);
          var a = t.stateNode;
          (typeof a.componentWillUnmount == "function" && Cd(t, t.return, a),
            Za(t));
          break;
        case 27:
          An(t.stateNode);
        case 26:
        case 5:
          (Ht(t, t.return), Za(t));
          break;
        case 22:
          t.memoizedState === null && Za(t);
          break;
        case 30:
          Za(t);
          break;
        default:
          Za(t);
      }
      e = e.sibling;
    }
  }
  function Sa(e, t, a) {
    for (a = a && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null;) {
      var n = t.alternate,
        s = e,
        i = t,
        m = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          (Sa(s, i, a), Nn(4, i));
          break;
        case 1:
          if (
            (Sa(s, i, a),
            (n = i),
            (s = n.stateNode),
            typeof s.componentDidMount == "function")
          )
            try {
              s.componentDidMount();
            } catch (W) {
              Me(n, n.return, W);
            }
          if (((n = i), (s = n.updateQueue), s !== null)) {
            var v = n.stateNode;
            try {
              var E = s.shared.hiddenCallbacks;
              if (E !== null)
                for (s.shared.hiddenCallbacks = null, s = 0; s < E.length; s++)
                  mu(E[s], v);
            } catch (W) {
              Me(n, n.return, W);
            }
          }
          (a && m & 64 && Rd(i), jn(i, i.return));
          break;
        case 27:
          Ad(i);
        case 26:
        case 5:
          (Sa(s, i, a), a && n === null && m & 4 && Od(i), jn(i, i.return));
          break;
        case 12:
          Sa(s, i, a);
          break;
        case 13:
          (Sa(s, i, a), a && m & 4 && Bd(s, i));
          break;
        case 22:
          (i.memoizedState === null && Sa(s, i, a), jn(i, i.return));
          break;
        case 30:
          break;
        default:
          Sa(s, i, a);
      }
      t = t.sibling;
    }
  }
  function Vc(e, t) {
    var a = null;
    (e !== null &&
      e.memoizedState !== null &&
      e.memoizedState.cachePool !== null &&
      (a = e.memoizedState.cachePool.pool),
      (e = null),
      t.memoizedState !== null &&
        t.memoizedState.cachePool !== null &&
        (e = t.memoizedState.cachePool.pool),
      e !== a && (e != null && e.refCount++, a != null && cn(a)));
  }
  function Kc(e, t) {
    ((e = null),
      t.alternate !== null && (e = t.alternate.memoizedState.cache),
      (t = t.memoizedState.cache),
      t !== e && (t.refCount++, e != null && cn(e)));
  }
  function qt(e, t, a, n) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null;) (Ud(e, t, a, n), (t = t.sibling));
  }
  function Ud(e, t, a, n) {
    var s = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        (qt(e, t, a, n), s & 2048 && Nn(9, t));
        break;
      case 1:
        qt(e, t, a, n);
        break;
      case 3:
        (qt(e, t, a, n),
          s & 2048 &&
            ((e = null),
            t.alternate !== null && (e = t.alternate.memoizedState.cache),
            (t = t.memoizedState.cache),
            t !== e && (t.refCount++, e != null && cn(e))));
        break;
      case 12:
        if (s & 2048) {
          (qt(e, t, a, n), (e = t.stateNode));
          try {
            var i = t.memoizedProps,
              m = i.id,
              v = i.onPostCommit;
            typeof v == "function" &&
              v(
                m,
                t.alternate === null ? "mount" : "update",
                e.passiveEffectDuration,
                -0,
              );
          } catch (E) {
            Me(t, t.return, E);
          }
        } else qt(e, t, a, n);
        break;
      case 13:
        qt(e, t, a, n);
        break;
      case 23:
        break;
      case 22:
        ((i = t.stateNode),
          (m = t.alternate),
          t.memoizedState !== null
            ? i._visibility & 2
              ? qt(e, t, a, n)
              : Sn(e, t)
            : i._visibility & 2
              ? qt(e, t, a, n)
              : ((i._visibility |= 2),
                Cl(e, t, a, n, (t.subtreeFlags & 10256) !== 0)),
          s & 2048 && Vc(m, t));
        break;
      case 24:
        (qt(e, t, a, n), s & 2048 && Kc(t.alternate, t));
        break;
      default:
        qt(e, t, a, n);
    }
  }
  function Cl(e, t, a, n, s) {
    for (s = s && (t.subtreeFlags & 10256) !== 0, t = t.child; t !== null;) {
      var i = e,
        m = t,
        v = a,
        E = n,
        W = m.flags;
      switch (m.tag) {
        case 0:
        case 11:
        case 15:
          (Cl(i, m, v, E, s), Nn(8, m));
          break;
        case 23:
          break;
        case 22:
          var I = m.stateNode;
          (m.memoizedState !== null
            ? I._visibility & 2
              ? Cl(i, m, v, E, s)
              : Sn(i, m)
            : ((I._visibility |= 2), Cl(i, m, v, E, s)),
            s && W & 2048 && Vc(m.alternate, m));
          break;
        case 24:
          (Cl(i, m, v, E, s), s && W & 2048 && Kc(m.alternate, m));
          break;
        default:
          Cl(i, m, v, E, s);
      }
      t = t.sibling;
    }
  }
  function Sn(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null;) {
        var a = e,
          n = t,
          s = n.flags;
        switch (n.tag) {
          case 22:
            (Sn(a, n), s & 2048 && Vc(n.alternate, n));
            break;
          case 24:
            (Sn(a, n), s & 2048 && Kc(n.alternate, n));
            break;
          default:
            Sn(a, n);
        }
        t = t.sibling;
      }
  }
  var En = 8192;
  function Ol(e) {
    if (e.subtreeFlags & En)
      for (e = e.child; e !== null;) (Hd(e), (e = e.sibling));
  }
  function Hd(e) {
    switch (e.tag) {
      case 26:
        (Ol(e),
          e.flags & En &&
            e.memoizedState !== null &&
            Qp(Dt, e.memoizedState, e.memoizedProps));
        break;
      case 5:
        Ol(e);
        break;
      case 3:
      case 4:
        var t = Dt;
        ((Dt = Js(e.stateNode.containerInfo)), Ol(e), (Dt = t));
        break;
      case 22:
        e.memoizedState === null &&
          ((t = e.alternate),
          t !== null && t.memoizedState !== null
            ? ((t = En), (En = 16777216), Ol(e), (En = t))
            : Ol(e));
        break;
      default:
        Ol(e);
    }
  }
  function qd(e) {
    var t = e.alternate;
    if (t !== null && ((e = t.child), e !== null)) {
      t.child = null;
      do ((t = e.sibling), (e.sibling = null), (e = t));
      while (e !== null);
    }
  }
  function wn(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var n = t[a];
          ((Ze = n), Yd(n, e));
        }
      qd(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null;) (Wd(e), (e = e.sibling));
  }
  function Wd(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        (wn(e), e.flags & 2048 && Na(9, e, e.return));
        break;
      case 3:
        wn(e);
        break;
      case 12:
        wn(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null &&
        t._visibility & 2 &&
        (e.return === null || e.return.tag !== 13)
          ? ((t._visibility &= -3), qs(e))
          : wn(e);
        break;
      default:
        wn(e);
    }
  }
  function qs(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var n = t[a];
          ((Ze = n), Yd(n, e));
        }
      qd(e);
    }
    for (e = e.child; e !== null;) {
      switch (((t = e), t.tag)) {
        case 0:
        case 11:
        case 15:
          (Na(8, t, t.return), qs(t));
          break;
        case 22:
          ((a = t.stateNode),
            a._visibility & 2 && ((a._visibility &= -3), qs(t)));
          break;
        default:
          qs(t);
      }
      e = e.sibling;
    }
  }
  function Yd(e, t) {
    for (; Ze !== null;) {
      var a = Ze;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          Na(8, a, t);
          break;
        case 23:
        case 22:
          if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
            var n = a.memoizedState.cachePool.pool;
            n != null && n.refCount++;
          }
          break;
        case 24:
          cn(a.memoizedState.cache);
      }
      if (((n = a.child), n !== null)) ((n.return = a), (Ze = n));
      else
        e: for (a = e; Ze !== null;) {
          n = Ze;
          var s = n.sibling,
            i = n.return;
          if ((Dd(n), n === a)) {
            Ze = null;
            break e;
          }
          if (s !== null) {
            ((s.return = i), (Ze = s));
            break e;
          }
          Ze = i;
        }
    }
  }
  var ip = {
      getCacheForType: function (e) {
        var t = at(Ge),
          a = t.data.get(e);
        return (a === void 0 && ((a = e()), t.data.set(e, a)), a);
      },
    },
    cp = typeof WeakMap == "function" ? WeakMap : Map,
    Ce = 0,
    De = null,
    je = null,
    Ee = 0,
    Oe = 0,
    Nt = null,
    Ea = !1,
    _l = !1,
    Zc = !1,
    na = 0,
    He = 0,
    wa = 0,
    $a = 0,
    $c = 0,
    At = 0,
    Al = 0,
    Tn = null,
    ht = null,
    Ic = !1,
    Jc = 0,
    Ws = 1 / 0,
    Ys = null,
    Ta = null,
    Je = 0,
    Ra = null,
    Ll = null,
    Ml = 0,
    er = 0,
    tr = null,
    Qd = null,
    Rn = 0,
    ar = null;
  function jt() {
    if ((Ce & 2) !== 0 && Ee !== 0) return Ee & -Ee;
    if (H.T !== null) {
      var e = xl;
      return e !== 0 ? e : or();
    }
    return so();
  }
  function Gd() {
    At === 0 && (At = (Ee & 536870912) === 0 || Re ? to() : 536870912);
    var e = _t.current;
    return (e !== null && (e.flags |= 32), At);
  }
  function St(e, t, a) {
    (((e === De && (Oe === 2 || Oe === 9)) || e.cancelPendingCommit !== null) &&
      (Dl(e, 0), Ca(e, Ee, At, !1)),
      Ql(e, a),
      ((Ce & 2) === 0 || e !== De) &&
        (e === De &&
          ((Ce & 2) === 0 && ($a |= a), He === 4 && Ca(e, Ee, At, !1)),
        Wt(e)));
  }
  function Pd(e, t, a) {
    if ((Ce & 6) !== 0) throw Error(u(327));
    var n = (!a && (t & 124) === 0 && (t & e.expiredLanes) === 0) || Yl(e, t),
      s = n ? up(e, t) : sr(e, t, !0),
      i = n;
    do {
      if (s === 0) {
        _l && !n && Ca(e, t, 0, !1);
        break;
      } else {
        if (((a = e.current.alternate), i && !rp(a))) {
          ((s = sr(e, t, !1)), (i = !1));
          continue;
        }
        if (s === 2) {
          if (((i = t), e.errorRecoveryDisabledLanes & i)) var m = 0;
          else
            ((m = e.pendingLanes & -536870913),
              (m = m !== 0 ? m : m & 536870912 ? 536870912 : 0));
          if (m !== 0) {
            t = m;
            e: {
              var v = e;
              s = Tn;
              var E = v.current.memoizedState.isDehydrated;
              if ((E && (Dl(v, m).flags |= 256), (m = sr(v, m, !1)), m !== 2)) {
                if (Zc && !E) {
                  ((v.errorRecoveryDisabledLanes |= i), ($a |= i), (s = 4));
                  break e;
                }
                ((i = ht),
                  (ht = s),
                  i !== null &&
                    (ht === null ? (ht = i) : ht.push.apply(ht, i)));
              }
              s = m;
            }
            if (((i = !1), s !== 2)) continue;
          }
        }
        if (s === 1) {
          (Dl(e, 0), Ca(e, t, 0, !0));
          break;
        }
        e: {
          switch (((n = e), (i = s), i)) {
            case 0:
            case 1:
              throw Error(u(345));
            case 4:
              if ((t & 4194048) !== t) break;
            case 6:
              Ca(n, t, At, !Ea);
              break e;
            case 2:
              ht = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(u(329));
          }
          if ((t & 62914560) === t && ((s = Jc + 300 - zt()), 10 < s)) {
            if ((Ca(n, t, At, !Ea), es(n, 0, !0) !== 0)) break e;
            n.timeoutHandle = jf(
              Xd.bind(null, n, a, ht, Ys, Ic, t, At, $a, Al, Ea, i, 2, -0, 0),
              s,
            );
            break e;
          }
          Xd(n, a, ht, Ys, Ic, t, At, $a, Al, Ea, i, 0, -0, 0);
        }
      }
      break;
    } while (!0);
    Wt(e);
  }
  function Xd(e, t, a, n, s, i, m, v, E, W, I, te, Y, Q) {
    if (
      ((e.timeoutHandle = -1),
      (te = t.subtreeFlags),
      (te & 8192 || (te & 16785408) === 16785408) &&
        ((Dn = { stylesheets: null, count: 0, unsuspend: Yp }),
        Hd(t),
        (te = Gp()),
        te !== null))
    ) {
      ((e.cancelPendingCommit = te(
        ef.bind(null, e, t, i, a, n, s, m, v, E, I, 1, Y, Q),
      )),
        Ca(e, i, m, !W));
      return;
    }
    ef(e, t, i, a, n, s, m, v, E);
  }
  function rp(e) {
    for (var t = e; ;) {
      var a = t.tag;
      if (
        (a === 0 || a === 11 || a === 15) &&
        t.flags & 16384 &&
        ((a = t.updateQueue), a !== null && ((a = a.stores), a !== null))
      )
        for (var n = 0; n < a.length; n++) {
          var s = a[n],
            i = s.getSnapshot;
          s = s.value;
          try {
            if (!vt(i(), s)) return !1;
          } catch {
            return !1;
          }
        }
      if (((a = t.child), t.subtreeFlags & 16384 && a !== null))
        ((a.return = t), (t = a));
      else {
        if (t === e) break;
        for (; t.sibling === null;) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        ((t.sibling.return = t.return), (t = t.sibling));
      }
    }
    return !0;
  }
  function Ca(e, t, a, n) {
    ((t &= ~$c),
      (t &= ~$a),
      (e.suspendedLanes |= t),
      (e.pingedLanes &= ~t),
      n && (e.warmLanes |= t),
      (n = e.expirationTimes));
    for (var s = t; 0 < s;) {
      var i = 31 - gt(s),
        m = 1 << i;
      ((n[i] = -1), (s &= ~m));
    }
    a !== 0 && lo(e, a, t);
  }
  function Qs() {
    return (Ce & 6) === 0 ? (Cn(0), !1) : !0;
  }
  function lr() {
    if (je !== null) {
      if (Oe === 0) var e = je.return;
      else ((e = je), (Zt = Ga = null), xc(e), (Tl = null), (yn = 0), (e = je));
      for (; e !== null;) (Td(e.alternate, e), (e = e.return));
      je = null;
    }
  }
  function Dl(e, t) {
    var a = e.timeoutHandle;
    (a !== -1 && ((e.timeoutHandle = -1), Tp(a)),
      (a = e.cancelPendingCommit),
      a !== null && ((e.cancelPendingCommit = null), a()),
      lr(),
      (De = e),
      (je = a = Xt(e.current, null)),
      (Ee = t),
      (Oe = 0),
      (Nt = null),
      (Ea = !1),
      (_l = Yl(e, t)),
      (Zc = !1),
      (Al = At = $c = $a = wa = He = 0),
      (ht = Tn = null),
      (Ic = !1),
      (t & 8) !== 0 && (t |= t & 32));
    var n = e.entangledLanes;
    if (n !== 0)
      for (e = e.entanglements, n &= t; 0 < n;) {
        var s = 31 - gt(n),
          i = 1 << s;
        ((t |= e[s]), (n &= ~i));
      }
    return ((na = t), fs(), a);
  }
  function Vd(e, t) {
    ((xe = null),
      (H.H = As),
      t === on || t === Ns
        ? ((t = du()), (Oe = 3))
        : t === ru
          ? ((t = du()), (Oe = 4))
          : (Oe =
              t === fd
                ? 8
                : t !== null &&
                    typeof t == "object" &&
                    typeof t.then == "function"
                  ? 6
                  : 1),
      (Nt = t),
      je === null && ((He = 1), Bs(e, Tt(t, e.current))));
  }
  function Kd() {
    var e = H.H;
    return ((H.H = As), e === null ? As : e);
  }
  function Zd() {
    var e = H.A;
    return ((H.A = ip), e);
  }
  function nr() {
    ((He = 4),
      Ea || ((Ee & 4194048) !== Ee && _t.current !== null) || (_l = !0),
      ((wa & 134217727) === 0 && ($a & 134217727) === 0) ||
        De === null ||
        Ca(De, Ee, At, !1));
  }
  function sr(e, t, a) {
    var n = Ce;
    Ce |= 2;
    var s = Kd(),
      i = Zd();
    ((De !== e || Ee !== t) && ((Ys = null), Dl(e, t)), (t = !1));
    var m = He;
    e: do
      try {
        if (Oe !== 0 && je !== null) {
          var v = je,
            E = Nt;
          switch (Oe) {
            case 8:
              (lr(), (m = 6));
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              _t.current === null && (t = !0);
              var W = Oe;
              if (((Oe = 0), (Nt = null), kl(e, v, E, W), a && _l)) {
                m = 0;
                break e;
              }
              break;
            default:
              ((W = Oe), (Oe = 0), (Nt = null), kl(e, v, E, W));
          }
        }
        (op(), (m = He));
        break;
      } catch (I) {
        Vd(e, I);
      }
    while (!0);
    return (
      t && e.shellSuspendCounter++,
      (Zt = Ga = null),
      (Ce = n),
      (H.H = s),
      (H.A = i),
      je === null && ((De = null), (Ee = 0), fs()),
      m
    );
  }
  function op() {
    for (; je !== null;) $d(je);
  }
  function up(e, t) {
    var a = Ce;
    Ce |= 2;
    var n = Kd(),
      s = Zd();
    De !== e || Ee !== t
      ? ((Ys = null), (Ws = zt() + 500), Dl(e, t))
      : (_l = Yl(e, t));
    e: do
      try {
        if (Oe !== 0 && je !== null) {
          t = je;
          var i = Nt;
          t: switch (Oe) {
            case 1:
              ((Oe = 0), (Nt = null), kl(e, t, i, 1));
              break;
            case 2:
            case 9:
              if (ou(i)) {
                ((Oe = 0), (Nt = null), Id(t));
                break;
              }
              ((t = function () {
                ((Oe !== 2 && Oe !== 9) || De !== e || (Oe = 7), Wt(e));
              }),
                i.then(t, t));
              break e;
            case 3:
              Oe = 7;
              break e;
            case 4:
              Oe = 5;
              break e;
            case 7:
              ou(i)
                ? ((Oe = 0), (Nt = null), Id(t))
                : ((Oe = 0), (Nt = null), kl(e, t, i, 7));
              break;
            case 5:
              var m = null;
              switch (je.tag) {
                case 26:
                  m = je.memoizedState;
                case 5:
                case 27:
                  var v = je;
                  if (!m || Df(m)) {
                    ((Oe = 0), (Nt = null));
                    var E = v.sibling;
                    if (E !== null) je = E;
                    else {
                      var W = v.return;
                      W !== null ? ((je = W), Gs(W)) : (je = null);
                    }
                    break t;
                  }
              }
              ((Oe = 0), (Nt = null), kl(e, t, i, 5));
              break;
            case 6:
              ((Oe = 0), (Nt = null), kl(e, t, i, 6));
              break;
            case 8:
              (lr(), (He = 6));
              break e;
            default:
              throw Error(u(462));
          }
        }
        dp();
        break;
      } catch (I) {
        Vd(e, I);
      }
    while (!0);
    return (
      (Zt = Ga = null),
      (H.H = n),
      (H.A = s),
      (Ce = a),
      je !== null ? 0 : ((De = null), (Ee = 0), fs(), He)
    );
  }
  function dp() {
    for (; je !== null && !Mm();) $d(je);
  }
  function $d(e) {
    var t = Ed(e.alternate, e, na);
    ((e.memoizedProps = e.pendingProps), t === null ? Gs(e) : (je = t));
  }
  function Id(e) {
    var t = e,
      a = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = yd(a, t, t.pendingProps, t.type, void 0, Ee);
        break;
      case 11:
        t = yd(a, t, t.pendingProps, t.type.render, t.ref, Ee);
        break;
      case 5:
        xc(t);
      default:
        (Td(a, t), (t = je = Jo(t, na)), (t = Ed(a, t, na)));
    }
    ((e.memoizedProps = e.pendingProps), t === null ? Gs(e) : (je = t));
  }
  function kl(e, t, a, n) {
    ((Zt = Ga = null), xc(t), (Tl = null), (yn = 0));
    var s = t.return;
    try {
      if (ep(e, s, t, a, Ee)) {
        ((He = 1), Bs(e, Tt(a, e.current)), (je = null));
        return;
      }
    } catch (i) {
      if (s !== null) throw ((je = s), i);
      ((He = 1), Bs(e, Tt(a, e.current)), (je = null));
      return;
    }
    t.flags & 32768
      ? (Re || n === 1
          ? (e = !0)
          : _l || (Ee & 536870912) !== 0
            ? (e = !1)
            : ((Ea = e = !0),
              (n === 2 || n === 9 || n === 3 || n === 6) &&
                ((n = _t.current),
                n !== null && n.tag === 13 && (n.flags |= 16384))),
        Jd(t, e))
      : Gs(t);
  }
  function Gs(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        Jd(t, Ea);
        return;
      }
      e = t.return;
      var a = ap(t.alternate, t, na);
      if (a !== null) {
        je = a;
        return;
      }
      if (((t = t.sibling), t !== null)) {
        je = t;
        return;
      }
      je = t = e;
    } while (t !== null);
    He === 0 && (He = 5);
  }
  function Jd(e, t) {
    do {
      var a = lp(e.alternate, e);
      if (a !== null) {
        ((a.flags &= 32767), (je = a));
        return;
      }
      if (
        ((a = e.return),
        a !== null &&
          ((a.flags |= 32768), (a.subtreeFlags = 0), (a.deletions = null)),
        !t && ((e = e.sibling), e !== null))
      ) {
        je = e;
        return;
      }
      je = e = a;
    } while (e !== null);
    ((He = 6), (je = null));
  }
  function ef(e, t, a, n, s, i, m, v, E) {
    e.cancelPendingCommit = null;
    do Ps();
    while (Je !== 0);
    if ((Ce & 6) !== 0) throw Error(u(327));
    if (t !== null) {
      if (t === e.current) throw Error(u(177));
      if (
        ((i = t.lanes | t.childLanes),
        (i |= Ki),
        Ym(e, a, i, m, v, E),
        e === De && ((je = De = null), (Ee = 0)),
        (Ll = t),
        (Ra = e),
        (Ml = a),
        (er = i),
        (tr = s),
        (Qd = n),
        (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0
          ? ((e.callbackNode = null),
            (e.callbackPriority = 0),
            pp($n, function () {
              return (sf(), null);
            }))
          : ((e.callbackNode = null), (e.callbackPriority = 0)),
        (n = (t.flags & 13878) !== 0),
        (t.subtreeFlags & 13878) !== 0 || n)
      ) {
        ((n = H.T), (H.T = null), (s = le.p), (le.p = 2), (m = Ce), (Ce |= 4));
        try {
          np(e, t, a);
        } finally {
          ((Ce = m), (le.p = s), (H.T = n));
        }
      }
      ((Je = 1), tf(), af(), lf());
    }
  }
  function tf() {
    if (Je === 1) {
      Je = 0;
      var e = Ra,
        t = Ll,
        a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        ((a = H.T), (H.T = null));
        var n = le.p;
        le.p = 2;
        var s = Ce;
        Ce |= 4;
        try {
          zd(t, e);
          var i = vr,
            m = Yo(e.containerInfo),
            v = i.focusedElem,
            E = i.selectionRange;
          if (
            m !== v &&
            v &&
            v.ownerDocument &&
            Wo(v.ownerDocument.documentElement, v)
          ) {
            if (E !== null && Qi(v)) {
              var W = E.start,
                I = E.end;
              if ((I === void 0 && (I = W), "selectionStart" in v))
                ((v.selectionStart = W),
                  (v.selectionEnd = Math.min(I, v.value.length)));
              else {
                var te = v.ownerDocument || document,
                  Y = (te && te.defaultView) || window;
                if (Y.getSelection) {
                  var Q = Y.getSelection(),
                    ve = v.textContent.length,
                    pe = Math.min(E.start, ve),
                    Le = E.end === void 0 ? pe : Math.min(E.end, ve);
                  !Q.extend && pe > Le && ((m = Le), (Le = pe), (pe = m));
                  var B = qo(v, pe),
                    O = qo(v, Le);
                  if (
                    B &&
                    O &&
                    (Q.rangeCount !== 1 ||
                      Q.anchorNode !== B.node ||
                      Q.anchorOffset !== B.offset ||
                      Q.focusNode !== O.node ||
                      Q.focusOffset !== O.offset)
                  ) {
                    var q = te.createRange();
                    (q.setStart(B.node, B.offset),
                      Q.removeAllRanges(),
                      pe > Le
                        ? (Q.addRange(q), Q.extend(O.node, O.offset))
                        : (q.setEnd(O.node, O.offset), Q.addRange(q)));
                  }
                }
              }
            }
            for (te = [], Q = v; (Q = Q.parentNode);)
              Q.nodeType === 1 &&
                te.push({ element: Q, left: Q.scrollLeft, top: Q.scrollTop });
            for (
              typeof v.focus == "function" && v.focus(), v = 0;
              v < te.length;
              v++
            ) {
              var ee = te[v];
              ((ee.element.scrollLeft = ee.left),
                (ee.element.scrollTop = ee.top));
            }
          }
          ((ni = !!gr), (vr = gr = null));
        } finally {
          ((Ce = s), (le.p = n), (H.T = a));
        }
      }
      ((e.current = t), (Je = 2));
    }
  }
  function af() {
    if (Je === 2) {
      Je = 0;
      var e = Ra,
        t = Ll,
        a = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || a) {
        ((a = H.T), (H.T = null));
        var n = le.p;
        le.p = 2;
        var s = Ce;
        Ce |= 4;
        try {
          Md(e, t.alternate, t);
        } finally {
          ((Ce = s), (le.p = n), (H.T = a));
        }
      }
      Je = 3;
    }
  }
  function lf() {
    if (Je === 4 || Je === 3) {
      ((Je = 0), Dm());
      var e = Ra,
        t = Ll,
        a = Ml,
        n = Qd;
      (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0
        ? (Je = 5)
        : ((Je = 0), (Ll = Ra = null), nf(e, e.pendingLanes));
      var s = e.pendingLanes;
      if (
        (s === 0 && (Ta = null),
        Si(a),
        (t = t.stateNode),
        pt && typeof pt.onCommitFiberRoot == "function")
      )
        try {
          pt.onCommitFiberRoot(Wl, t, void 0, (t.current.flags & 128) === 128);
        } catch {}
      if (n !== null) {
        ((t = H.T), (s = le.p), (le.p = 2), (H.T = null));
        try {
          for (var i = e.onRecoverableError, m = 0; m < n.length; m++) {
            var v = n[m];
            i(v.value, { componentStack: v.stack });
          }
        } finally {
          ((H.T = t), (le.p = s));
        }
      }
      ((Ml & 3) !== 0 && Ps(),
        Wt(e),
        (s = e.pendingLanes),
        (a & 4194090) !== 0 && (s & 42) !== 0
          ? e === ar
            ? Rn++
            : ((Rn = 0), (ar = e))
          : (Rn = 0),
        Cn(0));
    }
  }
  function nf(e, t) {
    (e.pooledCacheLanes &= t) === 0 &&
      ((t = e.pooledCache), t != null && ((e.pooledCache = null), cn(t)));
  }
  function Ps(e) {
    return (tf(), af(), lf(), sf());
  }
  function sf() {
    if (Je !== 5) return !1;
    var e = Ra,
      t = er;
    er = 0;
    var a = Si(Ml),
      n = H.T,
      s = le.p;
    try {
      ((le.p = 32 > a ? 32 : a), (H.T = null), (a = tr), (tr = null));
      var i = Ra,
        m = Ml;
      if (((Je = 0), (Ll = Ra = null), (Ml = 0), (Ce & 6) !== 0))
        throw Error(u(331));
      var v = Ce;
      if (
        ((Ce |= 4),
        Wd(i.current),
        Ud(i, i.current, m, a),
        (Ce = v),
        Cn(0, !1),
        pt && typeof pt.onPostCommitFiberRoot == "function")
      )
        try {
          pt.onPostCommitFiberRoot(Wl, i);
        } catch {}
      return !0;
    } finally {
      ((le.p = s), (H.T = n), nf(e, t));
    }
  }
  function cf(e, t, a) {
    ((t = Tt(a, t)),
      (t = Dc(e.stateNode, t, 2)),
      (e = va(e, t, 2)),
      e !== null && (Ql(e, 2), Wt(e)));
  }
  function Me(e, t, a) {
    if (e.tag === 3) cf(e, e, a);
    else
      for (; t !== null;) {
        if (t.tag === 3) {
          cf(t, e, a);
          break;
        } else if (t.tag === 1) {
          var n = t.stateNode;
          if (
            typeof t.type.getDerivedStateFromError == "function" ||
            (typeof n.componentDidCatch == "function" &&
              (Ta === null || !Ta.has(n)))
          ) {
            ((e = Tt(a, e)),
              (a = ud(2)),
              (n = va(t, a, 2)),
              n !== null && (dd(a, n, t, e), Ql(n, 2), Wt(n)));
            break;
          }
        }
        t = t.return;
      }
  }
  function ir(e, t, a) {
    var n = e.pingCache;
    if (n === null) {
      n = e.pingCache = new cp();
      var s = new Set();
      n.set(t, s);
    } else ((s = n.get(t)), s === void 0 && ((s = new Set()), n.set(t, s)));
    s.has(a) ||
      ((Zc = !0), s.add(a), (e = fp.bind(null, e, t, a)), t.then(e, e));
  }
  function fp(e, t, a) {
    var n = e.pingCache;
    (n !== null && n.delete(t),
      (e.pingedLanes |= e.suspendedLanes & a),
      (e.warmLanes &= ~a),
      De === e &&
        (Ee & a) === a &&
        (He === 4 || (He === 3 && (Ee & 62914560) === Ee && 300 > zt() - Jc)
          ? (Ce & 2) === 0 && Dl(e, 0)
          : ($c |= a),
        Al === Ee && (Al = 0)),
      Wt(e));
  }
  function rf(e, t) {
    (t === 0 && (t = ao()), (e = gl(e, t)), e !== null && (Ql(e, t), Wt(e)));
  }
  function mp(e) {
    var t = e.memoizedState,
      a = 0;
    (t !== null && (a = t.retryLane), rf(e, a));
  }
  function hp(e, t) {
    var a = 0;
    switch (e.tag) {
      case 13:
        var n = e.stateNode,
          s = e.memoizedState;
        s !== null && (a = s.retryLane);
        break;
      case 19:
        n = e.stateNode;
        break;
      case 22:
        n = e.stateNode._retryCache;
        break;
      default:
        throw Error(u(314));
    }
    (n !== null && n.delete(t), rf(e, a));
  }
  function pp(e, t) {
    return ua(e, t);
  }
  var Xs = null,
    Bl = null,
    cr = !1,
    Vs = !1,
    rr = !1,
    Ia = 0;
  function Wt(e) {
    (e !== Bl &&
      e.next === null &&
      (Bl === null ? (Xs = Bl = e) : (Bl = Bl.next = e)),
      (Vs = !0),
      cr || ((cr = !0), vp()));
  }
  function Cn(e, t) {
    if (!rr && Vs) {
      rr = !0;
      do
        for (var a = !1, n = Xs; n !== null;) {
          if (e !== 0) {
            var s = n.pendingLanes;
            if (s === 0) var i = 0;
            else {
              var m = n.suspendedLanes,
                v = n.pingedLanes;
              ((i = (1 << (31 - gt(42 | e) + 1)) - 1),
                (i &= s & ~(m & ~v)),
                (i = i & 201326741 ? (i & 201326741) | 1 : i ? i | 2 : 0));
            }
            i !== 0 && ((a = !0), ff(n, i));
          } else
            ((i = Ee),
              (i = es(
                n,
                n === De ? i : 0,
                n.cancelPendingCommit !== null || n.timeoutHandle !== -1,
              )),
              (i & 3) === 0 || Yl(n, i) || ((a = !0), ff(n, i)));
          n = n.next;
        }
      while (a);
      rr = !1;
    }
  }
  function gp() {
    of();
  }
  function of() {
    Vs = cr = !1;
    var e = 0;
    Ia !== 0 && (wp() && (e = Ia), (Ia = 0));
    for (var t = zt(), a = null, n = Xs; n !== null;) {
      var s = n.next,
        i = uf(n, t);
      (i === 0
        ? ((n.next = null),
          a === null ? (Xs = s) : (a.next = s),
          s === null && (Bl = a))
        : ((a = n), (e !== 0 || (i & 3) !== 0) && (Vs = !0)),
        (n = s));
    }
    Cn(e);
  }
  function uf(e, t) {
    for (
      var a = e.suspendedLanes,
        n = e.pingedLanes,
        s = e.expirationTimes,
        i = e.pendingLanes & -62914561;
      0 < i;
    ) {
      var m = 31 - gt(i),
        v = 1 << m,
        E = s[m];
      (E === -1
        ? ((v & a) === 0 || (v & n) !== 0) && (s[m] = Wm(v, t))
        : E <= t && (e.expiredLanes |= v),
        (i &= ~v));
    }
    if (
      ((t = De),
      (a = Ee),
      (a = es(
        e,
        e === t ? a : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
      )),
      (n = e.callbackNode),
      a === 0 ||
        (e === t && (Oe === 2 || Oe === 9)) ||
        e.cancelPendingCommit !== null)
    )
      return (
        n !== null && n !== null && xi(n),
        (e.callbackNode = null),
        (e.callbackPriority = 0)
      );
    if ((a & 3) === 0 || Yl(e, a)) {
      if (((t = a & -a), t === e.callbackPriority)) return t;
      switch ((n !== null && xi(n), Si(a))) {
        case 2:
        case 8:
          a = Jr;
          break;
        case 32:
          a = $n;
          break;
        case 268435456:
          a = eo;
          break;
        default:
          a = $n;
      }
      return (
        (n = df.bind(null, e)),
        (a = ua(a, n)),
        (e.callbackPriority = t),
        (e.callbackNode = a),
        t
      );
    }
    return (
      n !== null && n !== null && xi(n),
      (e.callbackPriority = 2),
      (e.callbackNode = null),
      2
    );
  }
  function df(e, t) {
    if (Je !== 0 && Je !== 5)
      return ((e.callbackNode = null), (e.callbackPriority = 0), null);
    var a = e.callbackNode;
    if (Ps() && e.callbackNode !== a) return null;
    var n = Ee;
    return (
      (n = es(
        e,
        e === De ? n : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
      )),
      n === 0
        ? null
        : (Pd(e, n, t),
          uf(e, zt()),
          e.callbackNode != null && e.callbackNode === a
            ? df.bind(null, e)
            : null)
    );
  }
  function ff(e, t) {
    if (Ps()) return null;
    Pd(e, t, !0);
  }
  function vp() {
    Rp(function () {
      (Ce & 6) !== 0 ? ua(Ir, gp) : of();
    });
  }
  function or() {
    return (Ia === 0 && (Ia = to()), Ia);
  }
  function mf(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean"
      ? null
      : typeof e == "function"
        ? e
        : ss("" + e);
  }
  function hf(e, t) {
    var a = t.ownerDocument.createElement("input");
    return (
      (a.name = t.name),
      (a.value = t.value),
      e.id && a.setAttribute("form", e.id),
      t.parentNode.insertBefore(a, t),
      (e = new FormData(e)),
      a.parentNode.removeChild(a),
      e
    );
  }
  function yp(e, t, a, n, s) {
    if (t === "submit" && a && a.stateNode === s) {
      var i = mf((s[ut] || null).action),
        m = n.submitter;
      m &&
        ((t = (t = m[ut] || null)
          ? mf(t.formAction)
          : m.getAttribute("formAction")),
        t !== null && ((i = t), (m = null)));
      var v = new os("action", "action", null, n, s);
      e.push({
        event: v,
        listeners: [
          {
            instance: null,
            listener: function () {
              if (n.defaultPrevented) {
                if (Ia !== 0) {
                  var E = m ? hf(s, m) : new FormData(s);
                  Oc(
                    a,
                    { pending: !0, data: E, method: s.method, action: i },
                    null,
                    E,
                  );
                }
              } else
                typeof i == "function" &&
                  (v.preventDefault(),
                  (E = m ? hf(s, m) : new FormData(s)),
                  Oc(
                    a,
                    { pending: !0, data: E, method: s.method, action: i },
                    i,
                    E,
                  ));
            },
            currentTarget: s,
          },
        ],
      });
    }
  }
  for (var ur = 0; ur < Vi.length; ur++) {
    var dr = Vi[ur],
      bp = dr.toLowerCase(),
      xp = dr[0].toUpperCase() + dr.slice(1);
    Mt(bp, "on" + xp);
  }
  (Mt(Po, "onAnimationEnd"),
    Mt(Xo, "onAnimationIteration"),
    Mt(Vo, "onAnimationStart"),
    Mt("dblclick", "onDoubleClick"),
    Mt("focusin", "onFocus"),
    Mt("focusout", "onBlur"),
    Mt(zh, "onTransitionRun"),
    Mt(Fh, "onTransitionStart"),
    Mt(Uh, "onTransitionCancel"),
    Mt(Ko, "onTransitionEnd"),
    il("onMouseEnter", ["mouseout", "mouseover"]),
    il("onMouseLeave", ["mouseout", "mouseover"]),
    il("onPointerEnter", ["pointerout", "pointerover"]),
    il("onPointerLeave", ["pointerout", "pointerover"]),
    Ba(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    ),
    Ba(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    ),
    Ba("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    Ba(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    ),
    Ba(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    ),
    Ba(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    ));
  var On =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " ",
      ),
    Np = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle"
        .split(" ")
        .concat(On),
    );
  function pf(e, t) {
    t = (t & 4) !== 0;
    for (var a = 0; a < e.length; a++) {
      var n = e[a],
        s = n.event;
      n = n.listeners;
      e: {
        var i = void 0;
        if (t)
          for (var m = n.length - 1; 0 <= m; m--) {
            var v = n[m],
              E = v.instance,
              W = v.currentTarget;
            if (((v = v.listener), E !== i && s.isPropagationStopped()))
              break e;
            ((i = v), (s.currentTarget = W));
            try {
              i(s);
            } catch (I) {
              ks(I);
            }
            ((s.currentTarget = null), (i = E));
          }
        else
          for (m = 0; m < n.length; m++) {
            if (
              ((v = n[m]),
              (E = v.instance),
              (W = v.currentTarget),
              (v = v.listener),
              E !== i && s.isPropagationStopped())
            )
              break e;
            ((i = v), (s.currentTarget = W));
            try {
              i(s);
            } catch (I) {
              ks(I);
            }
            ((s.currentTarget = null), (i = E));
          }
      }
    }
  }
  function Se(e, t) {
    var a = t[Ei];
    a === void 0 && (a = t[Ei] = new Set());
    var n = e + "__bubble";
    a.has(n) || (gf(t, e, 2, !1), a.add(n));
  }
  function fr(e, t, a) {
    var n = 0;
    (t && (n |= 4), gf(a, e, n, t));
  }
  var Ks = "_reactListening" + Math.random().toString(36).slice(2);
  function mr(e) {
    if (!e[Ks]) {
      ((e[Ks] = !0),
        co.forEach(function (a) {
          a !== "selectionchange" && (Np.has(a) || fr(a, !1, e), fr(a, !0, e));
        }));
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Ks] || ((t[Ks] = !0), fr("selectionchange", !1, t));
    }
  }
  function gf(e, t, a, n) {
    switch (Hf(t)) {
      case 2:
        var s = Vp;
        break;
      case 8:
        s = Kp;
        break;
      default:
        s = Rr;
    }
    ((a = s.bind(null, t, a, e)),
      (s = void 0),
      !ki ||
        (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
        (s = !0),
      n
        ? s !== void 0
          ? e.addEventListener(t, a, { capture: !0, passive: s })
          : e.addEventListener(t, a, !0)
        : s !== void 0
          ? e.addEventListener(t, a, { passive: s })
          : e.addEventListener(t, a, !1));
  }
  function hr(e, t, a, n, s) {
    var i = n;
    if ((t & 1) === 0 && (t & 2) === 0 && n !== null)
      e: for (;;) {
        if (n === null) return;
        var m = n.tag;
        if (m === 3 || m === 4) {
          var v = n.stateNode.containerInfo;
          if (v === s) break;
          if (m === 4)
            for (m = n.return; m !== null;) {
              var E = m.tag;
              if ((E === 3 || E === 4) && m.stateNode.containerInfo === s)
                return;
              m = m.return;
            }
          for (; v !== null;) {
            if (((m = ll(v)), m === null)) return;
            if (((E = m.tag), E === 5 || E === 6 || E === 26 || E === 27)) {
              n = i = m;
              continue e;
            }
            v = v.parentNode;
          }
        }
        n = n.return;
      }
    jo(function () {
      var W = i,
        I = Mi(a),
        te = [];
      e: {
        var Y = Zo.get(e);
        if (Y !== void 0) {
          var Q = os,
            ve = e;
          switch (e) {
            case "keypress":
              if (cs(a) === 0) break e;
            case "keydown":
            case "keyup":
              Q = ph;
              break;
            case "focusin":
              ((ve = "focus"), (Q = Ui));
              break;
            case "focusout":
              ((ve = "blur"), (Q = Ui));
              break;
            case "beforeblur":
            case "afterblur":
              Q = Ui;
              break;
            case "click":
              if (a.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              Q = wo;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              Q = lh;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              Q = yh;
              break;
            case Po:
            case Xo:
            case Vo:
              Q = ih;
              break;
            case Ko:
              Q = xh;
              break;
            case "scroll":
            case "scrollend":
              Q = th;
              break;
            case "wheel":
              Q = jh;
              break;
            case "copy":
            case "cut":
            case "paste":
              Q = rh;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              Q = Ro;
              break;
            case "toggle":
            case "beforetoggle":
              Q = Eh;
          }
          var pe = (t & 4) !== 0,
            Le = !pe && (e === "scroll" || e === "scrollend"),
            B = pe ? (Y !== null ? Y + "Capture" : null) : Y;
          pe = [];
          for (var O = W, q; O !== null;) {
            var ee = O;
            if (
              ((q = ee.stateNode),
              (ee = ee.tag),
              (ee !== 5 && ee !== 26 && ee !== 27) ||
                q === null ||
                B === null ||
                ((ee = Xl(O, B)), ee != null && pe.push(_n(O, ee, q))),
              Le)
            )
              break;
            O = O.return;
          }
          0 < pe.length &&
            ((Y = new Q(Y, ve, null, a, I)),
            te.push({ event: Y, listeners: pe }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (
            ((Y = e === "mouseover" || e === "pointerover"),
            (Q = e === "mouseout" || e === "pointerout"),
            Y &&
              a !== Li &&
              (ve = a.relatedTarget || a.fromElement) &&
              (ll(ve) || ve[al]))
          )
            break e;
          if (
            (Q || Y) &&
            ((Y =
              I.window === I
                ? I
                : (Y = I.ownerDocument)
                  ? Y.defaultView || Y.parentWindow
                  : window),
            Q
              ? ((ve = a.relatedTarget || a.toElement),
                (Q = W),
                (ve = ve ? ll(ve) : null),
                ve !== null &&
                  ((Le = b(ve)),
                  (pe = ve.tag),
                  ve !== Le || (pe !== 5 && pe !== 27 && pe !== 6)) &&
                  (ve = null))
              : ((Q = null), (ve = W)),
            Q !== ve)
          ) {
            if (
              ((pe = wo),
              (ee = "onMouseLeave"),
              (B = "onMouseEnter"),
              (O = "mouse"),
              (e === "pointerout" || e === "pointerover") &&
                ((pe = Ro),
                (ee = "onPointerLeave"),
                (B = "onPointerEnter"),
                (O = "pointer")),
              (Le = Q == null ? Y : Pl(Q)),
              (q = ve == null ? Y : Pl(ve)),
              (Y = new pe(ee, O + "leave", Q, a, I)),
              (Y.target = Le),
              (Y.relatedTarget = q),
              (ee = null),
              ll(I) === W &&
                ((pe = new pe(B, O + "enter", ve, a, I)),
                (pe.target = q),
                (pe.relatedTarget = Le),
                (ee = pe)),
              (Le = ee),
              Q && ve)
            )
              t: {
                for (pe = Q, B = ve, O = 0, q = pe; q; q = zl(q)) O++;
                for (q = 0, ee = B; ee; ee = zl(ee)) q++;
                for (; 0 < O - q;) ((pe = zl(pe)), O--);
                for (; 0 < q - O;) ((B = zl(B)), q--);
                for (; O--;) {
                  if (pe === B || (B !== null && pe === B.alternate)) break t;
                  ((pe = zl(pe)), (B = zl(B)));
                }
                pe = null;
              }
            else pe = null;
            (Q !== null && vf(te, Y, Q, pe, !1),
              ve !== null && Le !== null && vf(te, Le, ve, pe, !0));
          }
        }
        e: {
          if (
            ((Y = W ? Pl(W) : window),
            (Q = Y.nodeName && Y.nodeName.toLowerCase()),
            Q === "select" || (Q === "input" && Y.type === "file"))
          )
            var re = ko;
          else if (Mo(Y))
            if (Bo) re = Dh;
            else {
              re = Lh;
              var Ne = Ah;
            }
          else
            ((Q = Y.nodeName),
              !Q ||
              Q.toLowerCase() !== "input" ||
              (Y.type !== "checkbox" && Y.type !== "radio")
                ? W && Ai(W.elementType) && (re = ko)
                : (re = Mh));
          if (re && (re = re(e, W))) {
            Do(te, re, a, I);
            break e;
          }
          (Ne && Ne(e, Y, W),
            e === "focusout" &&
              W &&
              Y.type === "number" &&
              W.memoizedProps.value != null &&
              _i(Y, "number", Y.value));
        }
        switch (((Ne = W ? Pl(W) : window), e)) {
          case "focusin":
            (Mo(Ne) || Ne.contentEditable === "true") &&
              ((ml = Ne), (Gi = W), (tn = null));
            break;
          case "focusout":
            tn = Gi = ml = null;
            break;
          case "mousedown":
            Pi = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ((Pi = !1), Qo(te, a, I));
            break;
          case "selectionchange":
            if (Bh) break;
          case "keydown":
          case "keyup":
            Qo(te, a, I);
        }
        var fe;
        if (qi)
          e: {
            switch (e) {
              case "compositionstart":
                var ge = "onCompositionStart";
                break e;
              case "compositionend":
                ge = "onCompositionEnd";
                break e;
              case "compositionupdate":
                ge = "onCompositionUpdate";
                break e;
            }
            ge = void 0;
          }
        else
          fl
            ? Ao(e, a) && (ge = "onCompositionEnd")
            : e === "keydown" &&
              a.keyCode === 229 &&
              (ge = "onCompositionStart");
        (ge &&
          (Co &&
            a.locale !== "ko" &&
            (fl || ge !== "onCompositionStart"
              ? ge === "onCompositionEnd" && fl && (fe = So())
              : ((ma = I),
                (Bi = "value" in ma ? ma.value : ma.textContent),
                (fl = !0))),
          (Ne = Zs(W, ge)),
          0 < Ne.length &&
            ((ge = new To(ge, e, null, a, I)),
            te.push({ event: ge, listeners: Ne }),
            fe
              ? (ge.data = fe)
              : ((fe = Lo(a)), fe !== null && (ge.data = fe)))),
          (fe = Th ? Rh(e, a) : Ch(e, a)) &&
            ((ge = Zs(W, "onBeforeInput")),
            0 < ge.length &&
              ((Ne = new To("onBeforeInput", "beforeinput", null, a, I)),
              te.push({ event: Ne, listeners: ge }),
              (Ne.data = fe))),
          yp(te, e, W, a, I));
      }
      pf(te, t);
    });
  }
  function _n(e, t, a) {
    return { instance: e, listener: t, currentTarget: a };
  }
  function Zs(e, t) {
    for (var a = t + "Capture", n = []; e !== null;) {
      var s = e,
        i = s.stateNode;
      if (
        ((s = s.tag),
        (s !== 5 && s !== 26 && s !== 27) ||
          i === null ||
          ((s = Xl(e, a)),
          s != null && n.unshift(_n(e, s, i)),
          (s = Xl(e, t)),
          s != null && n.push(_n(e, s, i))),
        e.tag === 3)
      )
        return n;
      e = e.return;
    }
    return [];
  }
  function zl(e) {
    if (e === null) return null;
    do e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function vf(e, t, a, n, s) {
    for (var i = t._reactName, m = []; a !== null && a !== n;) {
      var v = a,
        E = v.alternate,
        W = v.stateNode;
      if (((v = v.tag), E !== null && E === n)) break;
      ((v !== 5 && v !== 26 && v !== 27) ||
        W === null ||
        ((E = W),
        s
          ? ((W = Xl(a, i)), W != null && m.unshift(_n(a, W, E)))
          : s || ((W = Xl(a, i)), W != null && m.push(_n(a, W, E)))),
        (a = a.return));
    }
    m.length !== 0 && e.push({ event: t, listeners: m });
  }
  var jp = /\r\n?/g,
    Sp = /\u0000|\uFFFD/g;
  function yf(e) {
    return (typeof e == "string" ? e : "" + e)
      .replace(
        jp,
        `
`,
      )
      .replace(Sp, "");
  }
  function bf(e, t) {
    return ((t = yf(t)), yf(e) === t);
  }
  function $s() {}
  function Ae(e, t, a, n, s, i) {
    switch (a) {
      case "children":
        typeof n == "string"
          ? t === "body" || (t === "textarea" && n === "") || ol(e, n)
          : (typeof n == "number" || typeof n == "bigint") &&
            t !== "body" &&
            ol(e, "" + n);
        break;
      case "className":
        as(e, "class", n);
        break;
      case "tabIndex":
        as(e, "tabindex", n);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        as(e, a, n);
        break;
      case "style":
        xo(e, n, i);
        break;
      case "data":
        if (t !== "object") {
          as(e, "data", n);
          break;
        }
      case "src":
      case "href":
        if (n === "" && (t !== "a" || a !== "href")) {
          e.removeAttribute(a);
          break;
        }
        if (
          n == null ||
          typeof n == "function" ||
          typeof n == "symbol" ||
          typeof n == "boolean"
        ) {
          e.removeAttribute(a);
          break;
        }
        ((n = ss("" + n)), e.setAttribute(a, n));
        break;
      case "action":
      case "formAction":
        if (typeof n == "function") {
          e.setAttribute(
            a,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')",
          );
          break;
        } else
          typeof i == "function" &&
            (a === "formAction"
              ? (t !== "input" && Ae(e, t, "name", s.name, s, null),
                Ae(e, t, "formEncType", s.formEncType, s, null),
                Ae(e, t, "formMethod", s.formMethod, s, null),
                Ae(e, t, "formTarget", s.formTarget, s, null))
              : (Ae(e, t, "encType", s.encType, s, null),
                Ae(e, t, "method", s.method, s, null),
                Ae(e, t, "target", s.target, s, null)));
        if (n == null || typeof n == "symbol" || typeof n == "boolean") {
          e.removeAttribute(a);
          break;
        }
        ((n = ss("" + n)), e.setAttribute(a, n));
        break;
      case "onClick":
        n != null && (e.onclick = $s);
        break;
      case "onScroll":
        n != null && Se("scroll", e);
        break;
      case "onScrollEnd":
        n != null && Se("scrollend", e);
        break;
      case "dangerouslySetInnerHTML":
        if (n != null) {
          if (typeof n != "object" || !("__html" in n)) throw Error(u(61));
          if (((a = n.__html), a != null)) {
            if (s.children != null) throw Error(u(60));
            e.innerHTML = a;
          }
        }
        break;
      case "multiple":
        e.multiple = n && typeof n != "function" && typeof n != "symbol";
        break;
      case "muted":
        e.muted = n && typeof n != "function" && typeof n != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (
          n == null ||
          typeof n == "function" ||
          typeof n == "boolean" ||
          typeof n == "symbol"
        ) {
          e.removeAttribute("xlink:href");
          break;
        }
        ((a = ss("" + n)),
          e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", a));
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        n != null && typeof n != "function" && typeof n != "symbol"
          ? e.setAttribute(a, "" + n)
          : e.removeAttribute(a);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        n && typeof n != "function" && typeof n != "symbol"
          ? e.setAttribute(a, "")
          : e.removeAttribute(a);
        break;
      case "capture":
      case "download":
        n === !0
          ? e.setAttribute(a, "")
          : n !== !1 &&
              n != null &&
              typeof n != "function" &&
              typeof n != "symbol"
            ? e.setAttribute(a, n)
            : e.removeAttribute(a);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        n != null &&
        typeof n != "function" &&
        typeof n != "symbol" &&
        !isNaN(n) &&
        1 <= n
          ? e.setAttribute(a, n)
          : e.removeAttribute(a);
        break;
      case "rowSpan":
      case "start":
        n == null || typeof n == "function" || typeof n == "symbol" || isNaN(n)
          ? e.removeAttribute(a)
          : e.setAttribute(a, n);
        break;
      case "popover":
        (Se("beforetoggle", e), Se("toggle", e), ts(e, "popover", n));
        break;
      case "xlinkActuate":
        Gt(e, "http://www.w3.org/1999/xlink", "xlink:actuate", n);
        break;
      case "xlinkArcrole":
        Gt(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", n);
        break;
      case "xlinkRole":
        Gt(e, "http://www.w3.org/1999/xlink", "xlink:role", n);
        break;
      case "xlinkShow":
        Gt(e, "http://www.w3.org/1999/xlink", "xlink:show", n);
        break;
      case "xlinkTitle":
        Gt(e, "http://www.w3.org/1999/xlink", "xlink:title", n);
        break;
      case "xlinkType":
        Gt(e, "http://www.w3.org/1999/xlink", "xlink:type", n);
        break;
      case "xmlBase":
        Gt(e, "http://www.w3.org/XML/1998/namespace", "xml:base", n);
        break;
      case "xmlLang":
        Gt(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", n);
        break;
      case "xmlSpace":
        Gt(e, "http://www.w3.org/XML/1998/namespace", "xml:space", n);
        break;
      case "is":
        ts(e, "is", n);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < a.length) ||
          (a[0] !== "o" && a[0] !== "O") ||
          (a[1] !== "n" && a[1] !== "N")) &&
          ((a = Jm.get(a) || a), ts(e, a, n));
    }
  }
  function pr(e, t, a, n, s, i) {
    switch (a) {
      case "style":
        xo(e, n, i);
        break;
      case "dangerouslySetInnerHTML":
        if (n != null) {
          if (typeof n != "object" || !("__html" in n)) throw Error(u(61));
          if (((a = n.__html), a != null)) {
            if (s.children != null) throw Error(u(60));
            e.innerHTML = a;
          }
        }
        break;
      case "children":
        typeof n == "string"
          ? ol(e, n)
          : (typeof n == "number" || typeof n == "bigint") && ol(e, "" + n);
        break;
      case "onScroll":
        n != null && Se("scroll", e);
        break;
      case "onScrollEnd":
        n != null && Se("scrollend", e);
        break;
      case "onClick":
        n != null && (e.onclick = $s);
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        if (!ro.hasOwnProperty(a))
          e: {
            if (
              a[0] === "o" &&
              a[1] === "n" &&
              ((s = a.endsWith("Capture")),
              (t = a.slice(2, s ? a.length - 7 : void 0)),
              (i = e[ut] || null),
              (i = i != null ? i[a] : null),
              typeof i == "function" && e.removeEventListener(t, i, s),
              typeof n == "function")
            ) {
              (typeof i != "function" &&
                i !== null &&
                (a in e
                  ? (e[a] = null)
                  : e.hasAttribute(a) && e.removeAttribute(a)),
                e.addEventListener(t, n, s));
              break e;
            }
            a in e
              ? (e[a] = n)
              : n === !0
                ? e.setAttribute(a, "")
                : ts(e, a, n);
          }
    }
  }
  function et(e, t, a) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        (Se("error", e), Se("load", e));
        var n = !1,
          s = !1,
          i;
        for (i in a)
          if (a.hasOwnProperty(i)) {
            var m = a[i];
            if (m != null)
              switch (i) {
                case "src":
                  n = !0;
                  break;
                case "srcSet":
                  s = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(u(137, t));
                default:
                  Ae(e, t, i, m, a, null);
              }
          }
        (s && Ae(e, t, "srcSet", a.srcSet, a, null),
          n && Ae(e, t, "src", a.src, a, null));
        return;
      case "input":
        Se("invalid", e);
        var v = (i = m = s = null),
          E = null,
          W = null;
        for (n in a)
          if (a.hasOwnProperty(n)) {
            var I = a[n];
            if (I != null)
              switch (n) {
                case "name":
                  s = I;
                  break;
                case "type":
                  m = I;
                  break;
                case "checked":
                  E = I;
                  break;
                case "defaultChecked":
                  W = I;
                  break;
                case "value":
                  i = I;
                  break;
                case "defaultValue":
                  v = I;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (I != null) throw Error(u(137, t));
                  break;
                default:
                  Ae(e, t, n, I, a, null);
              }
          }
        (go(e, i, v, E, W, m, s, !1), ls(e));
        return;
      case "select":
        (Se("invalid", e), (n = m = i = null));
        for (s in a)
          if (a.hasOwnProperty(s) && ((v = a[s]), v != null))
            switch (s) {
              case "value":
                i = v;
                break;
              case "defaultValue":
                m = v;
                break;
              case "multiple":
                n = v;
              default:
                Ae(e, t, s, v, a, null);
            }
        ((t = i),
          (a = m),
          (e.multiple = !!n),
          t != null ? rl(e, !!n, t, !1) : a != null && rl(e, !!n, a, !0));
        return;
      case "textarea":
        (Se("invalid", e), (i = s = n = null));
        for (m in a)
          if (a.hasOwnProperty(m) && ((v = a[m]), v != null))
            switch (m) {
              case "value":
                n = v;
                break;
              case "defaultValue":
                s = v;
                break;
              case "children":
                i = v;
                break;
              case "dangerouslySetInnerHTML":
                if (v != null) throw Error(u(91));
                break;
              default:
                Ae(e, t, m, v, a, null);
            }
        (yo(e, n, s, i), ls(e));
        return;
      case "option":
        for (E in a)
          if (a.hasOwnProperty(E) && ((n = a[E]), n != null))
            switch (E) {
              case "selected":
                e.selected =
                  n && typeof n != "function" && typeof n != "symbol";
                break;
              default:
                Ae(e, t, E, n, a, null);
            }
        return;
      case "dialog":
        (Se("beforetoggle", e),
          Se("toggle", e),
          Se("cancel", e),
          Se("close", e));
        break;
      case "iframe":
      case "object":
        Se("load", e);
        break;
      case "video":
      case "audio":
        for (n = 0; n < On.length; n++) Se(On[n], e);
        break;
      case "image":
        (Se("error", e), Se("load", e));
        break;
      case "details":
        Se("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        (Se("error", e), Se("load", e));
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (W in a)
          if (a.hasOwnProperty(W) && ((n = a[W]), n != null))
            switch (W) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(u(137, t));
              default:
                Ae(e, t, W, n, a, null);
            }
        return;
      default:
        if (Ai(t)) {
          for (I in a)
            a.hasOwnProperty(I) &&
              ((n = a[I]), n !== void 0 && pr(e, t, I, n, a, void 0));
          return;
        }
    }
    for (v in a)
      a.hasOwnProperty(v) && ((n = a[v]), n != null && Ae(e, t, v, n, a, null));
  }
  function Ep(e, t, a, n) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var s = null,
          i = null,
          m = null,
          v = null,
          E = null,
          W = null,
          I = null;
        for (Q in a) {
          var te = a[Q];
          if (a.hasOwnProperty(Q) && te != null)
            switch (Q) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                E = te;
              default:
                n.hasOwnProperty(Q) || Ae(e, t, Q, null, n, te);
            }
        }
        for (var Y in n) {
          var Q = n[Y];
          if (((te = a[Y]), n.hasOwnProperty(Y) && (Q != null || te != null)))
            switch (Y) {
              case "type":
                i = Q;
                break;
              case "name":
                s = Q;
                break;
              case "checked":
                W = Q;
                break;
              case "defaultChecked":
                I = Q;
                break;
              case "value":
                m = Q;
                break;
              case "defaultValue":
                v = Q;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (Q != null) throw Error(u(137, t));
                break;
              default:
                Q !== te && Ae(e, t, Y, Q, n, te);
            }
        }
        Oi(e, m, v, E, W, I, i, s);
        return;
      case "select":
        Q = m = v = Y = null;
        for (i in a)
          if (((E = a[i]), a.hasOwnProperty(i) && E != null))
            switch (i) {
              case "value":
                break;
              case "multiple":
                Q = E;
              default:
                n.hasOwnProperty(i) || Ae(e, t, i, null, n, E);
            }
        for (s in n)
          if (
            ((i = n[s]),
            (E = a[s]),
            n.hasOwnProperty(s) && (i != null || E != null))
          )
            switch (s) {
              case "value":
                Y = i;
                break;
              case "defaultValue":
                v = i;
                break;
              case "multiple":
                m = i;
              default:
                i !== E && Ae(e, t, s, i, n, E);
            }
        ((t = v),
          (a = m),
          (n = Q),
          Y != null
            ? rl(e, !!a, Y, !1)
            : !!n != !!a &&
              (t != null ? rl(e, !!a, t, !0) : rl(e, !!a, a ? [] : "", !1)));
        return;
      case "textarea":
        Q = Y = null;
        for (v in a)
          if (
            ((s = a[v]),
            a.hasOwnProperty(v) && s != null && !n.hasOwnProperty(v))
          )
            switch (v) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ae(e, t, v, null, n, s);
            }
        for (m in n)
          if (
            ((s = n[m]),
            (i = a[m]),
            n.hasOwnProperty(m) && (s != null || i != null))
          )
            switch (m) {
              case "value":
                Y = s;
                break;
              case "defaultValue":
                Q = s;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (s != null) throw Error(u(91));
                break;
              default:
                s !== i && Ae(e, t, m, s, n, i);
            }
        vo(e, Y, Q);
        return;
      case "option":
        for (var ve in a)
          if (
            ((Y = a[ve]),
            a.hasOwnProperty(ve) && Y != null && !n.hasOwnProperty(ve))
          )
            switch (ve) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Ae(e, t, ve, null, n, Y);
            }
        for (E in n)
          if (
            ((Y = n[E]),
            (Q = a[E]),
            n.hasOwnProperty(E) && Y !== Q && (Y != null || Q != null))
          )
            switch (E) {
              case "selected":
                e.selected =
                  Y && typeof Y != "function" && typeof Y != "symbol";
                break;
              default:
                Ae(e, t, E, Y, n, Q);
            }
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var pe in a)
          ((Y = a[pe]),
            a.hasOwnProperty(pe) &&
              Y != null &&
              !n.hasOwnProperty(pe) &&
              Ae(e, t, pe, null, n, Y));
        for (W in n)
          if (
            ((Y = n[W]),
            (Q = a[W]),
            n.hasOwnProperty(W) && Y !== Q && (Y != null || Q != null))
          )
            switch (W) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (Y != null) throw Error(u(137, t));
                break;
              default:
                Ae(e, t, W, Y, n, Q);
            }
        return;
      default:
        if (Ai(t)) {
          for (var Le in a)
            ((Y = a[Le]),
              a.hasOwnProperty(Le) &&
                Y !== void 0 &&
                !n.hasOwnProperty(Le) &&
                pr(e, t, Le, void 0, n, Y));
          for (I in n)
            ((Y = n[I]),
              (Q = a[I]),
              !n.hasOwnProperty(I) ||
                Y === Q ||
                (Y === void 0 && Q === void 0) ||
                pr(e, t, I, Y, n, Q));
          return;
        }
    }
    for (var B in a)
      ((Y = a[B]),
        a.hasOwnProperty(B) &&
          Y != null &&
          !n.hasOwnProperty(B) &&
          Ae(e, t, B, null, n, Y));
    for (te in n)
      ((Y = n[te]),
        (Q = a[te]),
        !n.hasOwnProperty(te) ||
          Y === Q ||
          (Y == null && Q == null) ||
          Ae(e, t, te, Y, n, Q));
  }
  var gr = null,
    vr = null;
  function Is(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function xf(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Nf(e, t) {
    if (e === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return e === 1 && t === "foreignObject" ? 0 : e;
  }
  function yr(e, t) {
    return (
      e === "textarea" ||
      e === "noscript" ||
      typeof t.children == "string" ||
      typeof t.children == "number" ||
      typeof t.children == "bigint" ||
      (typeof t.dangerouslySetInnerHTML == "object" &&
        t.dangerouslySetInnerHTML !== null &&
        t.dangerouslySetInnerHTML.__html != null)
    );
  }
  var br = null;
  function wp() {
    var e = window.event;
    return e && e.type === "popstate"
      ? e === br
        ? !1
        : ((br = e), !0)
      : ((br = null), !1);
  }
  var jf = typeof setTimeout == "function" ? setTimeout : void 0,
    Tp = typeof clearTimeout == "function" ? clearTimeout : void 0,
    Sf = typeof Promise == "function" ? Promise : void 0,
    Rp =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof Sf < "u"
          ? function (e) {
              return Sf.resolve(null).then(e).catch(Cp);
            }
          : jf;
  function Cp(e) {
    setTimeout(function () {
      throw e;
    });
  }
  function Oa(e) {
    return e === "head";
  }
  function Ef(e, t) {
    var a = t,
      n = 0,
      s = 0;
    do {
      var i = a.nextSibling;
      if ((e.removeChild(a), i && i.nodeType === 8))
        if (((a = i.data), a === "/$")) {
          if (0 < n && 8 > n) {
            a = n;
            var m = e.ownerDocument;
            if ((a & 1 && An(m.documentElement), a & 2 && An(m.body), a & 4))
              for (a = m.head, An(a), m = a.firstChild; m;) {
                var v = m.nextSibling,
                  E = m.nodeName;
                (m[Gl] ||
                  E === "SCRIPT" ||
                  E === "STYLE" ||
                  (E === "LINK" && m.rel.toLowerCase() === "stylesheet") ||
                  a.removeChild(m),
                  (m = v));
              }
          }
          if (s === 0) {
            (e.removeChild(i), Un(t));
            return;
          }
          s--;
        } else
          a === "$" || a === "$?" || a === "$!"
            ? s++
            : (n = a.charCodeAt(0) - 48);
      else n = 0;
      a = i;
    } while (a);
    Un(t);
  }
  function xr(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
      var a = t;
      switch (((t = t.nextSibling), a.nodeName)) {
        case "HTML":
        case "HEAD":
        case "BODY":
          (xr(a), wi(a));
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (a.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(a);
    }
  }
  function Op(e, t, a, n) {
    for (; e.nodeType === 1;) {
      var s = a;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!n && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
      } else if (n) {
        if (!e[Gl])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (
                ((i = e.getAttribute("rel")),
                i === "stylesheet" && e.hasAttribute("data-precedence"))
              )
                break;
              if (
                i !== s.rel ||
                e.getAttribute("href") !==
                  (s.href == null || s.href === "" ? null : s.href) ||
                e.getAttribute("crossorigin") !==
                  (s.crossOrigin == null ? null : s.crossOrigin) ||
                e.getAttribute("title") !== (s.title == null ? null : s.title)
              )
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (
                ((i = e.getAttribute("src")),
                (i !== (s.src == null ? null : s.src) ||
                  e.getAttribute("type") !== (s.type == null ? null : s.type) ||
                  e.getAttribute("crossorigin") !==
                    (s.crossOrigin == null ? null : s.crossOrigin)) &&
                  i &&
                  e.hasAttribute("async") &&
                  !e.hasAttribute("itemprop"))
              )
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var i = s.name == null ? null : "" + s.name;
        if (s.type === "hidden" && e.getAttribute("name") === i) return e;
      } else return e;
      if (((e = kt(e.nextSibling)), e === null)) break;
    }
    return null;
  }
  function _p(e, t, a) {
    if (t === "") return null;
    for (; e.nodeType !== 3;)
      if (
        ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") &&
          !a) ||
        ((e = kt(e.nextSibling)), e === null)
      )
        return null;
    return e;
  }
  function Nr(e) {
    return (
      e.data === "$!" ||
      (e.data === "$?" && e.ownerDocument.readyState === "complete")
    );
  }
  function Ap(e, t) {
    var a = e.ownerDocument;
    if (e.data !== "$?" || a.readyState === "complete") t();
    else {
      var n = function () {
        (t(), a.removeEventListener("DOMContentLoaded", n));
      };
      (a.addEventListener("DOMContentLoaded", n), (e._reactRetry = n));
    }
  }
  function kt(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (
          ((t = e.data),
          t === "$" || t === "$!" || t === "$?" || t === "F!" || t === "F")
        )
          break;
        if (t === "/$") return null;
      }
    }
    return e;
  }
  var jr = null;
  function wf(e) {
    e = e.previousSibling;
    for (var t = 0; e;) {
      if (e.nodeType === 8) {
        var a = e.data;
        if (a === "$" || a === "$!" || a === "$?") {
          if (t === 0) return e;
          t--;
        } else a === "/$" && t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function Tf(e, t, a) {
    switch (((t = Is(a)), e)) {
      case "html":
        if (((e = t.documentElement), !e)) throw Error(u(452));
        return e;
      case "head":
        if (((e = t.head), !e)) throw Error(u(453));
        return e;
      case "body":
        if (((e = t.body), !e)) throw Error(u(454));
        return e;
      default:
        throw Error(u(451));
    }
  }
  function An(e) {
    for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
    wi(e);
  }
  var Lt = new Map(),
    Rf = new Set();
  function Js(e) {
    return typeof e.getRootNode == "function"
      ? e.getRootNode()
      : e.nodeType === 9
        ? e
        : e.ownerDocument;
  }
  var sa = le.d;
  le.d = { f: Lp, r: Mp, D: Dp, C: kp, L: Bp, m: zp, X: Up, S: Fp, M: Hp };
  function Lp() {
    var e = sa.f(),
      t = Qs();
    return e || t;
  }
  function Mp(e) {
    var t = nl(e);
    t !== null && t.tag === 5 && t.type === "form" ? Pu(t) : sa.r(e);
  }
  var Fl = typeof document > "u" ? null : document;
  function Cf(e, t, a) {
    var n = Fl;
    if (n && typeof t == "string" && t) {
      var s = wt(t);
      ((s = 'link[rel="' + e + '"][href="' + s + '"]'),
        typeof a == "string" && (s += '[crossorigin="' + a + '"]'),
        Rf.has(s) ||
          (Rf.add(s),
          (e = { rel: e, crossOrigin: a, href: t }),
          n.querySelector(s) === null &&
            ((t = n.createElement("link")),
            et(t, "link", e),
            Ve(t),
            n.head.appendChild(t))));
    }
  }
  function Dp(e) {
    (sa.D(e), Cf("dns-prefetch", e, null));
  }
  function kp(e, t) {
    (sa.C(e, t), Cf("preconnect", e, t));
  }
  function Bp(e, t, a) {
    sa.L(e, t, a);
    var n = Fl;
    if (n && e && t) {
      var s = 'link[rel="preload"][as="' + wt(t) + '"]';
      t === "image" && a && a.imageSrcSet
        ? ((s += '[imagesrcset="' + wt(a.imageSrcSet) + '"]'),
          typeof a.imageSizes == "string" &&
            (s += '[imagesizes="' + wt(a.imageSizes) + '"]'))
        : (s += '[href="' + wt(e) + '"]');
      var i = s;
      switch (t) {
        case "style":
          i = Ul(e);
          break;
        case "script":
          i = Hl(e);
      }
      Lt.has(i) ||
        ((e = T(
          {
            rel: "preload",
            href: t === "image" && a && a.imageSrcSet ? void 0 : e,
            as: t,
          },
          a,
        )),
        Lt.set(i, e),
        n.querySelector(s) !== null ||
          (t === "style" && n.querySelector(Ln(i))) ||
          (t === "script" && n.querySelector(Mn(i))) ||
          ((t = n.createElement("link")),
          et(t, "link", e),
          Ve(t),
          n.head.appendChild(t)));
    }
  }
  function zp(e, t) {
    sa.m(e, t);
    var a = Fl;
    if (a && e) {
      var n = t && typeof t.as == "string" ? t.as : "script",
        s =
          'link[rel="modulepreload"][as="' + wt(n) + '"][href="' + wt(e) + '"]',
        i = s;
      switch (n) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          i = Hl(e);
      }
      if (
        !Lt.has(i) &&
        ((e = T({ rel: "modulepreload", href: e }, t)),
        Lt.set(i, e),
        a.querySelector(s) === null)
      ) {
        switch (n) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (a.querySelector(Mn(i))) return;
        }
        ((n = a.createElement("link")),
          et(n, "link", e),
          Ve(n),
          a.head.appendChild(n));
      }
    }
  }
  function Fp(e, t, a) {
    sa.S(e, t, a);
    var n = Fl;
    if (n && e) {
      var s = sl(n).hoistableStyles,
        i = Ul(e);
      t = t || "default";
      var m = s.get(i);
      if (!m) {
        var v = { loading: 0, preload: null };
        if ((m = n.querySelector(Ln(i)))) v.loading = 5;
        else {
          ((e = T({ rel: "stylesheet", href: e, "data-precedence": t }, a)),
            (a = Lt.get(i)) && Sr(e, a));
          var E = (m = n.createElement("link"));
          (Ve(E),
            et(E, "link", e),
            (E._p = new Promise(function (W, I) {
              ((E.onload = W), (E.onerror = I));
            })),
            E.addEventListener("load", function () {
              v.loading |= 1;
            }),
            E.addEventListener("error", function () {
              v.loading |= 2;
            }),
            (v.loading |= 4),
            ei(m, t, n));
        }
        ((m = { type: "stylesheet", instance: m, count: 1, state: v }),
          s.set(i, m));
      }
    }
  }
  function Up(e, t) {
    sa.X(e, t);
    var a = Fl;
    if (a && e) {
      var n = sl(a).hoistableScripts,
        s = Hl(e),
        i = n.get(s);
      i ||
        ((i = a.querySelector(Mn(s))),
        i ||
          ((e = T({ src: e, async: !0 }, t)),
          (t = Lt.get(s)) && Er(e, t),
          (i = a.createElement("script")),
          Ve(i),
          et(i, "link", e),
          a.head.appendChild(i)),
        (i = { type: "script", instance: i, count: 1, state: null }),
        n.set(s, i));
    }
  }
  function Hp(e, t) {
    sa.M(e, t);
    var a = Fl;
    if (a && e) {
      var n = sl(a).hoistableScripts,
        s = Hl(e),
        i = n.get(s);
      i ||
        ((i = a.querySelector(Mn(s))),
        i ||
          ((e = T({ src: e, async: !0, type: "module" }, t)),
          (t = Lt.get(s)) && Er(e, t),
          (i = a.createElement("script")),
          Ve(i),
          et(i, "link", e),
          a.head.appendChild(i)),
        (i = { type: "script", instance: i, count: 1, state: null }),
        n.set(s, i));
    }
  }
  function Of(e, t, a, n) {
    var s = (s = A.current) ? Js(s) : null;
    if (!s) throw Error(u(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof a.precedence == "string" && typeof a.href == "string"
          ? ((t = Ul(a.href)),
            (a = sl(s).hoistableStyles),
            (n = a.get(t)),
            n ||
              ((n = { type: "style", instance: null, count: 0, state: null }),
              a.set(t, n)),
            n)
          : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (
          a.rel === "stylesheet" &&
          typeof a.href == "string" &&
          typeof a.precedence == "string"
        ) {
          e = Ul(a.href);
          var i = sl(s).hoistableStyles,
            m = i.get(e);
          if (
            (m ||
              ((s = s.ownerDocument || s),
              (m = {
                type: "stylesheet",
                instance: null,
                count: 0,
                state: { loading: 0, preload: null },
              }),
              i.set(e, m),
              (i = s.querySelector(Ln(e))) &&
                !i._p &&
                ((m.instance = i), (m.state.loading = 5)),
              Lt.has(e) ||
                ((a = {
                  rel: "preload",
                  as: "style",
                  href: a.href,
                  crossOrigin: a.crossOrigin,
                  integrity: a.integrity,
                  media: a.media,
                  hrefLang: a.hrefLang,
                  referrerPolicy: a.referrerPolicy,
                }),
                Lt.set(e, a),
                i || qp(s, e, a, m.state))),
            t && n === null)
          )
            throw Error(u(528, ""));
          return m;
        }
        if (t && n !== null) throw Error(u(529, ""));
        return null;
      case "script":
        return (
          (t = a.async),
          (a = a.src),
          typeof a == "string" &&
          t &&
          typeof t != "function" &&
          typeof t != "symbol"
            ? ((t = Hl(a)),
              (a = sl(s).hoistableScripts),
              (n = a.get(t)),
              n ||
                ((n = {
                  type: "script",
                  instance: null,
                  count: 0,
                  state: null,
                }),
                a.set(t, n)),
              n)
            : { type: "void", instance: null, count: 0, state: null }
        );
      default:
        throw Error(u(444, e));
    }
  }
  function Ul(e) {
    return 'href="' + wt(e) + '"';
  }
  function Ln(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function _f(e) {
    return T({}, e, { "data-precedence": e.precedence, precedence: null });
  }
  function qp(e, t, a, n) {
    e.querySelector('link[rel="preload"][as="style"][' + t + "]")
      ? (n.loading = 1)
      : ((t = e.createElement("link")),
        (n.preload = t),
        t.addEventListener("load", function () {
          return (n.loading |= 1);
        }),
        t.addEventListener("error", function () {
          return (n.loading |= 2);
        }),
        et(t, "link", a),
        Ve(t),
        e.head.appendChild(t));
  }
  function Hl(e) {
    return '[src="' + wt(e) + '"]';
  }
  function Mn(e) {
    return "script[async]" + e;
  }
  function Af(e, t, a) {
    if ((t.count++, t.instance === null))
      switch (t.type) {
        case "style":
          var n = e.querySelector('style[data-href~="' + wt(a.href) + '"]');
          if (n) return ((t.instance = n), Ve(n), n);
          var s = T({}, a, {
            "data-href": a.href,
            "data-precedence": a.precedence,
            href: null,
            precedence: null,
          });
          return (
            (n = (e.ownerDocument || e).createElement("style")),
            Ve(n),
            et(n, "style", s),
            ei(n, a.precedence, e),
            (t.instance = n)
          );
        case "stylesheet":
          s = Ul(a.href);
          var i = e.querySelector(Ln(s));
          if (i) return ((t.state.loading |= 4), (t.instance = i), Ve(i), i);
          ((n = _f(a)),
            (s = Lt.get(s)) && Sr(n, s),
            (i = (e.ownerDocument || e).createElement("link")),
            Ve(i));
          var m = i;
          return (
            (m._p = new Promise(function (v, E) {
              ((m.onload = v), (m.onerror = E));
            })),
            et(i, "link", n),
            (t.state.loading |= 4),
            ei(i, a.precedence, e),
            (t.instance = i)
          );
        case "script":
          return (
            (i = Hl(a.src)),
            (s = e.querySelector(Mn(i)))
              ? ((t.instance = s), Ve(s), s)
              : ((n = a),
                (s = Lt.get(i)) && ((n = T({}, a)), Er(n, s)),
                (e = e.ownerDocument || e),
                (s = e.createElement("script")),
                Ve(s),
                et(s, "link", n),
                e.head.appendChild(s),
                (t.instance = s))
          );
        case "void":
          return null;
        default:
          throw Error(u(443, t.type));
      }
    else
      t.type === "stylesheet" &&
        (t.state.loading & 4) === 0 &&
        ((n = t.instance), (t.state.loading |= 4), ei(n, a.precedence, e));
    return t.instance;
  }
  function ei(e, t, a) {
    for (
      var n = a.querySelectorAll(
          'link[rel="stylesheet"][data-precedence],style[data-precedence]',
        ),
        s = n.length ? n[n.length - 1] : null,
        i = s,
        m = 0;
      m < n.length;
      m++
    ) {
      var v = n[m];
      if (v.dataset.precedence === t) i = v;
      else if (i !== s) break;
    }
    i
      ? i.parentNode.insertBefore(e, i.nextSibling)
      : ((t = a.nodeType === 9 ? a.head : a), t.insertBefore(e, t.firstChild));
  }
  function Sr(e, t) {
    (e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
      e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
      e.title == null && (e.title = t.title));
  }
  function Er(e, t) {
    (e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
      e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
      e.integrity == null && (e.integrity = t.integrity));
  }
  var ti = null;
  function Lf(e, t, a) {
    if (ti === null) {
      var n = new Map(),
        s = (ti = new Map());
      s.set(a, n);
    } else ((s = ti), (n = s.get(a)), n || ((n = new Map()), s.set(a, n)));
    if (n.has(e)) return n;
    for (
      n.set(e, null), a = a.getElementsByTagName(e), s = 0;
      s < a.length;
      s++
    ) {
      var i = a[s];
      if (
        !(
          i[Gl] ||
          i[tt] ||
          (e === "link" && i.getAttribute("rel") === "stylesheet")
        ) &&
        i.namespaceURI !== "http://www.w3.org/2000/svg"
      ) {
        var m = i.getAttribute(t) || "";
        m = e + m;
        var v = n.get(m);
        v ? v.push(i) : n.set(m, [i]);
      }
    }
    return n;
  }
  function Mf(e, t, a) {
    ((e = e.ownerDocument || e),
      e.head.insertBefore(
        a,
        t === "title" ? e.querySelector("head > title") : null,
      ));
  }
  function Wp(e, t, a) {
    if (a === 1 || t.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (
          typeof t.precedence != "string" ||
          typeof t.href != "string" ||
          t.href === ""
        )
          break;
        return !0;
      case "link":
        if (
          typeof t.rel != "string" ||
          typeof t.href != "string" ||
          t.href === "" ||
          t.onLoad ||
          t.onError
        )
          break;
        switch (t.rel) {
          case "stylesheet":
            return (
              (e = t.disabled),
              typeof t.precedence == "string" && e == null
            );
          default:
            return !0;
        }
      case "script":
        if (
          t.async &&
          typeof t.async != "function" &&
          typeof t.async != "symbol" &&
          !t.onLoad &&
          !t.onError &&
          t.src &&
          typeof t.src == "string"
        )
          return !0;
    }
    return !1;
  }
  function Df(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  var Dn = null;
  function Yp() {}
  function Qp(e, t, a) {
    if (Dn === null) throw Error(u(475));
    var n = Dn;
    if (
      t.type === "stylesheet" &&
      (typeof a.media != "string" || matchMedia(a.media).matches !== !1) &&
      (t.state.loading & 4) === 0
    ) {
      if (t.instance === null) {
        var s = Ul(a.href),
          i = e.querySelector(Ln(s));
        if (i) {
          ((e = i._p),
            e !== null &&
              typeof e == "object" &&
              typeof e.then == "function" &&
              (n.count++, (n = ai.bind(n)), e.then(n, n)),
            (t.state.loading |= 4),
            (t.instance = i),
            Ve(i));
          return;
        }
        ((i = e.ownerDocument || e),
          (a = _f(a)),
          (s = Lt.get(s)) && Sr(a, s),
          (i = i.createElement("link")),
          Ve(i));
        var m = i;
        ((m._p = new Promise(function (v, E) {
          ((m.onload = v), (m.onerror = E));
        })),
          et(i, "link", a),
          (t.instance = i));
      }
      (n.stylesheets === null && (n.stylesheets = new Map()),
        n.stylesheets.set(t, e),
        (e = t.state.preload) &&
          (t.state.loading & 3) === 0 &&
          (n.count++,
          (t = ai.bind(n)),
          e.addEventListener("load", t),
          e.addEventListener("error", t)));
    }
  }
  function Gp() {
    if (Dn === null) throw Error(u(475));
    var e = Dn;
    return (
      e.stylesheets && e.count === 0 && wr(e, e.stylesheets),
      0 < e.count
        ? function (t) {
            var a = setTimeout(function () {
              if ((e.stylesheets && wr(e, e.stylesheets), e.unsuspend)) {
                var n = e.unsuspend;
                ((e.unsuspend = null), n());
              }
            }, 6e4);
            return (
              (e.unsuspend = t),
              function () {
                ((e.unsuspend = null), clearTimeout(a));
              }
            );
          }
        : null
    );
  }
  function ai() {
    if ((this.count--, this.count === 0)) {
      if (this.stylesheets) wr(this, this.stylesheets);
      else if (this.unsuspend) {
        var e = this.unsuspend;
        ((this.unsuspend = null), e());
      }
    }
  }
  var li = null;
  function wr(e, t) {
    ((e.stylesheets = null),
      e.unsuspend !== null &&
        (e.count++,
        (li = new Map()),
        t.forEach(Pp, e),
        (li = null),
        ai.call(e)));
  }
  function Pp(e, t) {
    if (!(t.state.loading & 4)) {
      var a = li.get(e);
      if (a) var n = a.get(null);
      else {
        ((a = new Map()), li.set(e, a));
        for (
          var s = e.querySelectorAll(
              "link[data-precedence],style[data-precedence]",
            ),
            i = 0;
          i < s.length;
          i++
        ) {
          var m = s[i];
          (m.nodeName === "LINK" || m.getAttribute("media") !== "not all") &&
            (a.set(m.dataset.precedence, m), (n = m));
        }
        n && a.set(null, n);
      }
      ((s = t.instance),
        (m = s.getAttribute("data-precedence")),
        (i = a.get(m) || n),
        i === n && a.set(null, s),
        a.set(m, s),
        this.count++,
        (n = ai.bind(this)),
        s.addEventListener("load", n),
        s.addEventListener("error", n),
        i
          ? i.parentNode.insertBefore(s, i.nextSibling)
          : ((e = e.nodeType === 9 ? e.head : e),
            e.insertBefore(s, e.firstChild)),
        (t.state.loading |= 4));
    }
  }
  var kn = {
    $$typeof: _,
    Provider: null,
    Consumer: null,
    _currentValue: ie,
    _currentValue2: ie,
    _threadCount: 0,
  };
  function Xp(e, t, a, n, s, i, m, v) {
    ((this.tag = 1),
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
      (this.expirationTimes = Ni(-1)),
      (this.entangledLanes =
        this.shellSuspendCounter =
        this.errorRecoveryDisabledLanes =
        this.expiredLanes =
        this.warmLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = Ni(0)),
      (this.hiddenUpdates = Ni(null)),
      (this.identifierPrefix = n),
      (this.onUncaughtError = s),
      (this.onCaughtError = i),
      (this.onRecoverableError = m),
      (this.pooledCache = null),
      (this.pooledCacheLanes = 0),
      (this.formState = v),
      (this.incompleteTransitions = new Map()));
  }
  function kf(e, t, a, n, s, i, m, v, E, W, I, te) {
    return (
      (e = new Xp(e, t, a, m, v, E, W, te)),
      (t = 1),
      i === !0 && (t |= 24),
      (i = yt(3, null, null, t)),
      (e.current = i),
      (i.stateNode = e),
      (t = ic()),
      t.refCount++,
      (e.pooledCache = t),
      t.refCount++,
      (i.memoizedState = { element: n, isDehydrated: a, cache: t }),
      uc(i),
      e
    );
  }
  function Bf(e) {
    return e ? ((e = vl), e) : vl;
  }
  function zf(e, t, a, n, s, i) {
    ((s = Bf(s)),
      n.context === null ? (n.context = s) : (n.pendingContext = s),
      (n = ga(t)),
      (n.payload = { element: a }),
      (i = i === void 0 ? null : i),
      i !== null && (n.callback = i),
      (a = va(e, n, t)),
      a !== null && (St(a, e, t), dn(a, e, t)));
  }
  function Ff(e, t) {
    if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
      var a = e.retryLane;
      e.retryLane = a !== 0 && a < t ? a : t;
    }
  }
  function Tr(e, t) {
    (Ff(e, t), (e = e.alternate) && Ff(e, t));
  }
  function Uf(e) {
    if (e.tag === 13) {
      var t = gl(e, 67108864);
      (t !== null && St(t, e, 67108864), Tr(e, 67108864));
    }
  }
  var ni = !0;
  function Vp(e, t, a, n) {
    var s = H.T;
    H.T = null;
    var i = le.p;
    try {
      ((le.p = 2), Rr(e, t, a, n));
    } finally {
      ((le.p = i), (H.T = s));
    }
  }
  function Kp(e, t, a, n) {
    var s = H.T;
    H.T = null;
    var i = le.p;
    try {
      ((le.p = 8), Rr(e, t, a, n));
    } finally {
      ((le.p = i), (H.T = s));
    }
  }
  function Rr(e, t, a, n) {
    if (ni) {
      var s = Cr(n);
      if (s === null) (hr(e, t, n, si, a), qf(e, n));
      else if ($p(s, e, t, a, n)) n.stopPropagation();
      else if ((qf(e, n), t & 4 && -1 < Zp.indexOf(e))) {
        for (; s !== null;) {
          var i = nl(s);
          if (i !== null)
            switch (i.tag) {
              case 3:
                if (((i = i.stateNode), i.current.memoizedState.isDehydrated)) {
                  var m = ka(i.pendingLanes);
                  if (m !== 0) {
                    var v = i;
                    for (v.pendingLanes |= 2, v.entangledLanes |= 2; m;) {
                      var E = 1 << (31 - gt(m));
                      ((v.entanglements[1] |= E), (m &= ~E));
                    }
                    (Wt(i), (Ce & 6) === 0 && ((Ws = zt() + 500), Cn(0)));
                  }
                }
                break;
              case 13:
                ((v = gl(i, 2)), v !== null && St(v, i, 2), Qs(), Tr(i, 2));
            }
          if (((i = Cr(n)), i === null && hr(e, t, n, si, a), i === s)) break;
          s = i;
        }
        s !== null && n.stopPropagation();
      } else hr(e, t, n, null, a);
    }
  }
  function Cr(e) {
    return ((e = Mi(e)), Or(e));
  }
  var si = null;
  function Or(e) {
    if (((si = null), (e = ll(e)), e !== null)) {
      var t = b(e);
      if (t === null) e = null;
      else {
        var a = t.tag;
        if (a === 13) {
          if (((e = j(t)), e !== null)) return e;
          e = null;
        } else if (a === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return ((si = e), null);
  }
  function Hf(e) {
    switch (e) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (km()) {
          case Ir:
            return 2;
          case Jr:
            return 8;
          case $n:
          case Bm:
            return 32;
          case eo:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var _r = !1,
    _a = null,
    Aa = null,
    La = null,
    Bn = new Map(),
    zn = new Map(),
    Ma = [],
    Zp =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
        " ",
      );
  function qf(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        _a = null;
        break;
      case "dragenter":
      case "dragleave":
        Aa = null;
        break;
      case "mouseover":
      case "mouseout":
        La = null;
        break;
      case "pointerover":
      case "pointerout":
        Bn.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        zn.delete(t.pointerId);
    }
  }
  function Fn(e, t, a, n, s, i) {
    return e === null || e.nativeEvent !== i
      ? ((e = {
          blockedOn: t,
          domEventName: a,
          eventSystemFlags: n,
          nativeEvent: i,
          targetContainers: [s],
        }),
        t !== null && ((t = nl(t)), t !== null && Uf(t)),
        e)
      : ((e.eventSystemFlags |= n),
        (t = e.targetContainers),
        s !== null && t.indexOf(s) === -1 && t.push(s),
        e);
  }
  function $p(e, t, a, n, s) {
    switch (t) {
      case "focusin":
        return ((_a = Fn(_a, e, t, a, n, s)), !0);
      case "dragenter":
        return ((Aa = Fn(Aa, e, t, a, n, s)), !0);
      case "mouseover":
        return ((La = Fn(La, e, t, a, n, s)), !0);
      case "pointerover":
        var i = s.pointerId;
        return (Bn.set(i, Fn(Bn.get(i) || null, e, t, a, n, s)), !0);
      case "gotpointercapture":
        return (
          (i = s.pointerId),
          zn.set(i, Fn(zn.get(i) || null, e, t, a, n, s)),
          !0
        );
    }
    return !1;
  }
  function Wf(e) {
    var t = ll(e.target);
    if (t !== null) {
      var a = b(t);
      if (a !== null) {
        if (((t = a.tag), t === 13)) {
          if (((t = j(a)), t !== null)) {
            ((e.blockedOn = t),
              Qm(e.priority, function () {
                if (a.tag === 13) {
                  var n = jt();
                  n = ji(n);
                  var s = gl(a, n);
                  (s !== null && St(s, a, n), Tr(a, n));
                }
              }));
            return;
          }
        } else if (t === 3 && a.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function ii(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length;) {
      var a = Cr(e.nativeEvent);
      if (a === null) {
        a = e.nativeEvent;
        var n = new a.constructor(a.type, a);
        ((Li = n), a.target.dispatchEvent(n), (Li = null));
      } else return ((t = nl(a)), t !== null && Uf(t), (e.blockedOn = a), !1);
      t.shift();
    }
    return !0;
  }
  function Yf(e, t, a) {
    ii(e) && a.delete(t);
  }
  function Ip() {
    ((_r = !1),
      _a !== null && ii(_a) && (_a = null),
      Aa !== null && ii(Aa) && (Aa = null),
      La !== null && ii(La) && (La = null),
      Bn.forEach(Yf),
      zn.forEach(Yf));
  }
  function ci(e, t) {
    e.blockedOn === t &&
      ((e.blockedOn = null),
      _r ||
        ((_r = !0),
        c.unstable_scheduleCallback(c.unstable_NormalPriority, Ip)));
  }
  var ri = null;
  function Qf(e) {
    ri !== e &&
      ((ri = e),
      c.unstable_scheduleCallback(c.unstable_NormalPriority, function () {
        ri === e && (ri = null);
        for (var t = 0; t < e.length; t += 3) {
          var a = e[t],
            n = e[t + 1],
            s = e[t + 2];
          if (typeof n != "function") {
            if (Or(n || a) === null) continue;
            break;
          }
          var i = nl(a);
          i !== null &&
            (e.splice(t, 3),
            (t -= 3),
            Oc(i, { pending: !0, data: s, method: a.method, action: n }, n, s));
        }
      }));
  }
  function Un(e) {
    function t(E) {
      return ci(E, e);
    }
    (_a !== null && ci(_a, e),
      Aa !== null && ci(Aa, e),
      La !== null && ci(La, e),
      Bn.forEach(t),
      zn.forEach(t));
    for (var a = 0; a < Ma.length; a++) {
      var n = Ma[a];
      n.blockedOn === e && (n.blockedOn = null);
    }
    for (; 0 < Ma.length && ((a = Ma[0]), a.blockedOn === null);)
      (Wf(a), a.blockedOn === null && Ma.shift());
    if (((a = (e.ownerDocument || e).$$reactFormReplay), a != null))
      for (n = 0; n < a.length; n += 3) {
        var s = a[n],
          i = a[n + 1],
          m = s[ut] || null;
        if (typeof i == "function") m || Qf(a);
        else if (m) {
          var v = null;
          if (i && i.hasAttribute("formAction")) {
            if (((s = i), (m = i[ut] || null))) v = m.formAction;
            else if (Or(s) !== null) continue;
          } else v = m.action;
          (typeof v == "function" ? (a[n + 1] = v) : (a.splice(n, 3), (n -= 3)),
            Qf(a));
        }
      }
  }
  function Ar(e) {
    this._internalRoot = e;
  }
  ((oi.prototype.render = Ar.prototype.render =
    function (e) {
      var t = this._internalRoot;
      if (t === null) throw Error(u(409));
      var a = t.current,
        n = jt();
      zf(a, n, e, t, null, null);
    }),
    (oi.prototype.unmount = Ar.prototype.unmount =
      function () {
        var e = this._internalRoot;
        if (e !== null) {
          this._internalRoot = null;
          var t = e.containerInfo;
          (zf(e.current, 2, null, e, null, null), Qs(), (t[al] = null));
        }
      }));
  function oi(e) {
    this._internalRoot = e;
  }
  oi.prototype.unstable_scheduleHydration = function (e) {
    if (e) {
      var t = so();
      e = { blockedOn: null, target: e, priority: t };
      for (var a = 0; a < Ma.length && t !== 0 && t < Ma[a].priority; a++);
      (Ma.splice(a, 0, e), a === 0 && Wf(e));
    }
  };
  var Gf = d.version;
  if (Gf !== "19.1.0") throw Error(u(527, Gf, "19.1.0"));
  le.findDOMNode = function (e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function"
        ? Error(u(188))
        : ((e = Object.keys(e).join(",")), Error(u(268, e)));
    return (
      (e = o(t)),
      (e = e !== null ? p(e) : null),
      (e = e === null ? null : e.stateNode),
      e
    );
  };
  var Jp = {
    bundleType: 0,
    version: "19.1.0",
    rendererPackageName: "react-dom",
    currentDispatcherRef: H,
    reconcilerVersion: "19.1.0",
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var ui = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ui.isDisabled && ui.supportsFiber)
      try {
        ((Wl = ui.inject(Jp)), (pt = ui));
      } catch {}
  }
  return (
    (qn.createRoot = function (e, t) {
      if (!y(e)) throw Error(u(299));
      var a = !1,
        n = "",
        s = id,
        i = cd,
        m = rd,
        v = null;
      return (
        t != null &&
          (t.unstable_strictMode === !0 && (a = !0),
          t.identifierPrefix !== void 0 && (n = t.identifierPrefix),
          t.onUncaughtError !== void 0 && (s = t.onUncaughtError),
          t.onCaughtError !== void 0 && (i = t.onCaughtError),
          t.onRecoverableError !== void 0 && (m = t.onRecoverableError),
          t.unstable_transitionCallbacks !== void 0 &&
            (v = t.unstable_transitionCallbacks)),
        (t = kf(e, 1, !1, null, null, a, n, s, i, m, v, null)),
        (e[al] = t.current),
        mr(e),
        new Ar(t)
      );
    }),
    (qn.hydrateRoot = function (e, t, a) {
      if (!y(e)) throw Error(u(299));
      var n = !1,
        s = "",
        i = id,
        m = cd,
        v = rd,
        E = null,
        W = null;
      return (
        a != null &&
          (a.unstable_strictMode === !0 && (n = !0),
          a.identifierPrefix !== void 0 && (s = a.identifierPrefix),
          a.onUncaughtError !== void 0 && (i = a.onUncaughtError),
          a.onCaughtError !== void 0 && (m = a.onCaughtError),
          a.onRecoverableError !== void 0 && (v = a.onRecoverableError),
          a.unstable_transitionCallbacks !== void 0 &&
            (E = a.unstable_transitionCallbacks),
          a.formState !== void 0 && (W = a.formState)),
        (t = kf(e, 1, !0, t, a ?? null, n, s, i, m, v, E, W)),
        (t.context = Bf(null)),
        (a = t.current),
        (n = jt()),
        (n = ji(n)),
        (s = ga(n)),
        (s.callback = null),
        va(a, s, n),
        (a = n),
        (t.current.lanes = a),
        Ql(t, a),
        Wt(t),
        (e[al] = t.current),
        mr(e),
        new oi(t)
      );
    }),
    (qn.version = "19.1.0"),
    qn
  );
}
var tm;
function ug() {
  if (tm) return Dr.exports;
  tm = 1;
  function c() {
    if (!(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    ))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (d) {
        console.error(d);
      }
  }
  return (c(), (Dr.exports = og()), Dr.exports);
}
var dg = ug(),
  Wn = {},
  am;
function fg() {
  if (am) return Wn;
  ((am = 1),
    Object.defineProperty(Wn, "__esModule", { value: !0 }),
    (Wn.parse = j),
    (Wn.serialize = p));
  const c = /^[\u0021-\u003A\u003C\u003E-\u007E]+$/,
    d = /^[\u0021-\u003A\u003C-\u007E]*$/,
    h =
      /^([.]?[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)([.][a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)*$/i,
    u = /^[\u0020-\u003A\u003D-\u007E]*$/,
    y = Object.prototype.toString,
    b = (() => {
      const F = function () {};
      return ((F.prototype = Object.create(null)), F);
    })();
  function j(F, z) {
    const k = new b(),
      D = F.length;
    if (D < 2) return k;
    const G = z?.decode || T;
    let M = 0;
    do {
      const $ = F.indexOf("=", M);
      if ($ === -1) break;
      const _ = F.indexOf(";", M),
        P = _ === -1 ? D : _;
      if ($ > P) {
        M = F.lastIndexOf(";", $ - 1) + 1;
        continue;
      }
      const V = L(F, M, $),
        se = o(F, $, V),
        ae = F.slice(V, se);
      if (k[ae] === void 0) {
        let ne = L(F, $ + 1, P),
          ce = o(F, P, ne);
        const me = G(F.slice(ne, ce));
        k[ae] = me;
      }
      M = P + 1;
    } while (M < D);
    return k;
  }
  function L(F, z, k) {
    do {
      const D = F.charCodeAt(z);
      if (D !== 32 && D !== 9) return z;
    } while (++z < k);
    return k;
  }
  function o(F, z, k) {
    for (; z > k;) {
      const D = F.charCodeAt(--z);
      if (D !== 32 && D !== 9) return z + 1;
    }
    return k;
  }
  function p(F, z, k) {
    const D = k?.encode || encodeURIComponent;
    if (!c.test(F)) throw new TypeError(`argument name is invalid: ${F}`);
    const G = D(z);
    if (!d.test(G)) throw new TypeError(`argument val is invalid: ${z}`);
    let M = F + "=" + G;
    if (!k) return M;
    if (k.maxAge !== void 0) {
      if (!Number.isInteger(k.maxAge))
        throw new TypeError(`option maxAge is invalid: ${k.maxAge}`);
      M += "; Max-Age=" + k.maxAge;
    }
    if (k.domain) {
      if (!h.test(k.domain))
        throw new TypeError(`option domain is invalid: ${k.domain}`);
      M += "; Domain=" + k.domain;
    }
    if (k.path) {
      if (!u.test(k.path))
        throw new TypeError(`option path is invalid: ${k.path}`);
      M += "; Path=" + k.path;
    }
    if (k.expires) {
      if (!K(k.expires) || !Number.isFinite(k.expires.valueOf()))
        throw new TypeError(`option expires is invalid: ${k.expires}`);
      M += "; Expires=" + k.expires.toUTCString();
    }
    if (
      (k.httpOnly && (M += "; HttpOnly"),
      k.secure && (M += "; Secure"),
      k.partitioned && (M += "; Partitioned"),
      k.priority)
    )
      switch (
        typeof k.priority == "string" ? k.priority.toLowerCase() : void 0
      ) {
        case "low":
          M += "; Priority=Low";
          break;
        case "medium":
          M += "; Priority=Medium";
          break;
        case "high":
          M += "; Priority=High";
          break;
        default:
          throw new TypeError(`option priority is invalid: ${k.priority}`);
      }
    if (k.sameSite)
      switch (
        typeof k.sameSite == "string" ? k.sameSite.toLowerCase() : k.sameSite
      ) {
        case !0:
        case "strict":
          M += "; SameSite=Strict";
          break;
        case "lax":
          M += "; SameSite=Lax";
          break;
        case "none":
          M += "; SameSite=None";
          break;
        default:
          throw new TypeError(`option sameSite is invalid: ${k.sameSite}`);
      }
    return M;
  }
  function T(F) {
    if (F.indexOf("%") === -1) return F;
    try {
      return decodeURIComponent(F);
    } catch {
      return F;
    }
  }
  function K(F) {
    return y.call(F) === "[object Date]";
  }
  return Wn;
}
fg();
var lm = "popstate";
function mg(c = {}) {
  function d(y, b) {
    let {
      pathname: j = "/",
      search: L = "",
      hash: o = "",
    } = tl(y.location.hash.substring(1));
    return (
      !j.startsWith("/") && !j.startsWith(".") && (j = "/" + j),
      Hr(
        "",
        { pathname: j, search: L, hash: o },
        (b.state && b.state.usr) || null,
        (b.state && b.state.key) || "default",
      )
    );
  }
  function h(y, b) {
    let j = y.document.querySelector("base"),
      L = "";
    if (j && j.getAttribute("href")) {
      let o = y.location.href,
        p = o.indexOf("#");
      L = p === -1 ? o : o.slice(0, p);
    }
    return L + "#" + (typeof b == "string" ? b : Qn(b));
  }
  function u(y, b) {
    Bt(
      y.pathname.charAt(0) === "/",
      `relative pathnames are not supported in hash history.push(${JSON.stringify(b)})`,
    );
  }
  return pg(d, h, u, c);
}
function Fe(c, d) {
  if (c === !1 || c === null || typeof c > "u") throw new Error(d);
}
function Bt(c, d) {
  if (!c) {
    typeof console < "u" && console.warn(d);
    try {
      throw new Error(d);
    } catch {}
  }
}
function hg() {
  return Math.random().toString(36).substring(2, 10);
}
function nm(c, d) {
  return { usr: c.state, key: c.key, idx: d };
}
function Hr(c, d, h = null, u) {
  return {
    pathname: typeof c == "string" ? c : c.pathname,
    search: "",
    hash: "",
    ...(typeof d == "string" ? tl(d) : d),
    state: h,
    key: (d && d.key) || u || hg(),
  };
}
function Qn({ pathname: c = "/", search: d = "", hash: h = "" }) {
  return (
    d && d !== "?" && (c += d.charAt(0) === "?" ? d : "?" + d),
    h && h !== "#" && (c += h.charAt(0) === "#" ? h : "#" + h),
    c
  );
}
function tl(c) {
  let d = {};
  if (c) {
    let h = c.indexOf("#");
    h >= 0 && ((d.hash = c.substring(h)), (c = c.substring(0, h)));
    let u = c.indexOf("?");
    (u >= 0 && ((d.search = c.substring(u)), (c = c.substring(0, u))),
      c && (d.pathname = c));
  }
  return d;
}
function pg(c, d, h, u = {}) {
  let { window: y = document.defaultView, v5Compat: b = !1 } = u,
    j = y.history,
    L = "POP",
    o = null,
    p = T();
  p == null && ((p = 0), j.replaceState({ ...j.state, idx: p }, ""));
  function T() {
    return (j.state || { idx: null }).idx;
  }
  function K() {
    L = "POP";
    let G = T(),
      M = G == null ? null : G - p;
    ((p = G), o && o({ action: L, location: D.location, delta: M }));
  }
  function F(G, M) {
    L = "PUSH";
    let $ = Hr(D.location, G, M);
    (h && h($, G), (p = T() + 1));
    let _ = nm($, p),
      P = D.createHref($);
    try {
      j.pushState(_, "", P);
    } catch (V) {
      if (V instanceof DOMException && V.name === "DataCloneError") throw V;
      y.location.assign(P);
    }
    b && o && o({ action: L, location: D.location, delta: 1 });
  }
  function z(G, M) {
    L = "REPLACE";
    let $ = Hr(D.location, G, M);
    (h && h($, G), (p = T()));
    let _ = nm($, p),
      P = D.createHref($);
    (j.replaceState(_, "", P),
      b && o && o({ action: L, location: D.location, delta: 0 }));
  }
  function k(G) {
    return gg(G);
  }
  let D = {
    get action() {
      return L;
    },
    get location() {
      return c(y, j);
    },
    listen(G) {
      if (o) throw new Error("A history only accepts one active listener");
      return (
        y.addEventListener(lm, K),
        (o = G),
        () => {
          (y.removeEventListener(lm, K), (o = null));
        }
      );
    },
    createHref(G) {
      return d(y, G);
    },
    createURL: k,
    encodeLocation(G) {
      let M = k(G);
      return { pathname: M.pathname, search: M.search, hash: M.hash };
    },
    push: F,
    replace: z,
    go(G) {
      return j.go(G);
    },
  };
  return D;
}
function gg(c, d = !1) {
  let h = "http://localhost";
  (typeof window < "u" &&
    (h =
      window.location.origin !== "null"
        ? window.location.origin
        : window.location.href),
    Fe(h, "No window.location.(origin|href) available to create URL"));
  let u = typeof c == "string" ? c : Qn(c);
  return (
    (u = u.replace(/ $/, "%20")),
    !d && u.startsWith("//") && (u = h + u),
    new URL(u, h)
  );
}
function om(c, d, h = "/") {
  return vg(c, d, h, !1);
}
function vg(c, d, h, u) {
  let y = typeof d == "string" ? tl(d) : d,
    b = ca(y.pathname || "/", h);
  if (b == null) return null;
  let j = um(c);
  yg(j);
  let L = null;
  for (let o = 0; L == null && o < j.length; ++o) {
    let p = Og(b);
    L = Rg(j[o], p, u);
  }
  return L;
}
function um(c, d = [], h = [], u = "") {
  let y = (b, j, L) => {
    let o = {
      relativePath: L === void 0 ? b.path || "" : L,
      caseSensitive: b.caseSensitive === !0,
      childrenIndex: j,
      route: b,
    };
    o.relativePath.startsWith("/") &&
      (Fe(
        o.relativePath.startsWith(u),
        `Absolute route path "${o.relativePath}" nested under path "${u}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`,
      ),
      (o.relativePath = o.relativePath.slice(u.length)));
    let p = ia([u, o.relativePath]),
      T = h.concat(o);
    (b.children &&
      b.children.length > 0 &&
      (Fe(
        b.index !== !0,
        `Index routes must not have child routes. Please remove all child routes from route path "${p}".`,
      ),
      um(b.children, d, T, p)),
      !(b.path == null && !b.index) &&
        d.push({ path: p, score: wg(p, b.index), routesMeta: T }));
  };
  return (
    c.forEach((b, j) => {
      if (b.path === "" || !b.path?.includes("?")) y(b, j);
      else for (let L of dm(b.path)) y(b, j, L);
    }),
    d
  );
}
function dm(c) {
  let d = c.split("/");
  if (d.length === 0) return [];
  let [h, ...u] = d,
    y = h.endsWith("?"),
    b = h.replace(/\?$/, "");
  if (u.length === 0) return y ? [b, ""] : [b];
  let j = dm(u.join("/")),
    L = [];
  return (
    L.push(...j.map((o) => (o === "" ? b : [b, o].join("/")))),
    y && L.push(...j),
    L.map((o) => (c.startsWith("/") && o === "" ? "/" : o))
  );
}
function yg(c) {
  c.sort((d, h) =>
    d.score !== h.score
      ? h.score - d.score
      : Tg(
          d.routesMeta.map((u) => u.childrenIndex),
          h.routesMeta.map((u) => u.childrenIndex),
        ),
  );
}
var bg = /^:[\w-]+$/,
  xg = 3,
  Ng = 2,
  jg = 1,
  Sg = 10,
  Eg = -2,
  sm = (c) => c === "*";
function wg(c, d) {
  let h = c.split("/"),
    u = h.length;
  return (
    h.some(sm) && (u += Eg),
    d && (u += Ng),
    h
      .filter((y) => !sm(y))
      .reduce((y, b) => y + (bg.test(b) ? xg : b === "" ? jg : Sg), u)
  );
}
function Tg(c, d) {
  return c.length === d.length && c.slice(0, -1).every((u, y) => u === d[y])
    ? c[c.length - 1] - d[d.length - 1]
    : 0;
}
function Rg(c, d, h = !1) {
  let { routesMeta: u } = c,
    y = {},
    b = "/",
    j = [];
  for (let L = 0; L < u.length; ++L) {
    let o = u[L],
      p = L === u.length - 1,
      T = b === "/" ? d : d.slice(b.length) || "/",
      K = hi(
        { path: o.relativePath, caseSensitive: o.caseSensitive, end: p },
        T,
      ),
      F = o.route;
    if (
      (!K &&
        p &&
        h &&
        !u[u.length - 1].route.index &&
        (K = hi(
          { path: o.relativePath, caseSensitive: o.caseSensitive, end: !1 },
          T,
        )),
      !K)
    )
      return null;
    (Object.assign(y, K.params),
      j.push({
        params: y,
        pathname: ia([b, K.pathname]),
        pathnameBase: Mg(ia([b, K.pathnameBase])),
        route: F,
      }),
      K.pathnameBase !== "/" && (b = ia([b, K.pathnameBase])));
  }
  return j;
}
function hi(c, d) {
  typeof c == "string" && (c = { path: c, caseSensitive: !1, end: !0 });
  let [h, u] = Cg(c.path, c.caseSensitive, c.end),
    y = d.match(h);
  if (!y) return null;
  let b = y[0],
    j = b.replace(/(.)\/+$/, "$1"),
    L = y.slice(1);
  return {
    params: u.reduce((p, { paramName: T, isOptional: K }, F) => {
      if (T === "*") {
        let k = L[F] || "";
        j = b.slice(0, b.length - k.length).replace(/(.)\/+$/, "$1");
      }
      const z = L[F];
      return (
        K && !z ? (p[T] = void 0) : (p[T] = (z || "").replace(/%2F/g, "/")),
        p
      );
    }, {}),
    pathname: b,
    pathnameBase: j,
    pattern: c,
  };
}
function Cg(c, d = !1, h = !0) {
  Bt(
    c === "*" || !c.endsWith("*") || c.endsWith("/*"),
    `Route path "${c}" will be treated as if it were "${c.replace(/\*$/, "/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${c.replace(/\*$/, "/*")}".`,
  );
  let u = [],
    y =
      "^" +
      c
        .replace(/\/*\*?$/, "")
        .replace(/^\/*/, "/")
        .replace(/[\\.*+^${}|()[\]]/g, "\\$&")
        .replace(
          /\/:([\w-]+)(\?)?/g,
          (j, L, o) => (
            u.push({ paramName: L, isOptional: o != null }),
            o ? "/?([^\\/]+)?" : "/([^\\/]+)"
          ),
        );
  return (
    c.endsWith("*")
      ? (u.push({ paramName: "*" }),
        (y += c === "*" || c === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$"))
      : h
        ? (y += "\\/*$")
        : c !== "" && c !== "/" && (y += "(?:(?=\\/|$))"),
    [new RegExp(y, d ? void 0 : "i"), u]
  );
}
function Og(c) {
  try {
    return c
      .split("/")
      .map((d) => decodeURIComponent(d).replace(/\//g, "%2F"))
      .join("/");
  } catch (d) {
    return (
      Bt(
        !1,
        `The URL path "${c}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${d}).`,
      ),
      c
    );
  }
}
function ca(c, d) {
  if (d === "/") return c;
  if (!c.toLowerCase().startsWith(d.toLowerCase())) return null;
  let h = d.endsWith("/") ? d.length - 1 : d.length,
    u = c.charAt(h);
  return u && u !== "/" ? null : c.slice(h) || "/";
}
function _g(c, d = "/") {
  let {
    pathname: h,
    search: u = "",
    hash: y = "",
  } = typeof c == "string" ? tl(c) : c;
  return {
    pathname: h ? (h.startsWith("/") ? h : Ag(h, d)) : d,
    search: Dg(u),
    hash: kg(y),
  };
}
function Ag(c, d) {
  let h = d.replace(/\/+$/, "").split("/");
  return (
    c.split("/").forEach((y) => {
      y === ".." ? h.length > 1 && h.pop() : y !== "." && h.push(y);
    }),
    h.length > 1 ? h.join("/") : "/"
  );
}
function Fr(c, d, h, u) {
  return `Cannot include a '${c}' character in a manually specified \`to.${d}\` field [${JSON.stringify(u)}].  Please separate it out to the \`to.${h}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`;
}
function Lg(c) {
  return c.filter(
    (d, h) => h === 0 || (d.route.path && d.route.path.length > 0),
  );
}
function fm(c) {
  let d = Lg(c);
  return d.map((h, u) => (u === d.length - 1 ? h.pathname : h.pathnameBase));
}
function mm(c, d, h, u = !1) {
  let y;
  typeof c == "string"
    ? (y = tl(c))
    : ((y = { ...c }),
      Fe(
        !y.pathname || !y.pathname.includes("?"),
        Fr("?", "pathname", "search", y),
      ),
      Fe(
        !y.pathname || !y.pathname.includes("#"),
        Fr("#", "pathname", "hash", y),
      ),
      Fe(!y.search || !y.search.includes("#"), Fr("#", "search", "hash", y)));
  let b = c === "" || y.pathname === "",
    j = b ? "/" : y.pathname,
    L;
  if (j == null) L = h;
  else {
    let K = d.length - 1;
    if (!u && j.startsWith("..")) {
      let F = j.split("/");
      for (; F[0] === "..";) (F.shift(), (K -= 1));
      y.pathname = F.join("/");
    }
    L = K >= 0 ? d[K] : "/";
  }
  let o = _g(y, L),
    p = j && j !== "/" && j.endsWith("/"),
    T = (b || j === ".") && h.endsWith("/");
  return (!o.pathname.endsWith("/") && (p || T) && (o.pathname += "/"), o);
}
var ia = (c) => c.join("/").replace(/\/\/+/g, "/"),
  Mg = (c) => c.replace(/\/+$/, "").replace(/^\/*/, "/"),
  Dg = (c) => (!c || c === "?" ? "" : c.startsWith("?") ? c : "?" + c),
  kg = (c) => (!c || c === "#" ? "" : c.startsWith("#") ? c : "#" + c);
function Bg(c) {
  return (
    c != null &&
    typeof c.status == "number" &&
    typeof c.statusText == "string" &&
    typeof c.internal == "boolean" &&
    "data" in c
  );
}
var hm = ["POST", "PUT", "PATCH", "DELETE"];
new Set(hm);
var zg = ["GET", ...hm];
new Set(zg);
var ql = S.createContext(null);
ql.displayName = "DataRouter";
var pi = S.createContext(null);
pi.displayName = "DataRouterState";
var pm = S.createContext({ isTransitioning: !1 });
pm.displayName = "ViewTransition";
var Fg = S.createContext(new Map());
Fg.displayName = "Fetchers";
var Ug = S.createContext(null);
Ug.displayName = "Await";
var Yt = S.createContext(null);
Yt.displayName = "Navigation";
var Pn = S.createContext(null);
Pn.displayName = "Location";
var Qt = S.createContext({ outlet: null, matches: [], isDataRoute: !1 });
Qt.displayName = "Route";
var Xr = S.createContext(null);
Xr.displayName = "RouteError";
function Hg(c, { relative: d } = {}) {
  Fe(
    Xn(),
    "useHref() may be used only in the context of a <Router> component.",
  );
  let { basename: h, navigator: u } = S.useContext(Yt),
    { hash: y, pathname: b, search: j } = Vn(c, { relative: d }),
    L = b;
  return (
    h !== "/" && (L = b === "/" ? h : ia([h, b])),
    u.createHref({ pathname: L, search: j, hash: y })
  );
}
function Xn() {
  return S.useContext(Pn) != null;
}
function oa() {
  return (
    Fe(
      Xn(),
      "useLocation() may be used only in the context of a <Router> component.",
    ),
    S.useContext(Pn).location
  );
}
var gm =
  "You should call navigate() in a React.useEffect(), not when your component is first rendered.";
function vm(c) {
  S.useContext(Yt).static || S.useLayoutEffect(c);
}
function nt() {
  let { isDataRoute: c } = S.useContext(Qt);
  return c ? ev() : qg();
}
function qg() {
  Fe(
    Xn(),
    "useNavigate() may be used only in the context of a <Router> component.",
  );
  let c = S.useContext(ql),
    { basename: d, navigator: h } = S.useContext(Yt),
    { matches: u } = S.useContext(Qt),
    { pathname: y } = oa(),
    b = JSON.stringify(fm(u)),
    j = S.useRef(!1);
  return (
    vm(() => {
      j.current = !0;
    }),
    S.useCallback(
      (o, p = {}) => {
        if ((Bt(j.current, gm), !j.current)) return;
        if (typeof o == "number") {
          h.go(o);
          return;
        }
        let T = mm(o, JSON.parse(b), y, p.relative === "path");
        (c == null &&
          d !== "/" &&
          (T.pathname = T.pathname === "/" ? d : ia([d, T.pathname])),
          (p.replace ? h.replace : h.push)(T, p.state, p));
      },
      [d, h, b, y, c],
    )
  );
}
S.createContext(null);
function Wg() {
  let { matches: c } = S.useContext(Qt),
    d = c[c.length - 1];
  return d ? d.params : {};
}
function Vn(c, { relative: d } = {}) {
  let { matches: h } = S.useContext(Qt),
    { pathname: u } = oa(),
    y = JSON.stringify(fm(h));
  return S.useMemo(() => mm(c, JSON.parse(y), u, d === "path"), [c, y, u, d]);
}
function Yg(c, d) {
  return ym(c, d);
}
function ym(c, d, h, u) {
  Fe(
    Xn(),
    "useRoutes() may be used only in the context of a <Router> component.",
  );
  let { navigator: y } = S.useContext(Yt),
    { matches: b } = S.useContext(Qt),
    j = b[b.length - 1],
    L = j ? j.params : {},
    o = j ? j.pathname : "/",
    p = j ? j.pathnameBase : "/",
    T = j && j.route;
  {
    let M = (T && T.path) || "";
    bm(
      o,
      !T || M.endsWith("*") || M.endsWith("*?"),
      `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${o}" (under <Route path="${M}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${M}"> to <Route path="${M === "/" ? "*" : `${M}/*`}">.`,
    );
  }
  let K = oa(),
    F;
  if (d) {
    let M = typeof d == "string" ? tl(d) : d;
    (Fe(
      p === "/" || M.pathname?.startsWith(p),
      `When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${p}" but pathname "${M.pathname}" was given in the \`location\` prop.`,
    ),
      (F = M));
  } else F = K;
  let z = F.pathname || "/",
    k = z;
  if (p !== "/") {
    let M = p.replace(/^\//, "").split("/");
    k = "/" + z.replace(/^\//, "").split("/").slice(M.length).join("/");
  }
  let D = om(c, { pathname: k });
  (Bt(
    T || D != null,
    `No routes matched location "${F.pathname}${F.search}${F.hash}" `,
  ),
    Bt(
      D == null ||
        D[D.length - 1].route.element !== void 0 ||
        D[D.length - 1].route.Component !== void 0 ||
        D[D.length - 1].route.lazy !== void 0,
      `Matched leaf route at location "${F.pathname}${F.search}${F.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`,
    ));
  let G = Vg(
    D &&
      D.map((M) =>
        Object.assign({}, M, {
          params: Object.assign({}, L, M.params),
          pathname: ia([
            p,
            y.encodeLocation
              ? y.encodeLocation(M.pathname).pathname
              : M.pathname,
          ]),
          pathnameBase:
            M.pathnameBase === "/"
              ? p
              : ia([
                  p,
                  y.encodeLocation
                    ? y.encodeLocation(M.pathnameBase).pathname
                    : M.pathnameBase,
                ]),
        }),
      ),
    b,
    h,
    u,
  );
  return d && G
    ? S.createElement(
        Pn.Provider,
        {
          value: {
            location: {
              pathname: "/",
              search: "",
              hash: "",
              state: null,
              key: "default",
              ...F,
            },
            navigationType: "POP",
          },
        },
        G,
      )
    : G;
}
function Qg() {
  let c = Jg(),
    d = Bg(c)
      ? `${c.status} ${c.statusText}`
      : c instanceof Error
        ? c.message
        : JSON.stringify(c),
    h = c instanceof Error ? c.stack : null,
    u = "rgba(200,200,200, 0.5)",
    y = { padding: "0.5rem", backgroundColor: u },
    b = { padding: "2px 4px", backgroundColor: u },
    j = null;
  return (
    console.error("Error handled by React Router default ErrorBoundary:", c),
    (j = S.createElement(
      S.Fragment,
      null,
      S.createElement("p", null, "💿 Hey developer 👋"),
      S.createElement(
        "p",
        null,
        "You can provide a way better UX than this when your app throws errors by providing your own ",
        S.createElement("code", { style: b }, "ErrorBoundary"),
        " or",
        " ",
        S.createElement("code", { style: b }, "errorElement"),
        " prop on your route.",
      ),
    )),
    S.createElement(
      S.Fragment,
      null,
      S.createElement("h2", null, "Unexpected Application Error!"),
      S.createElement("h3", { style: { fontStyle: "italic" } }, d),
      h ? S.createElement("pre", { style: y }, h) : null,
      j,
    )
  );
}
var Gg = S.createElement(Qg, null),
  Pg = class extends S.Component {
    constructor(c) {
      (super(c),
        (this.state = {
          location: c.location,
          revalidation: c.revalidation,
          error: c.error,
        }));
    }
    static getDerivedStateFromError(c) {
      return { error: c };
    }
    static getDerivedStateFromProps(c, d) {
      return d.location !== c.location ||
        (d.revalidation !== "idle" && c.revalidation === "idle")
        ? { error: c.error, location: c.location, revalidation: c.revalidation }
        : {
            error: c.error !== void 0 ? c.error : d.error,
            location: d.location,
            revalidation: c.revalidation || d.revalidation,
          };
    }
    componentDidCatch(c, d) {
      console.error(
        "React Router caught the following error during render",
        c,
        d,
      );
    }
    render() {
      return this.state.error !== void 0
        ? S.createElement(
            Qt.Provider,
            { value: this.props.routeContext },
            S.createElement(Xr.Provider, {
              value: this.state.error,
              children: this.props.component,
            }),
          )
        : this.props.children;
    }
  };
function Xg({ routeContext: c, match: d, children: h }) {
  let u = S.useContext(ql);
  return (
    u &&
      u.static &&
      u.staticContext &&
      (d.route.errorElement || d.route.ErrorBoundary) &&
      (u.staticContext._deepestRenderedBoundaryId = d.route.id),
    S.createElement(Qt.Provider, { value: c }, h)
  );
}
function Vg(c, d = [], h = null, u = null) {
  if (c == null) {
    if (!h) return null;
    if (h.errors) c = h.matches;
    else if (d.length === 0 && !h.initialized && h.matches.length > 0)
      c = h.matches;
    else return null;
  }
  let y = c,
    b = h?.errors;
  if (b != null) {
    let o = y.findIndex((p) => p.route.id && b?.[p.route.id] !== void 0);
    (Fe(
      o >= 0,
      `Could not find a matching route for errors on route IDs: ${Object.keys(b).join(",")}`,
    ),
      (y = y.slice(0, Math.min(y.length, o + 1))));
  }
  let j = !1,
    L = -1;
  if (h)
    for (let o = 0; o < y.length; o++) {
      let p = y[o];
      if (
        ((p.route.HydrateFallback || p.route.hydrateFallbackElement) && (L = o),
        p.route.id)
      ) {
        let { loaderData: T, errors: K } = h,
          F =
            p.route.loader &&
            !T.hasOwnProperty(p.route.id) &&
            (!K || K[p.route.id] === void 0);
        if (p.route.lazy || F) {
          ((j = !0), L >= 0 ? (y = y.slice(0, L + 1)) : (y = [y[0]]));
          break;
        }
      }
    }
  return y.reduceRight((o, p, T) => {
    let K,
      F = !1,
      z = null,
      k = null;
    h &&
      ((K = b && p.route.id ? b[p.route.id] : void 0),
      (z = p.route.errorElement || Gg),
      j &&
        (L < 0 && T === 0
          ? (bm(
              "route-fallback",
              !1,
              "No `HydrateFallback` element provided to render during initial hydration",
            ),
            (F = !0),
            (k = null))
          : L === T &&
            ((F = !0), (k = p.route.hydrateFallbackElement || null))));
    let D = d.concat(y.slice(0, T + 1)),
      G = () => {
        let M;
        return (
          K
            ? (M = z)
            : F
              ? (M = k)
              : p.route.Component
                ? (M = S.createElement(p.route.Component, null))
                : p.route.element
                  ? (M = p.route.element)
                  : (M = o),
          S.createElement(Xg, {
            match: p,
            routeContext: { outlet: o, matches: D, isDataRoute: h != null },
            children: M,
          })
        );
      };
    return h && (p.route.ErrorBoundary || p.route.errorElement || T === 0)
      ? S.createElement(Pg, {
          location: h.location,
          revalidation: h.revalidation,
          component: z,
          error: K,
          children: G(),
          routeContext: { outlet: null, matches: D, isDataRoute: !0 },
        })
      : G();
  }, null);
}
function Vr(c) {
  return `${c} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function Kg(c) {
  let d = S.useContext(ql);
  return (Fe(d, Vr(c)), d);
}
function Zg(c) {
  let d = S.useContext(pi);
  return (Fe(d, Vr(c)), d);
}
function $g(c) {
  let d = S.useContext(Qt);
  return (Fe(d, Vr(c)), d);
}
function Kr(c) {
  let d = $g(c),
    h = d.matches[d.matches.length - 1];
  return (
    Fe(
      h.route.id,
      `${c} can only be used on routes that contain a unique "id"`,
    ),
    h.route.id
  );
}
function Ig() {
  return Kr("useRouteId");
}
function Jg() {
  let c = S.useContext(Xr),
    d = Zg("useRouteError"),
    h = Kr("useRouteError");
  return c !== void 0 ? c : d.errors?.[h];
}
function ev() {
  let { router: c } = Kg("useNavigate"),
    d = Kr("useNavigate"),
    h = S.useRef(!1);
  return (
    vm(() => {
      h.current = !0;
    }),
    S.useCallback(
      async (y, b = {}) => {
        (Bt(h.current, gm),
          h.current &&
            (typeof y == "number"
              ? c.navigate(y)
              : await c.navigate(y, { fromRouteId: d, ...b })));
      },
      [c, d],
    )
  );
}
var im = {};
function bm(c, d, h) {
  !d && !im[c] && ((im[c] = !0), Bt(!1, h));
}
S.memo(tv);
function tv({ routes: c, future: d, state: h }) {
  return ym(c, void 0, h, d);
}
function it(c) {
  Fe(
    !1,
    "A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.",
  );
}
function av({
  basename: c = "/",
  children: d = null,
  location: h,
  navigationType: u = "POP",
  navigator: y,
  static: b = !1,
}) {
  Fe(
    !Xn(),
    "You cannot render a <Router> inside another <Router>. You should never have more than one in your app.",
  );
  let j = c.replace(/^\/*/, "/"),
    L = S.useMemo(
      () => ({ basename: j, navigator: y, static: b, future: {} }),
      [j, y, b],
    );
  typeof h == "string" && (h = tl(h));
  let {
      pathname: o = "/",
      search: p = "",
      hash: T = "",
      state: K = null,
      key: F = "default",
    } = h,
    z = S.useMemo(() => {
      let k = ca(o, j);
      return k == null
        ? null
        : {
            location: { pathname: k, search: p, hash: T, state: K, key: F },
            navigationType: u,
          };
    }, [j, o, p, T, K, F, u]);
  return (
    Bt(
      z != null,
      `<Router basename="${j}"> is not able to match the URL "${o}${p}${T}" because it does not start with the basename, so the <Router> won't render anything.`,
    ),
    z == null
      ? null
      : S.createElement(
          Yt.Provider,
          { value: L },
          S.createElement(Pn.Provider, { children: d, value: z }),
        )
  );
}
function lv({ children: c, location: d }) {
  return Yg(qr(c), d);
}
function qr(c, d = []) {
  let h = [];
  return (
    S.Children.forEach(c, (u, y) => {
      if (!S.isValidElement(u)) return;
      let b = [...d, y];
      if (u.type === S.Fragment) {
        h.push.apply(h, qr(u.props.children, b));
        return;
      }
      (Fe(
        u.type === it,
        `[${typeof u.type == "string" ? u.type : u.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`,
      ),
        Fe(
          !u.props.index || !u.props.children,
          "An index route cannot have child routes.",
        ));
      let j = {
        id: u.props.id || b.join("-"),
        caseSensitive: u.props.caseSensitive,
        element: u.props.element,
        Component: u.props.Component,
        index: u.props.index,
        path: u.props.path,
        loader: u.props.loader,
        action: u.props.action,
        hydrateFallbackElement: u.props.hydrateFallbackElement,
        HydrateFallback: u.props.HydrateFallback,
        errorElement: u.props.errorElement,
        ErrorBoundary: u.props.ErrorBoundary,
        hasErrorBoundary:
          u.props.hasErrorBoundary === !0 ||
          u.props.ErrorBoundary != null ||
          u.props.errorElement != null,
        shouldRevalidate: u.props.shouldRevalidate,
        handle: u.props.handle,
        lazy: u.props.lazy,
      };
      (u.props.children && (j.children = qr(u.props.children, b)), h.push(j));
    }),
    h
  );
}
var fi = "get",
  mi = "application/x-www-form-urlencoded";
function gi(c) {
  return c != null && typeof c.tagName == "string";
}
function nv(c) {
  return gi(c) && c.tagName.toLowerCase() === "button";
}
function sv(c) {
  return gi(c) && c.tagName.toLowerCase() === "form";
}
function iv(c) {
  return gi(c) && c.tagName.toLowerCase() === "input";
}
function cv(c) {
  return !!(c.metaKey || c.altKey || c.ctrlKey || c.shiftKey);
}
function rv(c, d) {
  return c.button === 0 && (!d || d === "_self") && !cv(c);
}
var di = null;
function ov() {
  if (di === null)
    try {
      (new FormData(document.createElement("form"), 0), (di = !1));
    } catch {
      di = !0;
    }
  return di;
}
var uv = new Set([
  "application/x-www-form-urlencoded",
  "multipart/form-data",
  "text/plain",
]);
function Ur(c) {
  return c != null && !uv.has(c)
    ? (Bt(
        !1,
        `"${c}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${mi}"`,
      ),
      null)
    : c;
}
function dv(c, d) {
  let h, u, y, b, j;
  if (sv(c)) {
    let L = c.getAttribute("action");
    ((u = L ? ca(L, d) : null),
      (h = c.getAttribute("method") || fi),
      (y = Ur(c.getAttribute("enctype")) || mi),
      (b = new FormData(c)));
  } else if (nv(c) || (iv(c) && (c.type === "submit" || c.type === "image"))) {
    let L = c.form;
    if (L == null)
      throw new Error(
        'Cannot submit a <button> or <input type="submit"> without a <form>',
      );
    let o = c.getAttribute("formaction") || L.getAttribute("action");
    if (
      ((u = o ? ca(o, d) : null),
      (h = c.getAttribute("formmethod") || L.getAttribute("method") || fi),
      (y =
        Ur(c.getAttribute("formenctype")) ||
        Ur(L.getAttribute("enctype")) ||
        mi),
      (b = new FormData(L, c)),
      !ov())
    ) {
      let { name: p, type: T, value: K } = c;
      if (T === "image") {
        let F = p ? `${p}.` : "";
        (b.append(`${F}x`, "0"), b.append(`${F}y`, "0"));
      } else p && b.append(p, K);
    }
  } else {
    if (gi(c))
      throw new Error(
        'Cannot submit element that is not <form>, <button>, or <input type="submit|image">',
      );
    ((h = fi), (u = null), (y = mi), (j = c));
  }
  return (
    b && y === "text/plain" && ((j = b), (b = void 0)),
    { action: u, method: h.toLowerCase(), encType: y, formData: b, body: j }
  );
}
function Zr(c, d) {
  if (c === !1 || c === null || typeof c > "u") throw new Error(d);
}
async function fv(c, d) {
  if (c.id in d) return d[c.id];
  try {
    let h = await import(c.module);
    return ((d[c.id] = h), h);
  } catch (h) {
    return (
      console.error(
        `Error loading route module \`${c.module}\`, reloading page...`,
      ),
      console.error(h),
      window.__reactRouterContext && window.__reactRouterContext.isSpaMode,
      window.location.reload(),
      new Promise(() => {})
    );
  }
}
function mv(c) {
  return c == null
    ? !1
    : c.href == null
      ? c.rel === "preload" &&
        typeof c.imageSrcSet == "string" &&
        typeof c.imageSizes == "string"
      : typeof c.rel == "string" && typeof c.href == "string";
}
async function hv(c, d, h) {
  let u = await Promise.all(
    c.map(async (y) => {
      let b = d.routes[y.route.id];
      if (b) {
        let j = await fv(b, h);
        return j.links ? j.links() : [];
      }
      return [];
    }),
  );
  return yv(
    u
      .flat(1)
      .filter(mv)
      .filter((y) => y.rel === "stylesheet" || y.rel === "preload")
      .map((y) =>
        y.rel === "stylesheet"
          ? { ...y, rel: "prefetch", as: "style" }
          : { ...y, rel: "prefetch" },
      ),
  );
}
function cm(c, d, h, u, y, b) {
  let j = (o, p) => (h[p] ? o.route.id !== h[p].route.id : !0),
    L = (o, p) =>
      h[p].pathname !== o.pathname ||
      (h[p].route.path?.endsWith("*") && h[p].params["*"] !== o.params["*"]);
  return b === "assets"
    ? d.filter((o, p) => j(o, p) || L(o, p))
    : b === "data"
      ? d.filter((o, p) => {
          let T = u.routes[o.route.id];
          if (!T || !T.hasLoader) return !1;
          if (j(o, p) || L(o, p)) return !0;
          if (o.route.shouldRevalidate) {
            let K = o.route.shouldRevalidate({
              currentUrl: new URL(
                y.pathname + y.search + y.hash,
                window.origin,
              ),
              currentParams: h[0]?.params || {},
              nextUrl: new URL(c, window.origin),
              nextParams: o.params,
              defaultShouldRevalidate: !0,
            });
            if (typeof K == "boolean") return K;
          }
          return !0;
        })
      : [];
}
function pv(c, d, { includeHydrateFallback: h } = {}) {
  return gv(
    c
      .map((u) => {
        let y = d.routes[u.route.id];
        if (!y) return [];
        let b = [y.module];
        return (
          y.clientActionModule && (b = b.concat(y.clientActionModule)),
          y.clientLoaderModule && (b = b.concat(y.clientLoaderModule)),
          h &&
            y.hydrateFallbackModule &&
            (b = b.concat(y.hydrateFallbackModule)),
          y.imports && (b = b.concat(y.imports)),
          b
        );
      })
      .flat(1),
  );
}
function gv(c) {
  return [...new Set(c)];
}
function vv(c) {
  let d = {},
    h = Object.keys(c).sort();
  for (let u of h) d[u] = c[u];
  return d;
}
function yv(c, d) {
  let h = new Set();
  return (
    new Set(d),
    c.reduce((u, y) => {
      let b = JSON.stringify(vv(y));
      return (h.has(b) || (h.add(b), u.push({ key: b, link: y })), u);
    }, [])
  );
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
var bv = new Set([100, 101, 204, 205]);
function xv(c, d) {
  let h =
    typeof c == "string"
      ? new URL(
          c,
          typeof window > "u"
            ? "server://singlefetch/"
            : window.location.origin,
        )
      : c;
  return (
    h.pathname === "/"
      ? (h.pathname = "_root.data")
      : d && ca(h.pathname, d) === "/"
        ? (h.pathname = `${d.replace(/\/$/, "")}/_root.data`)
        : (h.pathname = `${h.pathname.replace(/\/$/, "")}.data`),
    h
  );
}
function xm() {
  let c = S.useContext(ql);
  return (
    Zr(
      c,
      "You must render this element inside a <DataRouterContext.Provider> element",
    ),
    c
  );
}
function Nv() {
  let c = S.useContext(pi);
  return (
    Zr(
      c,
      "You must render this element inside a <DataRouterStateContext.Provider> element",
    ),
    c
  );
}
var $r = S.createContext(void 0);
$r.displayName = "FrameworkContext";
function Nm() {
  let c = S.useContext($r);
  return (
    Zr(c, "You must render this element inside a <HydratedRouter> element"),
    c
  );
}
function jv(c, d) {
  let h = S.useContext($r),
    [u, y] = S.useState(!1),
    [b, j] = S.useState(!1),
    {
      onFocus: L,
      onBlur: o,
      onMouseEnter: p,
      onMouseLeave: T,
      onTouchStart: K,
    } = d,
    F = S.useRef(null);
  (S.useEffect(() => {
    if ((c === "render" && j(!0), c === "viewport")) {
      let D = (M) => {
          M.forEach(($) => {
            j($.isIntersecting);
          });
        },
        G = new IntersectionObserver(D, { threshold: 0.5 });
      return (
        F.current && G.observe(F.current),
        () => {
          G.disconnect();
        }
      );
    }
  }, [c]),
    S.useEffect(() => {
      if (u) {
        let D = setTimeout(() => {
          j(!0);
        }, 100);
        return () => {
          clearTimeout(D);
        };
      }
    }, [u]));
  let z = () => {
      y(!0);
    },
    k = () => {
      (y(!1), j(!1));
    };
  return h
    ? c !== "intent"
      ? [b, F, {}]
      : [
          b,
          F,
          {
            onFocus: Yn(L, z),
            onBlur: Yn(o, k),
            onMouseEnter: Yn(p, z),
            onMouseLeave: Yn(T, k),
            onTouchStart: Yn(K, z),
          },
        ]
    : [!1, F, {}];
}
function Yn(c, d) {
  return (h) => {
    (c && c(h), h.defaultPrevented || d(h));
  };
}
function Sv({ page: c, ...d }) {
  let { router: h } = xm(),
    u = S.useMemo(() => om(h.routes, c, h.basename), [h.routes, c, h.basename]);
  return u ? S.createElement(wv, { page: c, matches: u, ...d }) : null;
}
function Ev(c) {
  let { manifest: d, routeModules: h } = Nm(),
    [u, y] = S.useState([]);
  return (
    S.useEffect(() => {
      let b = !1;
      return (
        hv(c, d, h).then((j) => {
          b || y(j);
        }),
        () => {
          b = !0;
        }
      );
    }, [c, d, h]),
    u
  );
}
function wv({ page: c, matches: d, ...h }) {
  let u = oa(),
    { manifest: y, routeModules: b } = Nm(),
    { basename: j } = xm(),
    { loaderData: L, matches: o } = Nv(),
    p = S.useMemo(() => cm(c, d, o, y, u, "data"), [c, d, o, y, u]),
    T = S.useMemo(() => cm(c, d, o, y, u, "assets"), [c, d, o, y, u]),
    K = S.useMemo(() => {
      if (c === u.pathname + u.search + u.hash) return [];
      let k = new Set(),
        D = !1;
      if (
        (d.forEach((M) => {
          let $ = y.routes[M.route.id];
          !$ ||
            !$.hasLoader ||
            ((!p.some((_) => _.route.id === M.route.id) &&
              M.route.id in L &&
              b[M.route.id]?.shouldRevalidate) ||
            $.hasClientLoader
              ? (D = !0)
              : k.add(M.route.id));
        }),
        k.size === 0)
      )
        return [];
      let G = xv(c, j);
      return (
        D &&
          k.size > 0 &&
          G.searchParams.set(
            "_routes",
            d
              .filter((M) => k.has(M.route.id))
              .map((M) => M.route.id)
              .join(","),
          ),
        [G.pathname + G.search]
      );
    }, [j, L, u, y, p, d, c, b]),
    F = S.useMemo(() => pv(T, y), [T, y]),
    z = Ev(T);
  return S.createElement(
    S.Fragment,
    null,
    K.map((k) =>
      S.createElement("link", {
        key: k,
        rel: "prefetch",
        as: "fetch",
        href: k,
        ...h,
      }),
    ),
    F.map((k) =>
      S.createElement("link", { key: k, rel: "modulepreload", href: k, ...h }),
    ),
    z.map(({ key: k, link: D }) => S.createElement("link", { key: k, ...D })),
  );
}
function Tv(...c) {
  return (d) => {
    c.forEach((h) => {
      typeof h == "function" ? h(d) : h != null && (h.current = d);
    });
  };
}
var jm =
  typeof window < "u" &&
  typeof window.document < "u" &&
  typeof window.document.createElement < "u";
try {
  jm && (window.__reactRouterVersion = "7.6.3");
} catch {}
function Rv({ basename: c, children: d, window: h }) {
  let u = S.useRef();
  u.current == null && (u.current = mg({ window: h, v5Compat: !0 }));
  let y = u.current,
    [b, j] = S.useState({ action: y.action, location: y.location }),
    L = S.useCallback(
      (o) => {
        S.startTransition(() => j(o));
      },
      [j],
    );
  return (
    S.useLayoutEffect(() => y.listen(L), [y, L]),
    S.createElement(av, {
      basename: c,
      children: d,
      location: b.location,
      navigationType: b.action,
      navigator: y,
    })
  );
}
var Sm = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,
  Em = S.forwardRef(function (
    {
      onClick: d,
      discover: h = "render",
      prefetch: u = "none",
      relative: y,
      reloadDocument: b,
      replace: j,
      state: L,
      target: o,
      to: p,
      preventScrollReset: T,
      viewTransition: K,
      ...F
    },
    z,
  ) {
    let { basename: k } = S.useContext(Yt),
      D = typeof p == "string" && Sm.test(p),
      G,
      M = !1;
    if (typeof p == "string" && D && ((G = p), jm))
      try {
        let ce = new URL(window.location.href),
          me = p.startsWith("//") ? new URL(ce.protocol + p) : new URL(p),
          he = ca(me.pathname, k);
        me.origin === ce.origin && he != null
          ? (p = he + me.search + me.hash)
          : (M = !0);
      } catch {
        Bt(
          !1,
          `<Link to="${p}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`,
        );
      }
    let $ = Hg(p, { relative: y }),
      [_, P, V] = jv(u, F),
      se = Av(p, {
        replace: j,
        state: L,
        target: o,
        preventScrollReset: T,
        relative: y,
        viewTransition: K,
      });
    function ae(ce) {
      (d && d(ce), ce.defaultPrevented || se(ce));
    }
    let ne = S.createElement("a", {
      ...F,
      ...V,
      href: G || $,
      onClick: M || b ? d : ae,
      ref: Tv(z, P),
      target: o,
      "data-discover": !D && h === "render" ? "true" : void 0,
    });
    return _ && !D
      ? S.createElement(S.Fragment, null, ne, S.createElement(Sv, { page: $ }))
      : ne;
  });
Em.displayName = "Link";
var Cv = S.forwardRef(function (
  {
    "aria-current": d = "page",
    caseSensitive: h = !1,
    className: u = "",
    end: y = !1,
    style: b,
    to: j,
    viewTransition: L,
    children: o,
    ...p
  },
  T,
) {
  let K = Vn(j, { relative: p.relative }),
    F = oa(),
    z = S.useContext(pi),
    { navigator: k, basename: D } = S.useContext(Yt),
    G = z != null && Bv(K) && L === !0,
    M = k.encodeLocation ? k.encodeLocation(K).pathname : K.pathname,
    $ = F.pathname,
    _ =
      z && z.navigation && z.navigation.location
        ? z.navigation.location.pathname
        : null;
  (h ||
    (($ = $.toLowerCase()),
    (_ = _ ? _.toLowerCase() : null),
    (M = M.toLowerCase())),
    _ && D && (_ = ca(_, D) || _));
  const P = M !== "/" && M.endsWith("/") ? M.length - 1 : M.length;
  let V = $ === M || (!y && $.startsWith(M) && $.charAt(P) === "/"),
    se =
      _ != null &&
      (_ === M || (!y && _.startsWith(M) && _.charAt(M.length) === "/")),
    ae = { isActive: V, isPending: se, isTransitioning: G },
    ne = V ? d : void 0,
    ce;
  typeof u == "function"
    ? (ce = u(ae))
    : (ce = [
        u,
        V ? "active" : null,
        se ? "pending" : null,
        G ? "transitioning" : null,
      ]
        .filter(Boolean)
        .join(" "));
  let me = typeof b == "function" ? b(ae) : b;
  return S.createElement(
    Em,
    {
      ...p,
      "aria-current": ne,
      className: ce,
      ref: T,
      style: me,
      to: j,
      viewTransition: L,
    },
    typeof o == "function" ? o(ae) : o,
  );
});
Cv.displayName = "NavLink";
var Ov = S.forwardRef(
  (
    {
      discover: c = "render",
      fetcherKey: d,
      navigate: h,
      reloadDocument: u,
      replace: y,
      state: b,
      method: j = fi,
      action: L,
      onSubmit: o,
      relative: p,
      preventScrollReset: T,
      viewTransition: K,
      ...F
    },
    z,
  ) => {
    let k = Dv(),
      D = kv(L, { relative: p }),
      G = j.toLowerCase() === "get" ? "get" : "post",
      M = typeof L == "string" && Sm.test(L),
      $ = (_) => {
        if ((o && o(_), _.defaultPrevented)) return;
        _.preventDefault();
        let P = _.nativeEvent.submitter,
          V = P?.getAttribute("formmethod") || j;
        k(P || _.currentTarget, {
          fetcherKey: d,
          method: V,
          navigate: h,
          replace: y,
          state: b,
          relative: p,
          preventScrollReset: T,
          viewTransition: K,
        });
      };
    return S.createElement("form", {
      ref: z,
      method: G,
      action: D,
      onSubmit: u ? o : $,
      ...F,
      "data-discover": !M && c === "render" ? "true" : void 0,
    });
  },
);
Ov.displayName = "Form";
function _v(c) {
  return `${c} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function wm(c) {
  let d = S.useContext(ql);
  return (Fe(d, _v(c)), d);
}
function Av(
  c,
  {
    target: d,
    replace: h,
    state: u,
    preventScrollReset: y,
    relative: b,
    viewTransition: j,
  } = {},
) {
  let L = nt(),
    o = oa(),
    p = Vn(c, { relative: b });
  return S.useCallback(
    (T) => {
      if (rv(T, d)) {
        T.preventDefault();
        let K = h !== void 0 ? h : Qn(o) === Qn(p);
        L(c, {
          replace: K,
          state: u,
          preventScrollReset: y,
          relative: b,
          viewTransition: j,
        });
      }
    },
    [o, L, p, h, u, d, c, y, b, j],
  );
}
var Lv = 0,
  Mv = () => `__${String(++Lv)}__`;
function Dv() {
  let { router: c } = wm("useSubmit"),
    { basename: d } = S.useContext(Yt),
    h = Ig();
  return S.useCallback(
    async (u, y = {}) => {
      let { action: b, method: j, encType: L, formData: o, body: p } = dv(u, d);
      if (y.navigate === !1) {
        let T = y.fetcherKey || Mv();
        await c.fetch(T, h, y.action || b, {
          preventScrollReset: y.preventScrollReset,
          formData: o,
          body: p,
          formMethod: y.method || j,
          formEncType: y.encType || L,
          flushSync: y.flushSync,
        });
      } else
        await c.navigate(y.action || b, {
          preventScrollReset: y.preventScrollReset,
          formData: o,
          body: p,
          formMethod: y.method || j,
          formEncType: y.encType || L,
          replace: y.replace,
          state: y.state,
          fromRouteId: h,
          flushSync: y.flushSync,
          viewTransition: y.viewTransition,
        });
    },
    [c, d, h],
  );
}
function kv(c, { relative: d } = {}) {
  let { basename: h } = S.useContext(Yt),
    u = S.useContext(Qt);
  Fe(u, "useFormAction must be used inside a RouteContext");
  let [y] = u.matches.slice(-1),
    b = { ...Vn(c || ".", { relative: d }) },
    j = oa();
  if (c == null) {
    b.search = j.search;
    let L = new URLSearchParams(b.search),
      o = L.getAll("index");
    if (o.some((T) => T === "")) {
      (L.delete("index"),
        o.filter((K) => K).forEach((K) => L.append("index", K)));
      let T = L.toString();
      b.search = T ? `?${T}` : "";
    }
  }
  return (
    (!c || c === ".") &&
      y.route.index &&
      (b.search = b.search ? b.search.replace(/^\?/, "?index&") : "?index"),
    h !== "/" && (b.pathname = b.pathname === "/" ? h : ia([h, b.pathname])),
    Qn(b)
  );
}
function Bv(c, d = {}) {
  let h = S.useContext(pm);
  Fe(
    h != null,
    "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?",
  );
  let { basename: u } = wm("useViewTransitionState"),
    y = Vn(c, { relative: d.relative });
  if (!h.isTransitioning) return !1;
  let b = ca(h.currentLocation.pathname, u) || h.currentLocation.pathname,
    j = ca(h.nextLocation.pathname, u) || h.nextLocation.pathname;
  return hi(y.pathname, j) != null || hi(y.pathname, b) != null;
}
[...bv];
function Tm(c) {
  var d,
    h,
    u = "";
  if (typeof c == "string" || typeof c == "number") u += c;
  else if (typeof c == "object")
    if (Array.isArray(c)) {
      var y = c.length;
      for (d = 0; d < y; d++)
        c[d] && (h = Tm(c[d])) && (u && (u += " "), (u += h));
    } else for (h in c) c[h] && (u && (u += " "), (u += h));
  return u;
}
function Ja() {
  for (var c, d, h = 0, u = "", y = arguments.length; h < y; h++)
    (c = arguments[h]) && (d = Tm(c)) && (u && (u += " "), (u += d));
  return u;
}
function zv(c) {
  if (typeof document > "u") return;
  let d = document.head || document.getElementsByTagName("head")[0],
    h = document.createElement("style");
  ((h.type = "text/css"),
    d.firstChild ? d.insertBefore(h, d.firstChild) : d.appendChild(h),
    h.styleSheet
      ? (h.styleSheet.cssText = c)
      : h.appendChild(document.createTextNode(c)));
}
zv(`:root{--toastify-color-light: #fff;--toastify-color-dark: #121212;--toastify-color-info: #3498db;--toastify-color-success: #07bc0c;--toastify-color-warning: #f1c40f;--toastify-color-error: hsl(6, 78%, 57%);--toastify-color-transparent: rgba(255, 255, 255, .7);--toastify-icon-color-info: var(--toastify-color-info);--toastify-icon-color-success: var(--toastify-color-success);--toastify-icon-color-warning: var(--toastify-color-warning);--toastify-icon-color-error: var(--toastify-color-error);--toastify-container-width: fit-content;--toastify-toast-width: 320px;--toastify-toast-offset: 16px;--toastify-toast-top: max(var(--toastify-toast-offset), env(safe-area-inset-top));--toastify-toast-right: max(var(--toastify-toast-offset), env(safe-area-inset-right));--toastify-toast-left: max(var(--toastify-toast-offset), env(safe-area-inset-left));--toastify-toast-bottom: max(var(--toastify-toast-offset), env(safe-area-inset-bottom));--toastify-toast-background: #fff;--toastify-toast-padding: 14px;--toastify-toast-min-height: 64px;--toastify-toast-max-height: 800px;--toastify-toast-bd-radius: 6px;--toastify-toast-shadow: 0px 4px 12px rgba(0, 0, 0, .1);--toastify-font-family: sans-serif;--toastify-z-index: 9999;--toastify-text-color-light: #757575;--toastify-text-color-dark: #fff;--toastify-text-color-info: #fff;--toastify-text-color-success: #fff;--toastify-text-color-warning: #fff;--toastify-text-color-error: #fff;--toastify-spinner-color: #616161;--toastify-spinner-color-empty-area: #e0e0e0;--toastify-color-progress-light: linear-gradient(to right, #4cd964, #5ac8fa, #007aff, #34aadc, #5856d6, #ff2d55);--toastify-color-progress-dark: #bb86fc;--toastify-color-progress-info: var(--toastify-color-info);--toastify-color-progress-success: var(--toastify-color-success);--toastify-color-progress-warning: var(--toastify-color-warning);--toastify-color-progress-error: var(--toastify-color-error);--toastify-color-progress-bgo: .2}.Toastify__toast-container{z-index:var(--toastify-z-index);-webkit-transform:translate3d(0,0,var(--toastify-z-index));position:fixed;width:var(--toastify-container-width);box-sizing:border-box;color:#fff;display:flex;flex-direction:column}.Toastify__toast-container--top-left{top:var(--toastify-toast-top);left:var(--toastify-toast-left)}.Toastify__toast-container--top-center{top:var(--toastify-toast-top);left:50%;transform:translate(-50%);align-items:center}.Toastify__toast-container--top-right{top:var(--toastify-toast-top);right:var(--toastify-toast-right);align-items:end}.Toastify__toast-container--bottom-left{bottom:var(--toastify-toast-bottom);left:var(--toastify-toast-left)}.Toastify__toast-container--bottom-center{bottom:var(--toastify-toast-bottom);left:50%;transform:translate(-50%);align-items:center}.Toastify__toast-container--bottom-right{bottom:var(--toastify-toast-bottom);right:var(--toastify-toast-right);align-items:end}.Toastify__toast{--y: 0;position:relative;touch-action:none;width:var(--toastify-toast-width);min-height:var(--toastify-toast-min-height);box-sizing:border-box;margin-bottom:1rem;padding:var(--toastify-toast-padding);border-radius:var(--toastify-toast-bd-radius);box-shadow:var(--toastify-toast-shadow);max-height:var(--toastify-toast-max-height);font-family:var(--toastify-font-family);z-index:0;display:flex;flex:1 auto;align-items:center;word-break:break-word}@media only screen and (max-width: 480px){.Toastify__toast-container{width:100vw;left:env(safe-area-inset-left);margin:0}.Toastify__toast-container--top-left,.Toastify__toast-container--top-center,.Toastify__toast-container--top-right{top:env(safe-area-inset-top);transform:translate(0)}.Toastify__toast-container--bottom-left,.Toastify__toast-container--bottom-center,.Toastify__toast-container--bottom-right{bottom:env(safe-area-inset-bottom);transform:translate(0)}.Toastify__toast-container--rtl{right:env(safe-area-inset-right);left:initial}.Toastify__toast{--toastify-toast-width: 100%;margin-bottom:0;border-radius:0}}.Toastify__toast-container[data-stacked=true]{width:var(--toastify-toast-width)}.Toastify__toast--stacked{position:absolute;width:100%;transform:translate3d(0,var(--y),0) scale(var(--s));transition:transform .3s}.Toastify__toast--stacked[data-collapsed] .Toastify__toast-body,.Toastify__toast--stacked[data-collapsed] .Toastify__close-button{transition:opacity .1s}.Toastify__toast--stacked[data-collapsed=false]{overflow:visible}.Toastify__toast--stacked[data-collapsed=true]:not(:last-child)>*{opacity:0}.Toastify__toast--stacked:after{content:"";position:absolute;left:0;right:0;height:calc(var(--g) * 1px);bottom:100%}.Toastify__toast--stacked[data-pos=top]{top:0}.Toastify__toast--stacked[data-pos=bot]{bottom:0}.Toastify__toast--stacked[data-pos=bot].Toastify__toast--stacked:before{transform-origin:top}.Toastify__toast--stacked[data-pos=top].Toastify__toast--stacked:before{transform-origin:bottom}.Toastify__toast--stacked:before{content:"";position:absolute;left:0;right:0;bottom:0;height:100%;transform:scaleY(3);z-index:-1}.Toastify__toast--rtl{direction:rtl}.Toastify__toast--close-on-click{cursor:pointer}.Toastify__toast-icon{margin-inline-end:10px;width:22px;flex-shrink:0;display:flex}.Toastify--animate{animation-fill-mode:both;animation-duration:.5s}.Toastify--animate-icon{animation-fill-mode:both;animation-duration:.3s}.Toastify__toast-theme--dark{background:var(--toastify-color-dark);color:var(--toastify-text-color-dark)}.Toastify__toast-theme--light,.Toastify__toast-theme--colored.Toastify__toast--default{background:var(--toastify-color-light);color:var(--toastify-text-color-light)}.Toastify__toast-theme--colored.Toastify__toast--info{color:var(--toastify-text-color-info);background:var(--toastify-color-info)}.Toastify__toast-theme--colored.Toastify__toast--success{color:var(--toastify-text-color-success);background:var(--toastify-color-success)}.Toastify__toast-theme--colored.Toastify__toast--warning{color:var(--toastify-text-color-warning);background:var(--toastify-color-warning)}.Toastify__toast-theme--colored.Toastify__toast--error{color:var(--toastify-text-color-error);background:var(--toastify-color-error)}.Toastify__progress-bar-theme--light{background:var(--toastify-color-progress-light)}.Toastify__progress-bar-theme--dark{background:var(--toastify-color-progress-dark)}.Toastify__progress-bar--info{background:var(--toastify-color-progress-info)}.Toastify__progress-bar--success{background:var(--toastify-color-progress-success)}.Toastify__progress-bar--warning{background:var(--toastify-color-progress-warning)}.Toastify__progress-bar--error{background:var(--toastify-color-progress-error)}.Toastify__progress-bar-theme--colored.Toastify__progress-bar--info,.Toastify__progress-bar-theme--colored.Toastify__progress-bar--success,.Toastify__progress-bar-theme--colored.Toastify__progress-bar--warning,.Toastify__progress-bar-theme--colored.Toastify__progress-bar--error{background:var(--toastify-color-transparent)}.Toastify__close-button{color:#fff;position:absolute;top:6px;right:6px;background:transparent;outline:none;border:none;padding:0;cursor:pointer;opacity:.7;transition:.3s ease;z-index:1}.Toastify__toast--rtl .Toastify__close-button{left:6px;right:unset}.Toastify__close-button--light{color:#000;opacity:.3}.Toastify__close-button>svg{fill:currentColor;height:16px;width:14px}.Toastify__close-button:hover,.Toastify__close-button:focus{opacity:1}@keyframes Toastify__trackProgress{0%{transform:scaleX(1)}to{transform:scaleX(0)}}.Toastify__progress-bar{position:absolute;bottom:0;left:0;width:100%;height:100%;z-index:1;opacity:.7;transform-origin:left}.Toastify__progress-bar--animated{animation:Toastify__trackProgress linear 1 forwards}.Toastify__progress-bar--controlled{transition:transform .2s}.Toastify__progress-bar--rtl{right:0;left:initial;transform-origin:right;border-bottom-left-radius:initial}.Toastify__progress-bar--wrp{position:absolute;overflow:hidden;bottom:0;left:0;width:100%;height:5px;border-bottom-left-radius:var(--toastify-toast-bd-radius);border-bottom-right-radius:var(--toastify-toast-bd-radius)}.Toastify__progress-bar--wrp[data-hidden=true]{opacity:0}.Toastify__progress-bar--bg{opacity:var(--toastify-color-progress-bgo);width:100%;height:100%}.Toastify__spinner{width:20px;height:20px;box-sizing:border-box;border:2px solid;border-radius:100%;border-color:var(--toastify-spinner-color-empty-area);border-right-color:var(--toastify-spinner-color);animation:Toastify__spin .65s linear infinite}@keyframes Toastify__bounceInRight{0%,60%,75%,90%,to{animation-timing-function:cubic-bezier(.215,.61,.355,1)}0%{opacity:0;transform:translate3d(3000px,0,0)}60%{opacity:1;transform:translate3d(-25px,0,0)}75%{transform:translate3d(10px,0,0)}90%{transform:translate3d(-5px,0,0)}to{transform:none}}@keyframes Toastify__bounceOutRight{20%{opacity:1;transform:translate3d(-20px,var(--y),0)}to{opacity:0;transform:translate3d(2000px,var(--y),0)}}@keyframes Toastify__bounceInLeft{0%,60%,75%,90%,to{animation-timing-function:cubic-bezier(.215,.61,.355,1)}0%{opacity:0;transform:translate3d(-3000px,0,0)}60%{opacity:1;transform:translate3d(25px,0,0)}75%{transform:translate3d(-10px,0,0)}90%{transform:translate3d(5px,0,0)}to{transform:none}}@keyframes Toastify__bounceOutLeft{20%{opacity:1;transform:translate3d(20px,var(--y),0)}to{opacity:0;transform:translate3d(-2000px,var(--y),0)}}@keyframes Toastify__bounceInUp{0%,60%,75%,90%,to{animation-timing-function:cubic-bezier(.215,.61,.355,1)}0%{opacity:0;transform:translate3d(0,3000px,0)}60%{opacity:1;transform:translate3d(0,-20px,0)}75%{transform:translate3d(0,10px,0)}90%{transform:translate3d(0,-5px,0)}to{transform:translateZ(0)}}@keyframes Toastify__bounceOutUp{20%{transform:translate3d(0,calc(var(--y) - 10px),0)}40%,45%{opacity:1;transform:translate3d(0,calc(var(--y) + 20px),0)}to{opacity:0;transform:translate3d(0,-2000px,0)}}@keyframes Toastify__bounceInDown{0%,60%,75%,90%,to{animation-timing-function:cubic-bezier(.215,.61,.355,1)}0%{opacity:0;transform:translate3d(0,-3000px,0)}60%{opacity:1;transform:translate3d(0,25px,0)}75%{transform:translate3d(0,-10px,0)}90%{transform:translate3d(0,5px,0)}to{transform:none}}@keyframes Toastify__bounceOutDown{20%{transform:translate3d(0,calc(var(--y) - 10px),0)}40%,45%{opacity:1;transform:translate3d(0,calc(var(--y) + 20px),0)}to{opacity:0;transform:translate3d(0,2000px,0)}}.Toastify__bounce-enter--top-left,.Toastify__bounce-enter--bottom-left{animation-name:Toastify__bounceInLeft}.Toastify__bounce-enter--top-right,.Toastify__bounce-enter--bottom-right{animation-name:Toastify__bounceInRight}.Toastify__bounce-enter--top-center{animation-name:Toastify__bounceInDown}.Toastify__bounce-enter--bottom-center{animation-name:Toastify__bounceInUp}.Toastify__bounce-exit--top-left,.Toastify__bounce-exit--bottom-left{animation-name:Toastify__bounceOutLeft}.Toastify__bounce-exit--top-right,.Toastify__bounce-exit--bottom-right{animation-name:Toastify__bounceOutRight}.Toastify__bounce-exit--top-center{animation-name:Toastify__bounceOutUp}.Toastify__bounce-exit--bottom-center{animation-name:Toastify__bounceOutDown}@keyframes Toastify__zoomIn{0%{opacity:0;transform:scale3d(.3,.3,.3)}50%{opacity:1}}@keyframes Toastify__zoomOut{0%{opacity:1}50%{opacity:0;transform:translate3d(0,var(--y),0) scale3d(.3,.3,.3)}to{opacity:0}}.Toastify__zoom-enter{animation-name:Toastify__zoomIn}.Toastify__zoom-exit{animation-name:Toastify__zoomOut}@keyframes Toastify__flipIn{0%{transform:perspective(400px) rotateX(90deg);animation-timing-function:ease-in;opacity:0}40%{transform:perspective(400px) rotateX(-20deg);animation-timing-function:ease-in}60%{transform:perspective(400px) rotateX(10deg);opacity:1}80%{transform:perspective(400px) rotateX(-5deg)}to{transform:perspective(400px)}}@keyframes Toastify__flipOut{0%{transform:translate3d(0,var(--y),0) perspective(400px)}30%{transform:translate3d(0,var(--y),0) perspective(400px) rotateX(-20deg);opacity:1}to{transform:translate3d(0,var(--y),0) perspective(400px) rotateX(90deg);opacity:0}}.Toastify__flip-enter{animation-name:Toastify__flipIn}.Toastify__flip-exit{animation-name:Toastify__flipOut}@keyframes Toastify__slideInRight{0%{transform:translate3d(110%,0,0);visibility:visible}to{transform:translate3d(0,var(--y),0)}}@keyframes Toastify__slideInLeft{0%{transform:translate3d(-110%,0,0);visibility:visible}to{transform:translate3d(0,var(--y),0)}}@keyframes Toastify__slideInUp{0%{transform:translate3d(0,110%,0);visibility:visible}to{transform:translate3d(0,var(--y),0)}}@keyframes Toastify__slideInDown{0%{transform:translate3d(0,-110%,0);visibility:visible}to{transform:translate3d(0,var(--y),0)}}@keyframes Toastify__slideOutRight{0%{transform:translate3d(0,var(--y),0)}to{visibility:hidden;transform:translate3d(110%,var(--y),0)}}@keyframes Toastify__slideOutLeft{0%{transform:translate3d(0,var(--y),0)}to{visibility:hidden;transform:translate3d(-110%,var(--y),0)}}@keyframes Toastify__slideOutDown{0%{transform:translate3d(0,var(--y),0)}to{visibility:hidden;transform:translate3d(0,500px,0)}}@keyframes Toastify__slideOutUp{0%{transform:translate3d(0,var(--y),0)}to{visibility:hidden;transform:translate3d(0,-500px,0)}}.Toastify__slide-enter--top-left,.Toastify__slide-enter--bottom-left{animation-name:Toastify__slideInLeft}.Toastify__slide-enter--top-right,.Toastify__slide-enter--bottom-right{animation-name:Toastify__slideInRight}.Toastify__slide-enter--top-center{animation-name:Toastify__slideInDown}.Toastify__slide-enter--bottom-center{animation-name:Toastify__slideInUp}.Toastify__slide-exit--top-left,.Toastify__slide-exit--bottom-left{animation-name:Toastify__slideOutLeft;animation-timing-function:ease-in;animation-duration:.3s}.Toastify__slide-exit--top-right,.Toastify__slide-exit--bottom-right{animation-name:Toastify__slideOutRight;animation-timing-function:ease-in;animation-duration:.3s}.Toastify__slide-exit--top-center{animation-name:Toastify__slideOutUp;animation-timing-function:ease-in;animation-duration:.3s}.Toastify__slide-exit--bottom-center{animation-name:Toastify__slideOutDown;animation-timing-function:ease-in;animation-duration:.3s}@keyframes Toastify__spin{0%{transform:rotate(0)}to{transform:rotate(360deg)}}
`);
var Kn = (c) => typeof c == "number" && !isNaN(c),
  el = (c) => typeof c == "string",
  ra = (c) => typeof c == "function",
  Fv = (c) => el(c) || Kn(c),
  Wr = (c) => (el(c) || ra(c) ? c : null),
  Uv = (c, d) => (c === !1 || (Kn(c) && c > 0) ? c : d),
  Yr = (c) => S.isValidElement(c) || el(c) || ra(c) || Kn(c);
function Hv(c, d, h = 300) {
  let { scrollHeight: u, style: y } = c;
  requestAnimationFrame(() => {
    ((y.minHeight = "initial"),
      (y.height = u + "px"),
      (y.transition = `all ${h}ms`),
      requestAnimationFrame(() => {
        ((y.height = "0"),
          (y.padding = "0"),
          (y.margin = "0"),
          setTimeout(d, h));
      }));
  });
}
function qv({
  enter: c,
  exit: d,
  appendPosition: h = !1,
  collapse: u = !0,
  collapseDuration: y = 300,
}) {
  return function ({
    children: b,
    position: j,
    preventExitTransition: L,
    done: o,
    nodeRef: p,
    isIn: T,
    playToast: K,
  }) {
    let F = h ? `${c}--${j}` : c,
      z = h ? `${d}--${j}` : d,
      k = S.useRef(0);
    return (
      S.useLayoutEffect(() => {
        let D = p.current,
          G = F.split(" "),
          M = ($) => {
            $.target === p.current &&
              (K(),
              D.removeEventListener("animationend", M),
              D.removeEventListener("animationcancel", M),
              k.current === 0 &&
                $.type !== "animationcancel" &&
                D.classList.remove(...G));
          };
        (D.classList.add(...G),
          D.addEventListener("animationend", M),
          D.addEventListener("animationcancel", M));
      }, []),
      S.useEffect(() => {
        let D = p.current,
          G = () => {
            (D.removeEventListener("animationend", G), u ? Hv(D, o, y) : o());
          };
        T ||
          (L
            ? G()
            : ((k.current = 1),
              (D.className += ` ${z}`),
              D.addEventListener("animationend", G)));
      }, [T]),
      ke.createElement(ke.Fragment, null, b)
    );
  };
}
function rm(c, d) {
  return {
    content: Rm(c.content, c.props),
    containerId: c.props.containerId,
    id: c.props.toastId,
    theme: c.props.theme,
    type: c.props.type,
    data: c.props.data || {},
    isLoading: c.props.isLoading,
    icon: c.props.icon,
    reason: c.removalReason,
    status: d,
  };
}
function Rm(c, d, h = !1) {
  return S.isValidElement(c) && !el(c.type)
    ? S.cloneElement(c, {
        closeToast: d.closeToast,
        toastProps: d,
        data: d.data,
        isPaused: h,
      })
    : ra(c)
      ? c({
          closeToast: d.closeToast,
          toastProps: d,
          data: d.data,
          isPaused: h,
        })
      : c;
}
function Wv({ closeToast: c, theme: d, ariaLabel: h = "close" }) {
  return ke.createElement(
    "button",
    {
      className: `Toastify__close-button Toastify__close-button--${d}`,
      type: "button",
      onClick: (u) => {
        (u.stopPropagation(), c(!0));
      },
      "aria-label": h,
    },
    ke.createElement(
      "svg",
      { "aria-hidden": "true", viewBox: "0 0 14 16" },
      ke.createElement("path", {
        fillRule: "evenodd",
        d: "M7.71 8.23l3.75 3.75-1.48 1.48-3.75-3.75-3.75 3.75L1 11.98l3.75-3.75L1 4.48 2.48 3l3.75 3.75L9.98 3l1.48 1.48-3.75 3.75z",
      }),
    ),
  );
}
function Yv({
  delay: c,
  isRunning: d,
  closeToast: h,
  type: u = "default",
  hide: y,
  className: b,
  controlledProgress: j,
  progress: L,
  rtl: o,
  isIn: p,
  theme: T,
}) {
  let K = y || (j && L === 0),
    F = {
      animationDuration: `${c}ms`,
      animationPlayState: d ? "running" : "paused",
    };
  j && (F.transform = `scaleX(${L})`);
  let z = Ja(
      "Toastify__progress-bar",
      j
        ? "Toastify__progress-bar--controlled"
        : "Toastify__progress-bar--animated",
      `Toastify__progress-bar-theme--${T}`,
      `Toastify__progress-bar--${u}`,
      { "Toastify__progress-bar--rtl": o },
    ),
    k = ra(b) ? b({ rtl: o, type: u, defaultClassName: z }) : Ja(z, b),
    D = {
      [j && L >= 1 ? "onTransitionEnd" : "onAnimationEnd"]:
        j && L < 1
          ? null
          : () => {
              p && h();
            },
    };
  return ke.createElement(
    "div",
    { className: "Toastify__progress-bar--wrp", "data-hidden": K },
    ke.createElement("div", {
      className: `Toastify__progress-bar--bg Toastify__progress-bar-theme--${T} Toastify__progress-bar--${u}`,
    }),
    ke.createElement("div", {
      role: "progressbar",
      "aria-hidden": K ? "true" : "false",
      "aria-label": "notification timer",
      className: k,
      style: F,
      ...D,
    }),
  );
}
var Qv = 1,
  Cm = () => `${Qv++}`;
function Gv(c, d, h) {
  let u = 1,
    y = 0,
    b = [],
    j = [],
    L = d,
    o = new Map(),
    p = new Set(),
    T = ($) => (p.add($), () => p.delete($)),
    K = () => {
      ((j = Array.from(o.values())), p.forEach(($) => $()));
    },
    F = ({ containerId: $, toastId: _, updateId: P }) => {
      let V = $ ? $ !== c : c !== 1,
        se = o.has(_) && P == null;
      return V || se;
    },
    z = ($, _) => {
      o.forEach((P) => {
        var V;
        (_ == null || _ === P.props.toastId) &&
          ((V = P.toggle) == null || V.call(P, $));
      });
    },
    k = ($) => {
      var _, P;
      ((P = (_ = $.props) == null ? void 0 : _.onClose) == null ||
        P.call(_, $.removalReason),
        ($.isActive = !1));
    },
    D = ($) => {
      if ($ == null) o.forEach(k);
      else {
        let _ = o.get($);
        _ && k(_);
      }
      K();
    },
    G = () => {
      ((y -= b.length), (b = []));
    },
    M = ($) => {
      var _, P;
      let { toastId: V, updateId: se } = $.props,
        ae = se == null;
      ($.staleId && o.delete($.staleId),
        ($.isActive = !0),
        o.set(V, $),
        K(),
        h(rm($, ae ? "added" : "updated")),
        ae && ((P = (_ = $.props).onOpen) == null || P.call(_)));
    };
  return {
    id: c,
    props: L,
    observe: T,
    toggle: z,
    removeToast: D,
    toasts: o,
    clearQueue: G,
    buildToast: ($, _) => {
      if (F(_)) return;
      let { toastId: P, updateId: V, data: se, staleId: ae, delay: ne } = _,
        ce = V == null;
      ce && y++;
      let me = {
        ...L,
        style: L.toastStyle,
        key: u++,
        ...Object.fromEntries(
          Object.entries(_).filter(([de, ye]) => ye != null),
        ),
        toastId: P,
        updateId: V,
        data: se,
        isIn: !1,
        className: Wr(_.className || L.toastClassName),
        progressClassName: Wr(_.progressClassName || L.progressClassName),
        autoClose: _.isLoading ? !1 : Uv(_.autoClose, L.autoClose),
        closeToast(de) {
          ((o.get(P).removalReason = de), D(P));
        },
        deleteToast() {
          let de = o.get(P);
          if (de != null) {
            if (
              (h(rm(de, "removed")),
              o.delete(P),
              y--,
              y < 0 && (y = 0),
              b.length > 0)
            ) {
              M(b.shift());
              return;
            }
            K();
          }
        },
      };
      ((me.closeButton = L.closeButton),
        _.closeButton === !1 || Yr(_.closeButton)
          ? (me.closeButton = _.closeButton)
          : _.closeButton === !0 &&
            (me.closeButton = Yr(L.closeButton) ? L.closeButton : !0));
      let he = { content: $, props: me, staleId: ae };
      L.limit && L.limit > 0 && y > L.limit && ce
        ? b.push(he)
        : Kn(ne)
          ? setTimeout(() => {
              M(he);
            }, ne)
          : M(he);
    },
    setProps($) {
      L = $;
    },
    setToggle: ($, _) => {
      let P = o.get($);
      P && (P.toggle = _);
    },
    isToastActive: ($) => {
      var _;
      return (_ = o.get($)) == null ? void 0 : _.isActive;
    },
    getSnapshot: () => j,
  };
}
var ct = new Map(),
  Gn = [],
  Qr = new Set(),
  Pv = (c) => Qr.forEach((d) => d(c)),
  Om = () => ct.size > 0;
function Xv() {
  (Gn.forEach((c) => Am(c.content, c.options)), (Gn = []));
}
var Vv = (c, { containerId: d }) => {
  var h;
  return (h = ct.get(d || 1)) == null ? void 0 : h.toasts.get(c);
};
function _m(c, d) {
  var h;
  if (d) return !!((h = ct.get(d)) != null && h.isToastActive(c));
  let u = !1;
  return (
    ct.forEach((y) => {
      y.isToastActive(c) && (u = !0);
    }),
    u
  );
}
function Kv(c) {
  if (!Om()) {
    Gn = Gn.filter((d) => c != null && d.options.toastId !== c);
    return;
  }
  if (c == null || Fv(c))
    ct.forEach((d) => {
      d.removeToast(c);
    });
  else if (c && ("containerId" in c || "id" in c)) {
    let d = ct.get(c.containerId);
    d
      ? d.removeToast(c.id)
      : ct.forEach((h) => {
          h.removeToast(c.id);
        });
  }
}
var Zv = (c = {}) => {
  ct.forEach((d) => {
    d.props.limit &&
      (!c.containerId || d.id === c.containerId) &&
      d.clearQueue();
  });
};
function Am(c, d) {
  Yr(c) &&
    (Om() || Gn.push({ content: c, options: d }),
    ct.forEach((h) => {
      h.buildToast(c, d);
    }));
}
function $v(c) {
  var d;
  (d = ct.get(c.containerId || 1)) == null || d.setToggle(c.id, c.fn);
}
function Lm(c, d) {
  ct.forEach((h) => {
    (d == null || !(d != null && d.containerId) || d?.containerId === h.id) &&
      h.toggle(c, d?.id);
  });
}
function Iv(c) {
  let d = c.containerId || 1;
  return {
    subscribe(h) {
      let u = Gv(d, c, Pv);
      ct.set(d, u);
      let y = u.observe(h);
      return (
        Xv(),
        () => {
          (y(), ct.delete(d));
        }
      );
    },
    setProps(h) {
      var u;
      (u = ct.get(d)) == null || u.setProps(h);
    },
    getSnapshot() {
      var h;
      return (h = ct.get(d)) == null ? void 0 : h.getSnapshot();
    },
  };
}
function Jv(c) {
  return (
    Qr.add(c),
    () => {
      Qr.delete(c);
    }
  );
}
function ey(c) {
  return c && (el(c.toastId) || Kn(c.toastId)) ? c.toastId : Cm();
}
function Zn(c, d) {
  return (Am(c, d), d.toastId);
}
function vi(c, d) {
  return { ...d, type: (d && d.type) || c, toastId: ey(d) };
}
function yi(c) {
  return (d, h) => Zn(d, vi(c, h));
}
function U(c, d) {
  return Zn(c, vi("default", d));
}
U.loading = (c, d) =>
  Zn(
    c,
    vi("default", {
      isLoading: !0,
      autoClose: !1,
      closeOnClick: !1,
      closeButton: !1,
      draggable: !1,
      ...d,
    }),
  );
function ty(c, { pending: d, error: h, success: u }, y) {
  let b;
  d && (b = el(d) ? U.loading(d, y) : U.loading(d.render, { ...y, ...d }));
  let j = {
      isLoading: null,
      autoClose: null,
      closeOnClick: null,
      closeButton: null,
      draggable: null,
    },
    L = (p, T, K) => {
      if (T == null) {
        U.dismiss(b);
        return;
      }
      let F = { type: p, ...j, ...y, data: K },
        z = el(T) ? { render: T } : T;
      return (b ? U.update(b, { ...F, ...z }) : U(z.render, { ...F, ...z }), K);
    },
    o = ra(c) ? c() : c;
  return (o.then((p) => L("success", u, p)).catch((p) => L("error", h, p)), o);
}
U.promise = ty;
U.success = yi("success");
U.info = yi("info");
U.error = yi("error");
U.warning = yi("warning");
U.warn = U.warning;
U.dark = (c, d) => Zn(c, vi("default", { theme: "dark", ...d }));
function ay(c) {
  Kv(c);
}
U.dismiss = ay;
U.clearWaitingQueue = Zv;
U.isActive = _m;
U.update = (c, d = {}) => {
  let h = Vv(c, d);
  if (h) {
    let { props: u, content: y } = h,
      b = { delay: 100, ...u, ...d, toastId: d.toastId || c, updateId: Cm() };
    b.toastId !== c && (b.staleId = c);
    let j = b.render || y;
    (delete b.render, Zn(j, b));
  }
};
U.done = (c) => {
  U.update(c, { progress: 1 });
};
U.onChange = Jv;
U.play = (c) => Lm(!0, c);
U.pause = (c) => Lm(!1, c);
function ly(c) {
  var d;
  let { subscribe: h, getSnapshot: u, setProps: y } = S.useRef(Iv(c)).current;
  y(c);
  let b = (d = S.useSyncExternalStore(h, u, u)) == null ? void 0 : d.slice();
  function j(L) {
    if (!b) return [];
    let o = new Map();
    return (
      c.newestOnTop && b.reverse(),
      b.forEach((p) => {
        let { position: T } = p.props;
        (o.has(T) || o.set(T, []), o.get(T).push(p));
      }),
      Array.from(o, (p) => L(p[0], p[1]))
    );
  }
  return { getToastToRender: j, isToastActive: _m, count: b?.length };
}
function ny(c) {
  let [d, h] = S.useState(!1),
    [u, y] = S.useState(!1),
    b = S.useRef(null),
    j = S.useRef({
      start: 0,
      delta: 0,
      removalDistance: 0,
      canCloseOnClick: !0,
      canDrag: !1,
      didMove: !1,
    }).current,
    {
      autoClose: L,
      pauseOnHover: o,
      closeToast: p,
      onClick: T,
      closeOnClick: K,
    } = c;
  ($v({ id: c.toastId, containerId: c.containerId, fn: h }),
    S.useEffect(() => {
      if (c.pauseOnFocusLoss)
        return (
          F(),
          () => {
            z();
          }
        );
    }, [c.pauseOnFocusLoss]));
  function F() {
    (document.hasFocus() || M(),
      window.addEventListener("focus", G),
      window.addEventListener("blur", M));
  }
  function z() {
    (window.removeEventListener("focus", G),
      window.removeEventListener("blur", M));
  }
  function k(ae) {
    if (c.draggable === !0 || c.draggable === ae.pointerType) {
      $();
      let ne = b.current;
      ((j.canCloseOnClick = !0),
        (j.canDrag = !0),
        (ne.style.transition = "none"),
        c.draggableDirection === "x"
          ? ((j.start = ae.clientX),
            (j.removalDistance = ne.offsetWidth * (c.draggablePercent / 100)))
          : ((j.start = ae.clientY),
            (j.removalDistance =
              (ne.offsetHeight *
                (c.draggablePercent === 80
                  ? c.draggablePercent * 1.5
                  : c.draggablePercent)) /
              100)));
    }
  }
  function D(ae) {
    let {
      top: ne,
      bottom: ce,
      left: me,
      right: he,
    } = b.current.getBoundingClientRect();
    ae.nativeEvent.type !== "touchend" &&
    c.pauseOnHover &&
    ae.clientX >= me &&
    ae.clientX <= he &&
    ae.clientY >= ne &&
    ae.clientY <= ce
      ? M()
      : G();
  }
  function G() {
    h(!0);
  }
  function M() {
    h(!1);
  }
  function $() {
    ((j.didMove = !1),
      document.addEventListener("pointermove", P),
      document.addEventListener("pointerup", V));
  }
  function _() {
    (document.removeEventListener("pointermove", P),
      document.removeEventListener("pointerup", V));
  }
  function P(ae) {
    let ne = b.current;
    if (j.canDrag && ne) {
      ((j.didMove = !0),
        d && M(),
        c.draggableDirection === "x"
          ? (j.delta = ae.clientX - j.start)
          : (j.delta = ae.clientY - j.start),
        j.start !== ae.clientX && (j.canCloseOnClick = !1));
      let ce =
        c.draggableDirection === "x"
          ? `${j.delta}px, var(--y)`
          : `0, calc(${j.delta}px + var(--y))`;
      ((ne.style.transform = `translate3d(${ce},0)`),
        (ne.style.opacity = `${1 - Math.abs(j.delta / j.removalDistance)}`));
    }
  }
  function V() {
    _();
    let ae = b.current;
    if (j.canDrag && j.didMove && ae) {
      if (((j.canDrag = !1), Math.abs(j.delta) > j.removalDistance)) {
        (y(!0), c.closeToast(!0), c.collapseAll());
        return;
      }
      ((ae.style.transition = "transform 0.2s, opacity 0.2s"),
        ae.style.removeProperty("transform"),
        ae.style.removeProperty("opacity"));
    }
  }
  let se = { onPointerDown: k, onPointerUp: D };
  return (
    L && o && ((se.onMouseEnter = M), c.stacked || (se.onMouseLeave = G)),
    K &&
      (se.onClick = (ae) => {
        (T && T(ae), j.canCloseOnClick && p(!0));
      }),
    {
      playToast: G,
      pauseToast: M,
      isRunning: d,
      preventExitTransition: u,
      toastRef: b,
      eventHandlers: se,
    }
  );
}
var sy = typeof window < "u" ? S.useLayoutEffect : S.useEffect,
  bi = ({ theme: c, type: d, isLoading: h, ...u }) =>
    ke.createElement("svg", {
      viewBox: "0 0 24 24",
      width: "100%",
      height: "100%",
      fill:
        c === "colored" ? "currentColor" : `var(--toastify-icon-color-${d})`,
      ...u,
    });
function iy(c) {
  return ke.createElement(
    bi,
    { ...c },
    ke.createElement("path", {
      d: "M23.32 17.191L15.438 2.184C14.728.833 13.416 0 11.996 0c-1.42 0-2.733.833-3.443 2.184L.533 17.448a4.744 4.744 0 000 4.368C1.243 23.167 2.555 24 3.975 24h16.05C22.22 24 24 22.044 24 19.632c0-.904-.251-1.746-.68-2.44zm-9.622 1.46c0 1.033-.724 1.823-1.698 1.823s-1.698-.79-1.698-1.822v-.043c0-1.028.724-1.822 1.698-1.822s1.698.79 1.698 1.822v.043zm.039-12.285l-.84 8.06c-.057.581-.408.943-.897.943-.49 0-.84-.367-.896-.942l-.84-8.065c-.057-.624.25-1.095.779-1.095h1.91c.528.005.84.476.784 1.1z",
    }),
  );
}
function cy(c) {
  return ke.createElement(
    bi,
    { ...c },
    ke.createElement("path", {
      d: "M12 0a12 12 0 1012 12A12.013 12.013 0 0012 0zm.25 5a1.5 1.5 0 11-1.5 1.5 1.5 1.5 0 011.5-1.5zm2.25 13.5h-4a1 1 0 010-2h.75a.25.25 0 00.25-.25v-4.5a.25.25 0 00-.25-.25h-.75a1 1 0 010-2h1a2 2 0 012 2v4.75a.25.25 0 00.25.25h.75a1 1 0 110 2z",
    }),
  );
}
function ry(c) {
  return ke.createElement(
    bi,
    { ...c },
    ke.createElement("path", {
      d: "M12 0a12 12 0 1012 12A12.014 12.014 0 0012 0zm6.927 8.2l-6.845 9.289a1.011 1.011 0 01-1.43.188l-4.888-3.908a1 1 0 111.25-1.562l4.076 3.261 6.227-8.451a1 1 0 111.61 1.183z",
    }),
  );
}
function oy(c) {
  return ke.createElement(
    bi,
    { ...c },
    ke.createElement("path", {
      d: "M11.983 0a12.206 12.206 0 00-8.51 3.653A11.8 11.8 0 000 12.207 11.779 11.779 0 0011.8 24h.214A12.111 12.111 0 0024 11.791 11.766 11.766 0 0011.983 0zM10.5 16.542a1.476 1.476 0 011.449-1.53h.027a1.527 1.527 0 011.523 1.47 1.475 1.475 0 01-1.449 1.53h-.027a1.529 1.529 0 01-1.523-1.47zM11 12.5v-6a1 1 0 012 0v6a1 1 0 11-2 0z",
    }),
  );
}
function uy() {
  return ke.createElement("div", { className: "Toastify__spinner" });
}
var Gr = { info: cy, warning: iy, success: ry, error: oy, spinner: uy },
  dy = (c) => c in Gr;
function fy({ theme: c, type: d, isLoading: h, icon: u }) {
  let y = null,
    b = { theme: c, type: d };
  return (
    u === !1 ||
      (ra(u)
        ? (y = u({ ...b, isLoading: h }))
        : S.isValidElement(u)
          ? (y = S.cloneElement(u, b))
          : h
            ? (y = Gr.spinner())
            : dy(d) && (y = Gr[d](b))),
    y
  );
}
var my = (c) => {
    let {
        isRunning: d,
        preventExitTransition: h,
        toastRef: u,
        eventHandlers: y,
        playToast: b,
      } = ny(c),
      {
        closeButton: j,
        children: L,
        autoClose: o,
        onClick: p,
        type: T,
        hideProgressBar: K,
        closeToast: F,
        transition: z,
        position: k,
        className: D,
        style: G,
        progressClassName: M,
        updateId: $,
        role: _,
        progress: P,
        rtl: V,
        toastId: se,
        deleteToast: ae,
        isIn: ne,
        isLoading: ce,
        closeOnClick: me,
        theme: he,
        ariaLabel: de,
      } = c,
      ye = Ja(
        "Toastify__toast",
        `Toastify__toast-theme--${he}`,
        `Toastify__toast--${T}`,
        { "Toastify__toast--rtl": V },
        { "Toastify__toast--close-on-click": me },
      ),
      oe = ra(D)
        ? D({ rtl: V, position: k, type: T, defaultClassName: ye })
        : Ja(ye, D),
      J = fy(c),
      H = !!P || !o,
      le = { closeToast: F, type: T, theme: he },
      ie = null;
    return (
      j === !1 ||
        (ra(j)
          ? (ie = j(le))
          : S.isValidElement(j)
            ? (ie = S.cloneElement(j, le))
            : (ie = Wv(le))),
      ke.createElement(
        z,
        {
          isIn: ne,
          done: ae,
          position: k,
          preventExitTransition: h,
          nodeRef: u,
          playToast: b,
        },
        ke.createElement(
          "div",
          {
            id: se,
            tabIndex: 0,
            onClick: p,
            "data-in": ne,
            className: oe,
            ...y,
            style: G,
            ref: u,
            ...(ne && { role: _, "aria-label": de }),
          },
          J != null &&
            ke.createElement(
              "div",
              {
                className: Ja("Toastify__toast-icon", {
                  "Toastify--animate-icon Toastify__zoom-enter": !ce,
                }),
              },
              J,
            ),
          Rm(L, c, !d),
          ie,
          !c.customProgressBar &&
            ke.createElement(Yv, {
              ...($ && !H ? { key: `p-${$}` } : {}),
              rtl: V,
              theme: he,
              delay: o,
              isRunning: d,
              isIn: ne,
              closeToast: F,
              hide: K,
              type: T,
              className: M,
              controlledProgress: H,
              progress: P || 0,
            }),
        ),
      )
    );
  },
  hy = (c, d = !1) => ({
    enter: `Toastify--animate Toastify__${c}-enter`,
    exit: `Toastify--animate Toastify__${c}-exit`,
    appendPosition: d,
  }),
  py = qv(hy("bounce", !0)),
  gy = {
    position: "top-right",
    transition: py,
    autoClose: 5e3,
    closeButton: !0,
    pauseOnHover: !0,
    pauseOnFocusLoss: !0,
    draggable: "touch",
    draggablePercent: 80,
    draggableDirection: "x",
    role: "alert",
    theme: "light",
    "aria-label": "Notifications Alt+T",
    hotKeys: (c) => c.altKey && c.code === "KeyT",
  };
function Xe(c) {
  let d = { ...gy, ...c },
    h = c.stacked,
    [u, y] = S.useState(!0),
    b = S.useRef(null),
    { getToastToRender: j, isToastActive: L, count: o } = ly(d),
    { className: p, style: T, rtl: K, containerId: F, hotKeys: z } = d;
  function k(G) {
    let M = Ja("Toastify__toast-container", `Toastify__toast-container--${G}`, {
      "Toastify__toast-container--rtl": K,
    });
    return ra(p)
      ? p({ position: G, rtl: K, defaultClassName: M })
      : Ja(M, Wr(p));
  }
  function D() {
    h && (y(!0), U.play());
  }
  return (
    sy(() => {
      var G;
      if (h) {
        let M = b.current.querySelectorAll('[data-in="true"]'),
          $ = 12,
          _ = (G = d.position) == null ? void 0 : G.includes("top"),
          P = 0,
          V = 0;
        Array.from(M)
          .reverse()
          .forEach((se, ae) => {
            let ne = se;
            (ne.classList.add("Toastify__toast--stacked"),
              ae > 0 && (ne.dataset.collapsed = `${u}`),
              ne.dataset.pos || (ne.dataset.pos = _ ? "top" : "bot"));
            let ce = P * (u ? 0.2 : 1) + (u ? 0 : $ * ae);
            (ne.style.setProperty("--y", `${_ ? ce : ce * -1}px`),
              ne.style.setProperty("--g", `${$}`),
              ne.style.setProperty("--s", `${1 - (u ? V : 0)}`),
              (P += ne.offsetHeight),
              (V += 0.025));
          });
      }
    }, [u, o, h]),
    S.useEffect(() => {
      function G(M) {
        var $;
        let _ = b.current;
        (z(M) &&
          (($ = _.querySelector('[tabIndex="0"]')) == null || $.focus(),
          y(!1),
          U.pause()),
          M.key === "Escape" &&
            (document.activeElement === _ ||
              (_ != null && _.contains(document.activeElement))) &&
            (y(!0), U.play()));
      }
      return (
        document.addEventListener("keydown", G),
        () => {
          document.removeEventListener("keydown", G);
        }
      );
    }, [z]),
    ke.createElement(
      "section",
      {
        ref: b,
        className: "Toastify",
        id: F,
        onMouseEnter: () => {
          h && (y(!1), U.pause());
        },
        onMouseLeave: D,
        "aria-live": "polite",
        "aria-atomic": "false",
        "aria-relevant": "additions text",
        "aria-label": d["aria-label"],
      },
      j((G, M) => {
        let $ = M.length ? { ...T } : { ...T, pointerEvents: "none" };
        return ke.createElement(
          "div",
          {
            tabIndex: -1,
            className: k(G),
            "data-stacked": h,
            style: $,
            key: `c-${G}`,
          },
          M.map(({ content: _, props: P }) =>
            ke.createElement(
              my,
              {
                ...P,
                stacked: h,
                collapseAll: D,
                isIn: L(P.toastId, P.containerId),
                key: `t-${P.key}`,
              },
              _,
            ),
          ),
        );
      }),
    )
  );
}
function vy() {
  const c = nt(),
    [d, h] = S.useState({
      totalRecords: 0,
      todayRecords: 0,
      totalWeight: 0,
      averageRecovery: 0,
    }),
    [u, y] = S.useState(!0);
  S.useEffect(() => {
    b();
  }, []);
  const b = async () => {
      try {
        y(!0);
        const o = await window.electronAPI.loadRecords();
        if (o.success) {
          const p = o.records,
            T = new Date().toDateString(),
            K = p.length,
            F = p.filter(
              (D) => new Date(D.timestamp).toDateString() === T,
            ).length,
            z = p.reduce((D, G) => D + (parseFloat(G.totalLogWeight) || 0), 0),
            k =
              p.length > 0
                ? p.reduce(
                    (D, G) => D + (parseFloat(G.aluminiumRecovery) || 0),
                    0,
                  ) / p.length
                : 0;
          h({
            totalRecords: K,
            todayRecords: F,
            totalWeight: Math.round(z * 100) / 100,
            averageRecovery: Math.round(k * 100) / 100,
          });
        }
      } catch (o) {
        (console.error("Error loading stats:", o),
          U.error("Failed to load statistics"));
      } finally {
        y(!1);
      }
    },
    j = (o, p) => {
      (console.log(`${o} entry with diameter ${p} clicked`),
        o === "quick" && p === "127"
          ? c("/quick-entry-127")
          : o === "quick" && p === "114"
            ? c("/quick-entry-114")
            : o === "full" && p === "114"
              ? c("/full-entry-114")
              : o === "full" && p === "127"
                ? c("/full-entry-127")
                : U.info(`Opening ${o} entry form for Ø${p} material`));
    },
    L = (o) => {
      switch ((console.log(`${o} action clicked`), o)) {
        case "reports":
          c("/records");
          break;
        case "settings":
          c("/settings");
          break;
        case "backup":
          c("/backup");
          break;
      }
    };
  return l.jsxs("div", {
    className: "main-container",
    children: [
      l.jsx("div", {
        className: "header",
        children: l.jsxs("div", {
          className: "header-content",
          children: [
            l.jsx("div", {
              className: "logo-container",
              children: l.jsx("img", {
                src: "./logo.svg",
                alt: "Arkane Logo",
                className: "app-logo",
              }),
            }),
            l.jsxs("div", {
              className: "header-text",
              children: [
                l.jsx("h1", { children: "Raw Material Management" }),
                l.jsx("p", {
                  children: "Material tracking and inventory control system",
                }),
              ],
            }),
          ],
        }),
      }),
      l.jsxs("div", {
        className: "content",
        children: [
          l.jsx("div", {
            className: "section-title",
            children: "Raw Material Input",
          }),
          l.jsxs("div", {
            className: "entry-grid",
            children: [
              l.jsxs("div", {
                className: "entry-card",
                children: [
                  l.jsxs("div", {
                    className: "entry-header",
                    children: [
                      l.jsx("div", { className: "entry-icon", children: "⚡" }),
                      l.jsx("div", {
                        className: "entry-title",
                        children: "Quick Entry",
                      }),
                    ],
                  }),
                  l.jsx("div", {
                    className: "entry-description",
                    children: "Fast data entry for quick calculations",
                  }),
                  l.jsxs("div", {
                    className: "diameter-buttons",
                    children: [
                      l.jsx("button", {
                        className: "diameter-btn",
                        onClick: () => j("quick", "127"),
                        children: "Ø127",
                      }),
                      l.jsx("button", {
                        className: "diameter-btn",
                        onClick: () => j("quick", "114"),
                        children: "Ø114",
                      }),
                    ],
                  }),
                ],
              }),
              l.jsxs("div", {
                className: "entry-card",
                children: [
                  l.jsxs("div", {
                    className: "entry-header",
                    children: [
                      l.jsx("div", { className: "entry-icon", children: "📝" }),
                      l.jsx("div", {
                        className: "entry-title",
                        children: "Full Entry",
                      }),
                    ],
                  }),
                  l.jsx("div", {
                    className: "entry-description",
                    children: "Complete data entry with detailed calculations",
                  }),
                  l.jsxs("div", {
                    className: "diameter-buttons",
                    children: [
                      l.jsx("button", {
                        className: "diameter-btn",
                        onClick: () => j("full", "114"),
                        children: "Ø114",
                      }),
                      l.jsx("button", {
                        className: "diameter-btn",
                        onClick: () => j("full", "127"),
                        children: "Ø127",
                      }),
                    ],
                  }),
                ],
              }),
              l.jsxs("div", {
                className: "entry-card",
                children: [
                  l.jsxs("div", {
                    className: "entry-header",
                    children: [
                      l.jsx("div", { className: "entry-icon", children: "🏭" }),
                      l.jsx("div", {
                        className: "entry-title",
                        children: "Captive Production",
                      }),
                    ],
                  }),
                  l.jsx("div", {
                    className: "entry-description",
                    children:
                      "Production tracking with Multi Log Heater Input and Press Operations",
                  }),
                  l.jsxs("div", {
                    className: "diameter-buttons",
                    children: [
                      l.jsx("button", {
                        className: "diameter-btn",
                        onClick: () => c("/captive-production-750mt"),
                        children: "750MT",
                      }),
                      l.jsx("button", {
                        className: "diameter-btn",
                        onClick: () => c("/captive-production-1100mt"),
                        children: "1100MT",
                      }),
                    ],
                  }),
                ],
              }),
              l.jsxs("div", {
                className: "entry-card",
                children: [
                  l.jsxs("div", {
                    className: "entry-header",
                    children: [
                      l.jsx("div", { className: "entry-icon", children: "❌" }),
                      l.jsx("div", {
                        className: "entry-title",
                        children: "Final Rejection at QC",
                      }),
                    ],
                  }),
                  l.jsx("div", {
                    className: "entry-description",
                    children:
                      "Track rejected pieces from production quality checks",
                  }),
                  l.jsx("div", {
                    className: "diameter-buttons",
                    children: l.jsx("button", {
                      className: "diameter-btn",
                      onClick: () => c("/final-rejection-qc"),
                      style: { width: "100%" },
                      children: "Open Rejection Form",
                    }),
                  }),
                ],
              }),
              l.jsxs("div", {
                className: "entry-card",
                children: [
                  l.jsxs("div", {
                    className: "entry-header",
                    children: [
                      l.jsx("div", { className: "entry-icon", children: "📦" }),
                      l.jsx("div", {
                        className: "entry-title",
                        children: "Final Production Entry",
                      }),
                    ],
                  }),
                  l.jsx("div", {
                    className: "entry-description",
                    children:
                      "Create bundles and manage final output inventory",
                  }),
                  l.jsx("div", {
                    className: "diameter-buttons",
                    children: l.jsx("button", {
                      className: "diameter-btn",
                      onClick: () => c("/final-production"),
                      style: { width: "100%" },
                      children: "Open Final Production",
                    }),
                  }),
                ],
              }),
            ],
          }),
          l.jsx("div", {
            className: "section-title",
            children: "Data Management",
          }),
          l.jsxs("div", {
            className: "entry-grid",
            children: [
              l.jsxs("div", {
                className: "entry-card",
                onClick: () => c("/records"),
                children: [
                  l.jsxs("div", {
                    className: "entry-title",
                    children: [
                      l.jsx("span", {
                        className: "entry-icon",
                        children: "📊",
                      }),
                      "Manage Records",
                    ],
                  }),
                  l.jsx("div", {
                    className: "entry-description",
                    children:
                      "View, edit, delete, and export all saved records",
                  }),
                ],
              }),
              l.jsxs("div", {
                className: "entry-card",
                onClick: () => L("backup"),
                children: [
                  l.jsxs("div", {
                    className: "entry-title",
                    children: [
                      l.jsx("span", {
                        className: "entry-icon",
                        children: "💾",
                      }),
                      "Backup & Restore",
                    ],
                  }),
                  l.jsx("div", {
                    className: "entry-description",
                    children: "Create backups and restore data from files",
                  }),
                ],
              }),
            ],
          }),
          l.jsx("div", {
            className: "section-title",
            children: "System Actions",
          }),
          l.jsxs("div", {
            className: "action-grid",
            children: [
              l.jsxs("button", {
                className: "action-btn",
                onClick: () => L("reports"),
                children: [
                  l.jsx("span", { className: "action-icon", children: "📈" }),
                  "Reports & Analytics",
                ],
              }),
              l.jsxs("button", {
                className: "action-btn",
                onClick: () => L("settings"),
                children: [
                  l.jsx("span", { className: "action-icon", children: "⚙️" }),
                  "Settings",
                ],
              }),
            ],
          }),
          l.jsx("div", {
            className: "section-title",
            children: "System Overview",
          }),
          l.jsxs("div", {
            className: "stats-grid",
            children: [
              l.jsxs("div", {
                className: "stat-card",
                children: [
                  l.jsx("div", {
                    className: "stat-number",
                    children: u ? "..." : d.totalRecords,
                  }),
                  l.jsx("div", {
                    className: "stat-label",
                    children: "Total Records",
                  }),
                ],
              }),
              l.jsxs("div", {
                className: "stat-card",
                children: [
                  l.jsx("div", {
                    className: "stat-number",
                    children: u ? "..." : d.todayRecords,
                  }),
                  l.jsx("div", {
                    className: "stat-label",
                    children: "Today's Entries",
                  }),
                ],
              }),
              l.jsxs("div", {
                className: "stat-card",
                children: [
                  l.jsx("div", {
                    className: "stat-number",
                    children: u ? "..." : d.totalWeight,
                  }),
                  l.jsx("div", {
                    className: "stat-label",
                    children: "Total Weight (Kg)",
                  }),
                ],
              }),
              l.jsxs("div", {
                className: "stat-card",
                children: [
                  l.jsx("div", {
                    className: "stat-number",
                    children: u ? "..." : d.averageRecovery,
                  }),
                  l.jsx("div", {
                    className: "stat-label",
                    children: "Avg Recovery (%)",
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      l.jsx(Xe, {
        position: "top-right",
        autoClose: 5e3,
        hideProgressBar: !1,
        newestOnTop: !1,
        closeOnClick: !0,
        rtl: !1,
        pauseOnFocusLoss: !0,
        draggable: !0,
        pauseOnHover: !0,
        theme: "light",
      }),
    ],
  });
}
function rt({ currentPage: c, showBackButton: d = !0 }) {
  const h = nt(),
    u = oa(),
    b = (() => {
      const o = u.pathname;
      switch (o) {
        case "/":
          return [{ name: "Home", path: "/" }];
        case "/quick-entry-127":
          return [
            { name: "Home", path: "/" },
            { name: "Quick Entry", path: "/quick-entry-127" },
          ];
        case "/quick-entry-114":
          return [
            { name: "Home", path: "/" },
            { name: "Quick Entry", path: "/quick-entry-114" },
          ];
        case "/records-manager":
          return [
            { name: "Home", path: "/" },
            { name: "Records Manager", path: "/records-manager" },
          ];
        case "/settings":
          return [
            { name: "Home", path: "/" },
            { name: "Settings", path: "/settings" },
          ];
        default:
          return o.startsWith("/view-record/")
            ? [
                { name: "Home", path: "/" },
                { name: "Records Manager", path: "/records-manager" },
                { name: "View Record", path: o },
              ]
            : [{ name: "Home", path: "/" }];
      }
    })(),
    j = () => {
      if (u.pathname.startsWith("/view-record/")) h("/records-manager");
      else {
        const o = b.findIndex((p) => p.path === u.pathname);
        o > 0 ? h(b[o - 1].path) : h("/");
      }
    },
    L = () => {
      if (u.pathname.startsWith("/view-record/")) return "← Back to Records";
      const o = b.findIndex((p) => p.path === u.pathname);
      return o > 0 ? `← Back to ${b[o - 1].name}` : "← Back to Home";
    };
  return l.jsxs("div", {
    className: "breadcrumb-nav",
    children: [
      l.jsxs("div", {
        className: "breadcrumb-content",
        children: [
          l.jsxs("div", {
            className: "breadcrumb-left",
            children: [
              l.jsx("img", {
                src: "./logo.svg",
                alt: "Arkane Logo",
                className: "nav-logo",
              }),
              l.jsx("h1", { children: c }),
            ],
          }),
          l.jsx("div", {
            className: "breadcrumb-right",
            children:
              d &&
              l.jsx("button", {
                onClick: j,
                className: "back-btn",
                children: L(),
              }),
          }),
        ],
      }),
      l.jsx("div", {
        className: "breadcrumb-trail",
        children: b.map((o, p) =>
          l.jsxs(
            "div",
            {
              className: "breadcrumb-item",
              children: [
                p > 0 &&
                  l.jsx("span", {
                    className: "breadcrumb-separator",
                    children: "›",
                  }),
                l.jsx("button", {
                  onClick: () => h(o.path),
                  className: `breadcrumb-link ${o.path === u.pathname ? "active" : ""}`,
                  disabled: o.path === u.pathname,
                  children: o.name,
                }),
              ],
            },
            o.path,
          ),
        ),
      }),
    ],
  });
}
function yy() {
  nt();
  const [c, d] = S.useState(0),
    [h, u] = S.useState([]),
    [y, b] = S.useState(!1),
    [j, L] = S.useState(null),
    [o, p] = S.useState({
      batchNumber: "",
      fuelOil: "",
      aluminiumScrap: "",
      silicon: "",
      magnesium: "",
      manganese: "",
      copper: "",
      logLengthFeet: "",
      logLengthInches: "",
      numberOfLogs: "",
      totalLogWeight: "",
      slag: "",
      ironWaste: "",
      weightLoss: "",
      weightLossRecovery: "",
      aluminiumRecovery: "",
      slagRecovery: "",
      ironRecovery: "",
      fuelConsumption: "",
    }),
    [T, K] = S.useState({
      diameter: 127,
      perFeetWeight: 10.42,
      perInchWeight: 0.87,
    });
  (S.useEffect(() => {
    (async () => {
      try {
        const f = await window.electronAPI.getSettings();
        f.success &&
          f.settings.batchInfo &&
          f.settings.batchInfo["quick-entry-127"] &&
          K(f.settings.batchInfo["quick-entry-127"]);
      } catch (f) {
        console.error("Error loading batch info:", f);
      }
    })();
  }, []),
    S.useEffect(() => {
      F();
    }, []),
    S.useEffect(() => {
      ($(), _(), P(), V(), ae(), ne(), ce(), me());
    }, [
      o.logLengthFeet,
      o.logLengthInches,
      o.numberOfLogs,
      o.fuelOil,
      o.silicon,
      o.magnesium,
      o.manganese,
      o.copper,
      o.slag,
      o.ironWaste,
      h,
      c,
    ]));
  const F = async () => {
      try {
        const r =
          await window.electronAPI.loadRecordsByCategory("quick-entry-127");
        let f = 0;
        r.success &&
          r.records.length > 0 &&
          r.records.forEach((X) => {
            if (X.batchNumber) {
              const C = X.batchNumber.split("/");
              if (C.length >= 4) {
                const ue = parseInt(C[3]);
                !isNaN(ue) && ue > f && (f = ue);
              }
            }
          });
        const g = f + 1,
          x = new Date(),
          N = String(x.getDate()).padStart(2, "0"),
          w = String(x.getMonth() + 1).padStart(2, "0"),
          A = String(g).padStart(3, "0"),
          Z = `Ø127/${N}/${w}/${A}`;
        p((X) => ({ ...X, batchNumber: Z }));
      } catch (r) {
        console.error("Error generating batch number:", r);
        const f = new Date(),
          g = String(f.getDate()).padStart(2, "0"),
          x = String(f.getMonth() + 1).padStart(2, "0"),
          N = Math.floor(Math.random() * 1e3)
            .toString()
            .padStart(3, "0"),
          w = `Ø127/${g}/${x}/${N}`;
        p((A) => ({ ...A, batchNumber: w }));
      }
    },
    z = (r, f) => {
      p((g) => ({ ...g, [r]: f }));
    },
    k = () => h.reduce((r, f) => r + (parseFloat(f.weight) || 0), 0),
    D = () => {
      const r = { id: Date.now(), name: "", weight: "" };
      u((f) => [...f, r]);
    },
    G = (r) => {
      u((f) => f.filter((g) => g.id !== r));
    },
    M = (r, f, g) => {
      u((x) => x.map((N) => (N.id === r ? { ...N, [f]: g } : N)));
    },
    $ = () => {
      const r = parseFloat(o.logLengthFeet) || 0,
        f = parseFloat(o.logLengthInches) || 0,
        g = parseFloat(o.numberOfLogs) || 0,
        x = r * T.perFeetWeight,
        N = f * T.perInchWeight,
        A = (x + N) * g;
      (d(A), p((Z) => ({ ...Z, totalLogWeight: A.toFixed(1) })));
    },
    _ = () => {
      if (c <= 0) {
        p((g) => ({ ...g, fuelConsumption: "0.00" }));
        return;
      }
      const f = (((parseFloat(o.fuelOil) || 0) * 41) / c) * 1e3;
      p((g) => ({ ...g, fuelConsumption: f.toFixed(2) }));
    },
    P = () => {
      if (c <= 0) {
        p((A) => ({ ...A, aluminiumScrap: "0.00" }));
        return;
      }
      const r = parseFloat(o.silicon) || 0,
        f = parseFloat(o.magnesium) || 0,
        g = parseFloat(o.manganese) || 0,
        x = parseFloat(o.copper) || 0,
        N = k(),
        w =
          (c * 0.5) / 100 +
          (r +
            f +
            g +
            x +
            c +
            parseFloat(o.slag) +
            parseFloat(o.ironWaste) +
            N);
      p((A) => ({ ...A, aluminiumScrap: w.toFixed(2) }));
    },
    V = () => {
      const r = parseFloat(o.silicon) || 0,
        f = parseFloat(o.magnesium) || 0,
        g = parseFloat(o.manganese) || 0,
        x = parseFloat(o.copper) || 0,
        N = k(),
        A =
          (c * 0.5) / 100 +
          (r +
            f +
            g +
            x +
            c +
            parseFloat(o.slag) +
            parseFloat(o.ironWaste) +
            N) +
          r +
          f +
          g +
          x +
          N,
        Z = c + parseFloat(o.slag) + parseFloat(o.ironWaste) + (c * 0.5) / 100,
        X = A - Z,
        C = (c * 0.5) / 100,
        ue = X + C;
      p((we) => ({ ...we, weightLoss: ue.toFixed(2) }));
    },
    se = () => {
      const r = parseFloat(o.silicon) || 0,
        f = parseFloat(o.magnesium) || 0,
        g = parseFloat(o.manganese) || 0,
        x = parseFloat(o.copper) || 0,
        N = parseFloat(o.slag) || 0,
        w = parseFloat(o.ironWaste) || 0,
        A = k();
      return (c * 0.5) / 100 + (r + f + g + x + c + N + w + A);
    },
    ae = () => {
      const r = parseFloat(o.weightLoss) || 0,
        f = se(),
        g = parseFloat(o.silicon) || 0,
        x = parseFloat(o.magnesium) || 0,
        N = parseFloat(o.manganese) || 0,
        w = parseFloat(o.copper) || 0,
        A = k(),
        Z = f + g + x + N + w + A;
      if (Z <= 0) {
        p((C) => ({ ...C, weightLossRecovery: "0.00" }));
        return;
      }
      const X = (r / Z) * 100;
      p((C) => ({ ...C, weightLossRecovery: X.toFixed(2) }));
    },
    ne = () => {
      const r = c,
        f = se(),
        g = parseFloat(o.silicon) || 0,
        x = parseFloat(o.magnesium) || 0,
        N = parseFloat(o.manganese) || 0,
        w = parseFloat(o.copper) || 0,
        A = k(),
        Z = f + g + x + N + w + A;
      if (Z <= 0) {
        p((C) => ({ ...C, aluminiumRecovery: "0.00" }));
        return;
      }
      const X = (r / Z) * 100;
      p((C) => ({ ...C, aluminiumRecovery: X.toFixed(2) }));
    },
    ce = () => {
      const r = parseFloat(o.slag) || 0,
        f = se(),
        g = parseFloat(o.silicon) || 0,
        x = parseFloat(o.magnesium) || 0,
        N = parseFloat(o.manganese) || 0,
        w = parseFloat(o.copper) || 0,
        A = k(),
        Z = f + g + x + N + w + A;
      if (Z <= 0) {
        p((C) => ({ ...C, slagRecovery: "0.00" }));
        return;
      }
      const X = (r / Z) * 100;
      p((C) => ({ ...C, slagRecovery: X.toFixed(2) }));
    },
    me = () => {
      const r = parseFloat(o.ironWaste) || 0,
        f = se(),
        g = parseFloat(o.silicon) || 0,
        x = parseFloat(o.magnesium) || 0,
        N = parseFloat(o.manganese) || 0,
        w = parseFloat(o.copper) || 0,
        A = k(),
        Z = f + g + x + N + w + A;
      if (Z <= 0) {
        p((C) => ({ ...C, ironRecovery: "0.00" }));
        return;
      }
      const X = (r / Z) * 100;
      p((C) => ({ ...C, ironRecovery: X.toFixed(2) }));
    },
    he = () => {
      U.success("✅ All calculations completed successfully!");
    },
    de = async () => {
      const r = {
        ...o,
        additionalMaterials: h,
        totalAlLogsWeight: c,
        batchInfo: T,
        id: `quick127_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        type: "quick-entry-127",
      };
      (L(r), b(!0));
    },
    ye = async () => {
      try {
        const r = await window.electronAPI.saveRecord(j, "quick-entry-127");
        r.success
          ? (U.success(`✅ Entry saved successfully!
Record ID: ${r.recordId}
Category: ${r.category}`),
            await J())
          : U.error("❌ Failed to save entry: " + r.error);
      } catch (r) {
        (U.error("❌ Error saving entry"),
          console.error("Error saving entry:", r));
      } finally {
        (b(!1), L(null));
      }
    },
    oe = () => {
      (b(!1), L(null), U.info("💾 Save cancelled by user"));
    },
    J = async () => {
      (p({
        batchNumber: "",
        fuelOil: "",
        aluminiumScrap: "",
        silicon: "",
        magnesium: "",
        manganese: "",
        copper: "",
        logLengthFeet: "",
        logLengthInches: "",
        numberOfLogs: "",
        totalLogWeight: "",
        slag: "",
        ironWaste: "",
        weightLoss: "",
        weightLossRecovery: "",
        aluminiumRecovery: "",
        slagRecovery: "",
        ironRecovery: "",
        fuelConsumption: "",
      }),
        d(0),
        u([]),
        await F(),
        U.info("🔄 Form cleared successfully!"));
    },
    H = () =>
      l.jsxs("div", {
        className: "batch-info",
        children: [
          l.jsx("div", {
            className: "section-title",
            children: "Batch Information",
          }),
          l.jsxs("div", {
            className: "batch-grid",
            children: [
              l.jsxs("div", {
                className: "batch-item",
                children: [
                  l.jsx("span", {
                    className: "batch-label",
                    children: "Batch Number:",
                  }),
                  l.jsx("input", {
                    type: "text",
                    className: "form-input",
                    placeholder: "Auto-generated",
                    value: o.batchNumber,
                    disabled: !0,
                  }),
                ],
              }),
              l.jsx("br", {}),
              l.jsxs("div", {
                className: "batch-item",
                children: [
                  l.jsx("span", {
                    className: "batch-label",
                    children: "Diameter:",
                  }),
                  l.jsxs("span", {
                    className: "batch-value",
                    children: [T.diameter, " mm"],
                  }),
                ],
              }),
              l.jsxs("div", {
                className: "batch-item",
                children: [
                  l.jsx("span", {
                    className: "batch-label",
                    children: "Per Feet Weight:",
                  }),
                  l.jsxs("span", {
                    className: "batch-value",
                    children: [T.perFeetWeight, " kg"],
                  }),
                ],
              }),
              l.jsxs("div", {
                className: "batch-item",
                children: [
                  l.jsx("span", {
                    className: "batch-label",
                    children: "Per Inch Weight:",
                  }),
                  l.jsxs("span", {
                    className: "batch-value",
                    children: [T.perInchWeight, " kg"],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    le = () =>
      l.jsxs("div", {
        className: "form-section",
        children: [
          l.jsx("div", {
            className: "section-title",
            children: "Input Raw Materials",
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", { className: "form-label", children: "Fuel Oil" }),
              l.jsx("input", {
                type: "text",
                className: "form-input",
                placeholder: "Enter fuel oil consumption",
                value: o.fuelOil,
                onChange: (r) => z("fuelOil", r.target.value),
              }),
              l.jsx("div", { className: "form-unit", children: 'inch(")' }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", {
                className: "form-label",
                children: "Aluminium Scrap",
              }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                placeholder: "Enter weight",
                value: o.aluminiumScrap,
                disabled: !0,
                onChange: (r) => z("aluminiumScrap", r.target.value),
              }),
              l.jsx("div", { className: "form-unit", children: "Kg" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", { className: "form-label", children: "Silicon" }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                placeholder: "Enter silicon weight in kg",
                value: o.silicon,
                onChange: (r) => z("silicon", r.target.value),
              }),
              l.jsx("div", { className: "form-unit", children: "Kg" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", { className: "form-label", children: "Magnesium" }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                placeholder: "Enter magnesium weight in kg",
                value: o.magnesium,
                onChange: (r) => z("magnesium", r.target.value),
              }),
              l.jsx("div", { className: "form-unit", children: "Kg" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", { className: "form-label", children: "Manganese" }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                placeholder: "Enter manganese weight in kg",
                value: o.manganese,
                onChange: (r) => z("manganese", r.target.value),
              }),
              l.jsx("div", { className: "form-unit", children: "Kg" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", { className: "form-label", children: "Copper" }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                placeholder: "Enter copper weight in kg",
                value: o.copper,
                onChange: (r) => z("copper", r.target.value),
              }),
              l.jsx("div", { className: "form-unit", children: "Kg" }),
            ],
          }),
          h.map((r) =>
            l.jsxs(
              "div",
              {
                className: "form-grid",
                children: [
                  l.jsx("div", {
                    className: "form-label",
                    children: l.jsx("input", {
                      type: "text",
                      className: "form-input material-name",
                      placeholder: "Enter material name",
                      value: r.name,
                      onChange: (f) => M(r.id, "name", f.target.value),
                    }),
                  }),
                  l.jsx("input", {
                    type: "number",
                    className: "form-input",
                    placeholder: "Enter weight in kg",
                    value: r.weight,
                    onChange: (f) => M(r.id, "weight", f.target.value),
                  }),
                  l.jsx("div", {
                    className: "form-unit",
                    children: l.jsx("button", {
                      className: "btn btn-secondary remove-btn",
                      onClick: () => G(r.id),
                      style: { padding: "4px 8px", fontSize: "0.8rem" },
                      children: "✕",
                    }),
                  }),
                ],
              },
              r.id,
            ),
          ),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", { className: "form-label" }),
              l.jsx("button", {
                className: "btn btn-primary",
                onClick: D,
                style: { width: "100%", marginTop: "10px" },
                children: "+ Add Material",
              }),
              l.jsx("div", { className: "form-unit" }),
            ],
          }),
        ],
      }),
    ie = () =>
      l.jsxs("div", {
        className: "form-section",
        children: [
          l.jsx("div", {
            className: "section-title",
            children: "Output Materials",
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", {
                className: "form-label",
                children: "Aluminium Log Length (Feet)",
              }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                placeholder: "Enter length in feet",
                value: o.logLengthFeet,
                onChange: (r) => z("logLengthFeet", r.target.value),
              }),
              l.jsx("div", { className: "form-unit", children: "feet" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", {
                className: "form-label",
                children: "Aluminium Log Length (Inches)",
              }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                placeholder: "Enter length in inches",
                value: o.logLengthInches,
                onChange: (r) => z("logLengthInches", r.target.value),
              }),
              l.jsx("div", { className: "form-unit", children: "inch" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", {
                className: "form-label",
                children: "Number of Logs",
              }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                placeholder: "Enter number of logs",
                value: o.numberOfLogs,
                onChange: (r) => z("numberOfLogs", r.target.value),
              }),
              l.jsx("div", { className: "form-unit", children: "pieces" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", {
                className: "form-label",
                children: "Total Aluminium Log Weight",
              }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                disabled: !0,
                value: c.toFixed(2),
              }),
              l.jsx("div", { className: "form-unit", children: "Kg" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", { className: "form-label", children: "Slag" }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                placeholder: "Enter slag weight in kg",
                value: o.slag,
                onChange: (r) => z("slag", r.target.value),
              }),
              l.jsx("div", { className: "form-unit", children: "Kg" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", { className: "form-label", children: "Iron Waste" }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                placeholder: "Enter iron waste weight in kg",
                value: o.ironWaste,
                onChange: (r) => z("ironWaste", r.target.value),
              }),
              l.jsx("div", { className: "form-unit", children: "Kg" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", {
                className: "form-label",
                children: "Weight Loss",
              }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                disabled: !0,
                value: o.weightLoss,
              }),
              l.jsx("div", { className: "form-unit", children: "Kg" }),
            ],
          }),
        ],
      }),
    R = () =>
      l.jsxs("div", {
        className: "form-section",
        children: [
          l.jsx("div", {
            className: "section-title",
            children: "Recovery Data (%)",
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", {
                className: "form-label",
                children: "Aluminium Recovery",
              }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                disabled: !0,
                value: o.aluminiumRecovery,
              }),
              l.jsx("div", { className: "form-unit", children: "%" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", {
                className: "form-label",
                children: "Slag Recovery",
              }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                disabled: !0,
                value: o.slagRecovery,
              }),
              l.jsx("div", { className: "form-unit", children: "%" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", {
                className: "form-label",
                children: "Iron Recovery",
              }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                disabled: !0,
                value: o.ironRecovery,
              }),
              l.jsx("div", { className: "form-unit", children: "%" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", {
                className: "form-label",
                children: "Weight Loss recovery",
              }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                disabled: !0,
                value: o.weightLossRecovery,
              }),
              l.jsx("div", { className: "form-unit", children: "%" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", {
                className: "form-label",
                children: "Fuel Consumption per Ton",
              }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                disabled: !0,
                value: o.fuelConsumption,
              }),
              l.jsx("div", { className: "form-unit", children: "Kg" }),
            ],
          }),
        ],
      });
  return l.jsxs("div", {
    className: "main-container",
    children: [
      l.jsx(rt, { currentPage: "Quick Entry - Ø127" }),
      l.jsxs("div", {
        className: "content",
        children: [
          H(),
          le(),
          ie(),
          R(),
          l.jsxs("div", {
            className: "note-box",
            children: [
              l.jsx("strong", { children: "Note:" }),
              " Gray fields are calculated automatically based on formulas. Orange fields are for manual input.",
            ],
          }),
          l.jsxs("div", {
            className: "form-actions",
            children: [
              l.jsx("button", {
                className: "btn btn-primary",
                onClick: he,
                children: "Calculate",
              }),
              l.jsx("button", {
                className: "btn btn-success",
                onClick: de,
                children: "Save Entry",
              }),
              l.jsx("button", {
                className: "btn btn-secondary",
                onClick: J,
                children: "Clear Form",
              }),
            ],
          }),
        ],
      }),
      y && j && l.jsx(by, { recordData: j, onConfirm: ye, onCancel: oe }),
      l.jsx(Xe, {
        position: "top-right",
        autoClose: 5e3,
        hideProgressBar: !1,
        newestOnTop: !1,
        closeOnClick: !0,
        rtl: !1,
        pauseOnFocusLoss: !0,
        draggable: !0,
        pauseOnHover: !0,
        theme: "light",
      }),
    ],
  });
}
function by({ recordData: c, onConfirm: d, onCancel: h }) {
  const u =
    (parseFloat(c.aluminiumScrap) || 0) +
    (parseFloat(c.silicon) || 0) +
    (parseFloat(c.magnesium) || 0) +
    (parseFloat(c.manganese) || 0) +
    (parseFloat(c.copper) || 0) +
    (c.additionalMaterials?.reduce(
      (y, b) => y + (parseFloat(b.weight) || 0),
      0,
    ) || 0);
  return l.jsx("div", {
    className: "modal-overlay",
    children: l.jsxs("div", {
      className: "modal verification-modal",
      children: [
        l.jsxs("div", {
          className: "modal-header",
          children: [
            l.jsx("h2", { children: "🔍 Verify Record Details" }),
            l.jsx("button", {
              onClick: h,
              className: "modal-close",
              children: "×",
            }),
          ],
        }),
        l.jsx("div", {
          className: "modal-body",
          children: l.jsxs("div", {
            className: "verification-content",
            children: [
              l.jsx("div", { className: "verification-icon", children: "📋" }),
              l.jsx("p", {
                className: "verification-title",
                children: "Please verify the following details before saving:",
              }),
              l.jsxs("div", {
                className: "verification-details",
                children: [
                  l.jsxs("div", {
                    className: "detail-row",
                    children: [
                      l.jsx("span", {
                        className: "detail-label",
                        children: "Batch Number:",
                      }),
                      l.jsx("span", {
                        className: "detail-value",
                        children: c.batchNumber,
                      }),
                    ],
                  }),
                  l.jsxs("div", {
                    className: "detail-row",
                    children: [
                      l.jsx("span", {
                        className: "detail-label",
                        children: "Fuel Oil:",
                      }),
                      l.jsx("span", {
                        className: "detail-value",
                        children: c.fuelOil || "Not entered",
                      }),
                    ],
                  }),
                  l.jsxs("div", {
                    className: "detail-row",
                    children: [
                      l.jsx("span", {
                        className: "detail-label",
                        children: "Total Log Weight:",
                      }),
                      l.jsxs("span", {
                        className: "detail-value",
                        children: [c.totalLogWeight || "0", " kg"],
                      }),
                    ],
                  }),
                  l.jsxs("div", {
                    className: "detail-row",
                    children: [
                      l.jsx("span", {
                        className: "detail-label",
                        children: "Aluminium Recovery:",
                      }),
                      l.jsxs("span", {
                        className: "detail-value",
                        children: [c.aluminiumRecovery || "0", "%"],
                      }),
                    ],
                  }),
                  l.jsxs("div", {
                    className: "detail-row",
                    children: [
                      l.jsx("span", {
                        className: "detail-label",
                        children: "Total Input Materials:",
                      }),
                      l.jsxs("span", {
                        className: "detail-value",
                        children: [u.toFixed(2), " kg"],
                      }),
                    ],
                  }),
                ],
              }),
              l.jsxs("div", {
                className: "verification-warning",
                children: [
                  l.jsx("div", { className: "warning-icon", children: "⚠️" }),
                  l.jsx("p", {
                    children:
                      "Please review all details carefully. This action cannot be undone.",
                  }),
                ],
              }),
            ],
          }),
        }),
        l.jsxs("div", {
          className: "modal-footer",
          children: [
            l.jsx("button", {
              onClick: h,
              className: "btn btn-secondary",
              children: "Cancel",
            }),
            l.jsx("button", {
              onClick: d,
              className: "btn btn-success",
              children: "✅ Confirm & Save",
            }),
          ],
        }),
      ],
    }),
  });
}
function xy() {
  nt();
  const [c, d] = S.useState(0),
    [h, u] = S.useState([]),
    [y, b] = S.useState(!1),
    [j, L] = S.useState(null),
    [o, p] = S.useState({
      batchNumber: "",
      fuelOil: "",
      aluminiumScrap: "",
      silicon: "",
      magnesium: "",
      manganese: "",
      copper: "",
      logLengthFeet: "",
      logLengthInches: "",
      numberOfLogs: "",
      totalLogWeight: "",
      slag: "",
      ironWaste: "",
      weightLoss: "",
      weightLossRecovery: "",
      aluminiumRecovery: "",
      slagRecovery: "",
      ironRecovery: "",
      fuelConsumption: "",
    }),
    [T, K] = S.useState({
      diameter: 114,
      perFeetWeight: 8.4,
      perInchWeight: 0.7,
    });
  (S.useEffect(() => {
    (async () => {
      try {
        const f = await window.electronAPI.getSettings();
        f.success &&
          f.settings.batchInfo &&
          f.settings.batchInfo["quick-entry-114"] &&
          K(f.settings.batchInfo["quick-entry-114"]);
      } catch (f) {
        console.error("Error loading batch info:", f);
      }
    })();
  }, []),
    S.useEffect(() => {
      F();
    }, []),
    S.useEffect(() => {
      ($(), _(), P(), V(), se(), ne(), ce(), me());
    }, [
      o.logLengthFeet,
      o.logLengthInches,
      o.numberOfLogs,
      o.fuelOil,
      o.silicon,
      o.magnesium,
      o.manganese,
      o.copper,
      o.slag,
      o.ironWaste,
      h,
      c,
    ]));
  const F = async () => {
      try {
        const r =
          await window.electronAPI.loadRecordsByCategory("quick-entry-114");
        let f = 0;
        r.success &&
          r.records.length > 0 &&
          r.records.forEach((X) => {
            if (X.batchNumber) {
              const C = X.batchNumber.split("/");
              if (C.length >= 4) {
                const ue = parseInt(C[3]);
                !isNaN(ue) && ue > f && (f = ue);
              }
            }
          });
        const g = f + 1,
          x = new Date(),
          N = String(x.getDate()).padStart(2, "0"),
          w = String(x.getMonth() + 1).padStart(2, "0"),
          A = String(g).padStart(3, "0"),
          Z = `Ø114/${N}/${w}/${A}`;
        p((X) => ({ ...X, batchNumber: Z }));
      } catch (r) {
        console.error("Error generating batch number:", r);
        const f = new Date(),
          g = String(f.getDate()).padStart(2, "0"),
          x = String(f.getMonth() + 1).padStart(2, "0"),
          N = Math.floor(Math.random() * 1e3)
            .toString()
            .padStart(3, "0"),
          w = `Ø114/${g}/${x}/${N}`;
        p((A) => ({ ...A, batchNumber: w }));
      }
    },
    z = (r, f) => {
      p((g) => ({ ...g, [r]: f }));
    },
    k = () => h.reduce((r, f) => r + (parseFloat(f.weight) || 0), 0),
    D = () => {
      const r = { id: Date.now(), name: "", weight: "" };
      u((f) => [...f, r]);
    },
    G = (r) => {
      u((f) => f.filter((g) => g.id !== r));
    },
    M = (r, f, g) => {
      u((x) => x.map((N) => (N.id === r ? { ...N, [f]: g } : N)));
    },
    $ = () => {
      const r = parseFloat(o.logLengthFeet) || 0,
        f = parseFloat(o.logLengthInches) || 0,
        g = parseFloat(o.numberOfLogs) || 0,
        x = r * T.perFeetWeight,
        N = f * T.perInchWeight,
        A = (x + N) * g;
      (d(A), p((Z) => ({ ...Z, totalLogWeight: A.toFixed(1) })));
    },
    _ = () => {
      if (c <= 0) {
        p((g) => ({ ...g, fuelConsumption: "0.00" }));
        return;
      }
      const f = (((parseFloat(o.fuelOil) || 0) * 41) / c) * 1e3;
      p((g) => ({ ...g, fuelConsumption: f.toFixed(2) }));
    },
    P = () => {
      if (c <= 0) {
        p((A) => ({ ...A, aluminiumScrap: "0.00" }));
        return;
      }
      const r = parseFloat(o.silicon) || 0,
        f = parseFloat(o.magnesium) || 0,
        g = parseFloat(o.manganese) || 0,
        x = parseFloat(o.copper) || 0,
        N = k(),
        w =
          (c * 0.5) / 100 +
          (r +
            f +
            g +
            x +
            c +
            parseFloat(o.slag) +
            parseFloat(o.ironWaste) +
            N);
      p((A) => ({ ...A, aluminiumScrap: w.toFixed(2) }));
    },
    V = () => {
      const r = parseFloat(o.silicon) || 0,
        f = parseFloat(o.magnesium) || 0,
        g = parseFloat(o.manganese) || 0,
        x = parseFloat(o.copper) || 0,
        N = k(),
        A =
          (c * 0.5) / 100 +
          (r +
            f +
            g +
            x +
            c +
            parseFloat(o.slag) +
            parseFloat(o.ironWaste) +
            N) +
          r +
          f +
          g +
          x +
          N,
        Z = c + parseFloat(o.slag) + parseFloat(o.ironWaste) + (c * 0.5) / 100,
        X = A - Z,
        C = (c * 0.5) / 100,
        ue = X + C;
      p((we) => ({ ...we, weightLoss: ue.toFixed(2) }));
    },
    se = () => {
      const r = parseFloat(o.weightLoss) || 0,
        f = ae(),
        g = parseFloat(o.silicon) || 0,
        x = parseFloat(o.magnesium) || 0,
        N = parseFloat(o.manganese) || 0,
        w = parseFloat(o.copper) || 0,
        A = k(),
        Z = f + g + x + N + w + A;
      if (Z <= 0) {
        p((C) => ({ ...C, weightLossRecovery: "0.00" }));
        return;
      }
      const X = (r / Z) * 100;
      p((C) => ({ ...C, weightLossRecovery: X.toFixed(2) }));
    },
    ae = () => {
      const r = parseFloat(o.silicon) || 0,
        f = parseFloat(o.magnesium) || 0,
        g = parseFloat(o.manganese) || 0,
        x = parseFloat(o.copper) || 0,
        N = parseFloat(o.slag) || 0,
        w = parseFloat(o.ironWaste) || 0,
        A = k();
      return (c * 0.5) / 100 + (r + f + g + x + c + N + w + A);
    },
    ne = () => {
      const r = Number(c.toFixed(2)),
        f = ae(),
        g = parseFloat(o.silicon) || 0,
        x = parseFloat(o.magnesium) || 0,
        N = parseFloat(o.manganese) || 0,
        w = parseFloat(o.copper) || 0,
        A = k(),
        Z = f + g + x + N + w + A;
      if (Z <= 0) {
        p((C) => ({ ...C, aluminiumRecovery: "0.00" }));
        return;
      }
      const X = (r / Z) * 100;
      p((C) => ({ ...C, aluminiumRecovery: X.toFixed(2) }));
    },
    ce = () => {
      const r = parseFloat(o.slag) || 0,
        f = ae(),
        g = parseFloat(o.silicon) || 0,
        x = parseFloat(o.magnesium) || 0,
        N = parseFloat(o.manganese) || 0,
        w = parseFloat(o.copper) || 0,
        A = k(),
        Z = f + g + x + N + w + A;
      if (Z <= 0) {
        p((C) => ({ ...C, slagRecovery: "0.00" }));
        return;
      }
      const X = (r / Z) * 100;
      p((C) => ({ ...C, slagRecovery: X.toFixed(2) }));
    },
    me = () => {
      const r = parseFloat(o.ironWaste) || 0,
        f = ae(),
        g = parseFloat(o.silicon) || 0,
        x = parseFloat(o.magnesium) || 0,
        N = parseFloat(o.manganese) || 0,
        w = parseFloat(o.copper) || 0,
        A = k(),
        Z = f + g + x + N + w + A;
      if (Z <= 0) {
        p((C) => ({ ...C, ironRecovery: "0.00" }));
        return;
      }
      const X = (r / Z) * 100;
      p((C) => ({ ...C, ironRecovery: X.toFixed(2) }));
    },
    he = () => {
      U.success("✅ All calculations completed successfully!");
    },
    de = async () => {
      const r = {
        ...o,
        additionalMaterials: h,
        totalAlLogsWeight: c,
        batchInfo: T,
        id: `quick114_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        type: "quick-entry-114",
      };
      (L(r), b(!0));
    },
    ye = async () => {
      try {
        const r = await window.electronAPI.saveRecord(j, "quick-entry-114");
        r.success
          ? (U.success(`✅ Entry saved successfully!
Record ID: ${r.recordId}
Category: ${r.category}`),
            await J())
          : U.error("❌ Failed to save entry: " + r.error);
      } catch (r) {
        (U.error("❌ Error saving entry"),
          console.error("Error saving entry:", r));
      } finally {
        (b(!1), L(null));
      }
    },
    oe = () => {
      (b(!1), L(null), U.info("💾 Save cancelled by user"));
    },
    J = async () => {
      (p({
        batchNumber: "",
        fuelOil: "",
        aluminiumScrap: "",
        silicon: "",
        magnesium: "",
        manganese: "",
        copper: "",
        logLengthFeet: "",
        logLengthInches: "",
        numberOfLogs: "",
        totalLogWeight: "",
        slag: "",
        ironWaste: "",
        weightLoss: "",
        weightLossRecovery: "",
        aluminiumRecovery: "",
        slagRecovery: "",
        ironRecovery: "",
        fuelConsumption: "",
      }),
        d(0),
        u([]),
        await F(),
        U.info("🔄 Form cleared successfully!"));
    },
    H = () =>
      l.jsxs("div", {
        className: "batch-info",
        children: [
          l.jsx("div", {
            className: "section-title",
            children: "Batch Information",
          }),
          l.jsxs("div", {
            className: "batch-grid",
            children: [
              l.jsxs("div", {
                className: "batch-item",
                children: [
                  l.jsx("span", {
                    className: "batch-label",
                    children: "Batch Number:",
                  }),
                  l.jsx("input", {
                    type: "text",
                    className: "form-input",
                    placeholder: "Auto-generated",
                    value: o.batchNumber,
                    disabled: !0,
                  }),
                ],
              }),
              l.jsx("br", {}),
              l.jsxs("div", {
                className: "batch-item",
                children: [
                  l.jsx("span", {
                    className: "batch-label",
                    children: "Diameter:",
                  }),
                  l.jsxs("span", {
                    className: "batch-value",
                    children: [T.diameter, " mm"],
                  }),
                ],
              }),
              l.jsxs("div", {
                className: "batch-item",
                children: [
                  l.jsx("span", {
                    className: "batch-label",
                    children: "Per Feet Weight:",
                  }),
                  l.jsxs("span", {
                    className: "batch-value",
                    children: [T.perFeetWeight, " kg"],
                  }),
                ],
              }),
              l.jsxs("div", {
                className: "batch-item",
                children: [
                  l.jsx("span", {
                    className: "batch-label",
                    children: "Per Inch Weight:",
                  }),
                  l.jsxs("span", {
                    className: "batch-value",
                    children: [T.perInchWeight, " kg"],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    le = () =>
      l.jsxs("div", {
        className: "form-section",
        children: [
          l.jsx("div", {
            className: "section-title",
            children: "Input Raw Materials",
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", { className: "form-label", children: "Fuel Oil" }),
              l.jsx("input", {
                type: "text",
                className: "form-input",
                placeholder: "Enter fuel oil consumption",
                value: o.fuelOil,
                onChange: (r) => z("fuelOil", r.target.value),
              }),
              l.jsx("div", { className: "form-unit", children: 'inch(")' }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", {
                className: "form-label",
                children: "Aluminium Scrap",
              }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                placeholder: "Enter weight",
                value: o.aluminiumScrap,
                disabled: !0,
                onChange: (r) => z("aluminiumScrap", r.target.value),
              }),
              l.jsx("div", { className: "form-unit", children: "Kg" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", { className: "form-label", children: "Silicon" }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                placeholder: "Enter silicon weight in kg",
                value: o.silicon,
                onChange: (r) => z("silicon", r.target.value),
              }),
              l.jsx("div", { className: "form-unit", children: "Kg" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", { className: "form-label", children: "Magnesium" }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                placeholder: "Enter magnesium weight in kg",
                value: o.magnesium,
                onChange: (r) => z("magnesium", r.target.value),
              }),
              l.jsx("div", { className: "form-unit", children: "Kg" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", { className: "form-label", children: "Manganese" }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                placeholder: "Enter manganese weight in kg",
                value: o.manganese,
                onChange: (r) => z("manganese", r.target.value),
              }),
              l.jsx("div", { className: "form-unit", children: "Kg" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", { className: "form-label", children: "Copper" }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                placeholder: "Enter copper weight in kg",
                value: o.copper,
                onChange: (r) => z("copper", r.target.value),
              }),
              l.jsx("div", { className: "form-unit", children: "Kg" }),
            ],
          }),
          h.map((r) =>
            l.jsxs(
              "div",
              {
                className: "form-grid",
                children: [
                  l.jsx("div", {
                    className: "form-label",
                    children: l.jsx("input", {
                      type: "text",
                      className: "form-input material-name",
                      placeholder: "Enter material name",
                      value: r.name,
                      onChange: (f) => M(r.id, "name", f.target.value),
                    }),
                  }),
                  l.jsx("input", {
                    type: "number",
                    className: "form-input",
                    placeholder: "Enter weight in kg",
                    value: r.weight,
                    onChange: (f) => M(r.id, "weight", f.target.value),
                  }),
                  l.jsx("div", {
                    className: "form-unit",
                    children: l.jsx("button", {
                      className: "btn btn-secondary remove-btn",
                      onClick: () => G(r.id),
                      style: { padding: "4px 8px", fontSize: "0.8rem" },
                      children: "✕",
                    }),
                  }),
                ],
              },
              r.id,
            ),
          ),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", { className: "form-label" }),
              l.jsx("button", {
                className: "btn btn-primary",
                onClick: D,
                style: { width: "100%", marginTop: "10px" },
                children: "+ Add Material",
              }),
              l.jsx("div", { className: "form-unit" }),
            ],
          }),
        ],
      }),
    ie = () =>
      l.jsxs("div", {
        className: "form-section",
        children: [
          l.jsx("div", {
            className: "section-title",
            children: "Output Materials",
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", {
                className: "form-label",
                children: "Aluminium Log Length (Feet)",
              }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                placeholder: "Enter length in feet",
                value: o.logLengthFeet,
                onChange: (r) => z("logLengthFeet", r.target.value),
              }),
              l.jsx("div", { className: "form-unit", children: "feet" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", {
                className: "form-label",
                children: "Aluminium Log Length (Inches)",
              }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                placeholder: "Enter length in inches",
                value: o.logLengthInches,
                onChange: (r) => z("logLengthInches", r.target.value),
              }),
              l.jsx("div", { className: "form-unit", children: "inch" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", {
                className: "form-label",
                children: "Number of Logs",
              }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                placeholder: "Enter number of logs",
                value: o.numberOfLogs,
                onChange: (r) => z("numberOfLogs", r.target.value),
              }),
              l.jsx("div", { className: "form-unit", children: "pieces" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", {
                className: "form-label",
                children: "Total Aluminium Log Weight",
              }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                disabled: !0,
                value: c.toFixed(2),
              }),
              l.jsx("div", { className: "form-unit", children: "Kg" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", { className: "form-label", children: "Slag" }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                placeholder: "Enter slag weight in kg",
                value: o.slag,
                onChange: (r) => z("slag", r.target.value),
              }),
              l.jsx("div", { className: "form-unit", children: "Kg" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", { className: "form-label", children: "Iron Waste" }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                placeholder: "Enter iron waste weight in kg",
                value: o.ironWaste,
                onChange: (r) => z("ironWaste", r.target.value),
              }),
              l.jsx("div", { className: "form-unit", children: "Kg" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", {
                className: "form-label",
                children: "Weight Loss",
              }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                disabled: !0,
                value: o.weightLoss,
              }),
              l.jsx("div", { className: "form-unit", children: "Kg" }),
            ],
          }),
        ],
      }),
    R = () =>
      l.jsxs("div", {
        className: "form-section",
        children: [
          l.jsx("div", {
            className: "section-title",
            children: "Recovery Data (%)",
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", {
                className: "form-label",
                children: "Aluminium Recovery",
              }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                disabled: !0,
                value: o.aluminiumRecovery,
              }),
              l.jsx("div", { className: "form-unit", children: "%" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", {
                className: "form-label",
                children: "Slag Recovery",
              }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                disabled: !0,
                value: o.slagRecovery,
              }),
              l.jsx("div", { className: "form-unit", children: "%" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", {
                className: "form-label",
                children: "Iron Recovery",
              }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                disabled: !0,
                value: o.ironRecovery,
              }),
              l.jsx("div", { className: "form-unit", children: "%" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", {
                className: "form-label",
                children: "Weight Loss recovery",
              }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                disabled: !0,
                value: o.weightLossRecovery,
              }),
              l.jsx("div", { className: "form-unit", children: "%" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", {
                className: "form-label",
                children: "Fuel Consumption per Ton",
              }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                disabled: !0,
                value: o.fuelConsumption,
              }),
              l.jsx("div", { className: "form-unit", children: "Kg" }),
            ],
          }),
        ],
      });
  return l.jsxs("div", {
    className: "main-container",
    children: [
      l.jsx(rt, { currentPage: "Quick Entry - Ø114" }),
      l.jsxs("div", {
        className: "content",
        children: [
          H(),
          le(),
          ie(),
          R(),
          l.jsxs("div", {
            className: "note-box",
            children: [
              l.jsx("strong", { children: "Note:" }),
              " Gray fields are calculated automatically based on formulas. Orange fields are for manual input.",
            ],
          }),
          l.jsxs("div", {
            className: "form-actions",
            children: [
              l.jsx("button", {
                className: "btn btn-primary",
                onClick: he,
                children: "Calculate",
              }),
              l.jsx("button", {
                className: "btn btn-success",
                onClick: de,
                children: "Save Entry",
              }),
              l.jsx("button", {
                className: "btn btn-secondary",
                onClick: J,
                children: "Clear Form",
              }),
            ],
          }),
        ],
      }),
      y && j && l.jsx(Ny, { recordData: j, onConfirm: ye, onCancel: oe }),
      l.jsx(Xe, {
        position: "top-right",
        autoClose: 5e3,
        hideProgressBar: !1,
        newestOnTop: !1,
        closeOnClick: !0,
        rtl: !1,
        pauseOnFocusLoss: !0,
        draggable: !0,
        pauseOnHover: !0,
        theme: "light",
      }),
    ],
  });
}
function Ny({ recordData: c, onConfirm: d, onCancel: h }) {
  const u =
    (parseFloat(c.aluminiumScrap) || 0) +
    (parseFloat(c.silicon) || 0) +
    (parseFloat(c.magnesium) || 0) +
    (parseFloat(c.manganese) || 0) +
    (parseFloat(c.copper) || 0) +
    (c.additionalMaterials?.reduce(
      (y, b) => y + (parseFloat(b.weight) || 0),
      0,
    ) || 0);
  return l.jsx("div", {
    className: "modal-overlay",
    children: l.jsxs("div", {
      className: "modal verification-modal",
      children: [
        l.jsxs("div", {
          className: "modal-header",
          children: [
            l.jsx("h2", { children: "🔍 Verify Record Details" }),
            l.jsx("button", {
              onClick: h,
              className: "modal-close",
              children: "×",
            }),
          ],
        }),
        l.jsx("div", {
          className: "modal-body",
          children: l.jsxs("div", {
            className: "verification-content",
            children: [
              l.jsx("div", { className: "verification-icon", children: "📋" }),
              l.jsx("p", {
                className: "verification-title",
                children: "Please verify the following details before saving:",
              }),
              l.jsxs("div", {
                className: "verification-details",
                children: [
                  l.jsxs("div", {
                    className: "detail-row",
                    children: [
                      l.jsx("span", {
                        className: "detail-label",
                        children: "Batch Number:",
                      }),
                      l.jsx("span", {
                        className: "detail-value",
                        children: c.batchNumber,
                      }),
                    ],
                  }),
                  l.jsxs("div", {
                    className: "detail-row",
                    children: [
                      l.jsx("span", {
                        className: "detail-label",
                        children: "Fuel Oil:",
                      }),
                      l.jsx("span", {
                        className: "detail-value",
                        children: c.fuelOil || "Not entered",
                      }),
                    ],
                  }),
                  l.jsxs("div", {
                    className: "detail-row",
                    children: [
                      l.jsx("span", {
                        className: "detail-label",
                        children: "Total Log Weight:",
                      }),
                      l.jsxs("span", {
                        className: "detail-value",
                        children: [c.totalLogWeight || "0", " kg"],
                      }),
                    ],
                  }),
                  l.jsxs("div", {
                    className: "detail-row",
                    children: [
                      l.jsx("span", {
                        className: "detail-label",
                        children: "Aluminium Recovery:",
                      }),
                      l.jsxs("span", {
                        className: "detail-value",
                        children: [c.aluminiumRecovery || "0", "%"],
                      }),
                    ],
                  }),
                  l.jsxs("div", {
                    className: "detail-row",
                    children: [
                      l.jsx("span", {
                        className: "detail-label",
                        children: "Total Input Materials:",
                      }),
                      l.jsxs("span", {
                        className: "detail-value",
                        children: [u.toFixed(2), " kg"],
                      }),
                    ],
                  }),
                ],
              }),
              l.jsxs("div", {
                className: "verification-warning",
                children: [
                  l.jsx("div", { className: "warning-icon", children: "⚠️" }),
                  l.jsx("p", {
                    children:
                      "Please review all details carefully. This action cannot be undone.",
                  }),
                ],
              }),
            ],
          }),
        }),
        l.jsxs("div", {
          className: "modal-footer",
          children: [
            l.jsx("button", {
              onClick: h,
              className: "btn btn-secondary",
              children: "Cancel",
            }),
            l.jsx("button", {
              onClick: d,
              className: "btn btn-success",
              children: "✅ Confirm & Save",
            }),
          ],
        }),
      ],
    }),
  });
}
function jy() {
  nt();
  const [c, d] = S.useState(0),
    [h, u] = S.useState([]),
    [y, b] = S.useState(!1),
    [j, L] = S.useState(null),
    [o, p] = S.useState({
      batchNumber: "",
      fuelOil: "",
      aluminiumScrap: "",
      silicon: "",
      magnesium: "",
      manganese: "",
      copper: "",
      logLengthFeet: "",
      logLengthInches: "",
      numberOfLogs: "",
      totalLogWeight: "",
      slag: "",
      ironWaste: "",
      weightLoss: "",
      weightLossRecovery: "",
      aluminiumRecovery: "",
      slagRecovery: "",
      ironRecovery: "",
      fuelConsumption: "",
    }),
    [T] = S.useState({ diameter: 114, perFeetWeight: 8.4, perInchWeight: 0.7 });
  (S.useEffect(() => {
    K();
  }, []),
    S.useEffect(() => {
      (M(), $(), _(), P(), se(), ae(), ne(), ce());
    }, [
      o.logLengthFeet,
      o.logLengthInches,
      o.numberOfLogs,
      o.fuelOil,
      o.silicon,
      o.magnesium,
      o.manganese,
      o.copper,
      o.slag,
      o.ironWaste,
      h,
      c,
    ]));
  const K = async () => {
      try {
        const R = await window.electronAPI.loadRecords();
        let r = 0;
        R.success &&
          R.records.length > 0 &&
          R.records
            .filter((X) => X.batchNumber && X.batchNumber.includes("Ø114"))
            .forEach((X) => {
              const C = X.batchNumber.split("/");
              if (C.length >= 4) {
                const ue = parseInt(C[3]);
                !isNaN(ue) && ue > r && (r = ue);
              }
            });
        const f = r + 1,
          g = new Date(),
          x = String(g.getDate()).padStart(2, "0"),
          N = String(g.getMonth() + 1).padStart(2, "0"),
          w = String(f).padStart(3, "0"),
          A = `Ø114/${x}/${N}/${w}`;
        p((Z) => ({ ...Z, batchNumber: A }));
      } catch (R) {
        console.error("Error generating batch number:", R);
        const r = new Date(),
          f = String(r.getDate()).padStart(2, "0"),
          g = String(r.getMonth() + 1).padStart(2, "0"),
          x = Math.floor(Math.random() * 1e3)
            .toString()
            .padStart(3, "0"),
          N = `Ø114/${f}/${g}/${x}`;
        p((w) => ({ ...w, batchNumber: N }));
      }
    },
    F = (R, r) => {
      p((f) => ({ ...f, [R]: r }));
    },
    z = () => h.reduce((R, r) => R + (parseFloat(r.weight) || 0), 0),
    k = () => {
      const R = { id: Date.now(), name: "", weight: "" };
      u((r) => [...r, R]);
    },
    D = (R) => {
      u((r) => r.filter((f) => f.id !== R));
    },
    G = (R, r, f) => {
      u((g) => g.map((x) => (x.id === R ? { ...x, [r]: f } : x)));
    },
    M = () => {
      const R = parseFloat(o.logLengthFeet) || 0,
        r = parseFloat(o.logLengthInches) || 0,
        f = parseFloat(o.numberOfLogs) || 0,
        g = R * T.perFeetWeight,
        x = r * T.perInchWeight,
        w = (g + x) * f;
      (d(w), p((A) => ({ ...A, totalLogWeight: w.toFixed(1) })));
    },
    $ = () => {
      if (c <= 0) {
        p((f) => ({ ...f, fuelConsumption: "0.00" }));
        return;
      }
      const r = (((parseFloat(o.fuelOil) || 0) * 41) / c) * 1e3;
      p((f) => ({ ...f, fuelConsumption: r.toFixed(2) }));
    },
    _ = () => {
      if (c <= 0) {
        p((w) => ({ ...w, aluminiumScrap: "0.00" }));
        return;
      }
      const R = parseFloat(o.silicon) || 0,
        r = parseFloat(o.magnesium) || 0,
        f = parseFloat(o.manganese) || 0,
        g = parseFloat(o.copper) || 0,
        x = z(),
        N =
          (c * 0.5) / 100 +
          (R +
            r +
            f +
            g +
            c +
            parseFloat(o.slag) +
            parseFloat(o.ironWaste) +
            x);
      p((w) => ({ ...w, aluminiumScrap: N.toFixed(2) }));
    },
    P = () => {
      const R = parseFloat(o.silicon) || 0,
        r = parseFloat(o.magnesium) || 0,
        f = parseFloat(o.manganese) || 0,
        g = parseFloat(o.copper) || 0,
        x = z(),
        w =
          (c * 0.5) / 100 +
          (R +
            r +
            f +
            g +
            c +
            parseFloat(o.slag) +
            parseFloat(o.ironWaste) +
            x) +
          R +
          r +
          f +
          g +
          x,
        A = c + parseFloat(o.slag) + parseFloat(o.ironWaste) + (c * 0.5) / 100,
        Z = w - A,
        X = (c * 0.5) / 100,
        C = Z + X;
      p((ue) => ({ ...ue, weightLoss: C.toFixed(2) }));
    },
    V = () => {
      const R = parseFloat(o.silicon) || 0,
        r = parseFloat(o.magnesium) || 0,
        f = parseFloat(o.manganese) || 0,
        g = parseFloat(o.copper) || 0,
        x = parseFloat(o.slag) || 0,
        N = parseFloat(o.ironWaste) || 0,
        w = z();
      return (c * 0.5) / 100 + (R + r + f + g + c + x + N + w);
    },
    se = () => {
      const R = parseFloat(o.weightLoss) || 0,
        r = V(),
        f = parseFloat(o.silicon) || 0,
        g = parseFloat(o.magnesium) || 0,
        x = parseFloat(o.manganese) || 0,
        N = parseFloat(o.copper) || 0,
        w = z(),
        A = r + f + g + x + N + w;
      if (A <= 0) {
        p((X) => ({ ...X, weightLossRecovery: "0.00" }));
        return;
      }
      const Z = (R / A) * 100;
      p((X) => ({ ...X, weightLossRecovery: Z.toFixed(2) }));
    },
    ae = () => {
      const R = c,
        r = V(),
        f = parseFloat(o.silicon) || 0,
        g = parseFloat(o.magnesium) || 0,
        x = parseFloat(o.manganese) || 0,
        N = parseFloat(o.copper) || 0,
        w = z(),
        A = r + f + g + x + N + w;
      if (A <= 0) {
        p((X) => ({ ...X, aluminiumRecovery: "0.00" }));
        return;
      }
      const Z = (R / A) * 100;
      p((X) => ({ ...X, aluminiumRecovery: Z.toFixed(2) }));
    },
    ne = () => {
      const R = parseFloat(o.slag) || 0,
        r = V(),
        f = parseFloat(o.silicon) || 0,
        g = parseFloat(o.magnesium) || 0,
        x = parseFloat(o.manganese) || 0,
        N = parseFloat(o.copper) || 0,
        w = z(),
        A = r + f + g + x + N + w;
      if (A <= 0) {
        p((X) => ({ ...X, slagRecovery: "0.00" }));
        return;
      }
      const Z = (R / A) * 100;
      p((X) => ({ ...X, slagRecovery: Z.toFixed(2) }));
    },
    ce = () => {
      const R = parseFloat(o.ironWaste) || 0,
        r = V(),
        f = parseFloat(o.silicon) || 0,
        g = parseFloat(o.magnesium) || 0,
        x = parseFloat(o.manganese) || 0,
        N = parseFloat(o.copper) || 0,
        w = z(),
        A = r + f + g + x + N + w;
      if (A <= 0) {
        p((X) => ({ ...X, ironRecovery: "0.00" }));
        return;
      }
      const Z = (R / A) * 100;
      p((X) => ({ ...X, ironRecovery: Z.toFixed(2) }));
    },
    me = () => {
      U.success("✅ All calculations completed successfully!");
    },
    he = async () => {
      const R = {
        ...o,
        additionalMaterials: h,
        totalAlLogsWeight: c,
        batchInfo: T,
        id: `full114_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        type: "full-entry-114",
      };
      (L(R), b(!0));
    },
    de = async () => {
      try {
        const R = await window.electronAPI.saveRecord(j, "full-entry-114");
        R.success
          ? (U.success(`✅ Entry saved successfully!
Record ID: ${R.recordId}
Category: ${R.category}`),
            await oe())
          : U.error("❌ Failed to save entry: " + R.error);
      } catch (R) {
        (U.error("❌ Error saving entry"),
          console.error("Error saving entry:", R));
      } finally {
        (b(!1), L(null));
      }
    },
    ye = () => {
      (b(!1), L(null), U.info("💾 Save cancelled by user"));
    },
    oe = async () => {
      (p({
        batchNumber: "",
        fuelOil: "",
        aluminiumScrap: "",
        silicon: "",
        magnesium: "",
        manganese: "",
        copper: "",
        logLengthFeet: "",
        logLengthInches: "",
        numberOfLogs: "",
        totalLogWeight: "",
        slag: "",
        ironWaste: "",
        weightLoss: "",
        weightLossRecovery: "",
        aluminiumRecovery: "",
        slagRecovery: "",
        ironRecovery: "",
        fuelConsumption: "",
      }),
        d(0),
        u([]),
        await K(),
        U.info("🔄 Form cleared successfully!"));
    },
    J = () =>
      l.jsxs("div", {
        className: "batch-info",
        children: [
          l.jsx("div", {
            className: "section-title",
            children: "Batch Information",
          }),
          l.jsxs("div", {
            className: "batch-grid",
            children: [
              l.jsxs("div", {
                className: "batch-item",
                children: [
                  l.jsx("span", {
                    className: "batch-label",
                    children: "Batch Number:",
                  }),
                  l.jsx("input", {
                    type: "text",
                    className: "form-input",
                    placeholder: "Auto-generated",
                    value: o.batchNumber,
                    disabled: !0,
                  }),
                ],
              }),
              l.jsx("br", {}),
              l.jsxs("div", {
                className: "batch-item",
                children: [
                  l.jsx("span", {
                    className: "batch-label",
                    children: "Diameter:",
                  }),
                  l.jsxs("span", {
                    className: "batch-value",
                    children: [T.diameter, " mm"],
                  }),
                ],
              }),
              l.jsxs("div", {
                className: "batch-item",
                children: [
                  l.jsx("span", {
                    className: "batch-label",
                    children: "Per Feet Weight:",
                  }),
                  l.jsxs("span", {
                    className: "batch-value",
                    children: [T.perFeetWeight, " kg"],
                  }),
                ],
              }),
              l.jsxs("div", {
                className: "batch-item",
                children: [
                  l.jsx("span", {
                    className: "batch-label",
                    children: "Per Inch Weight:",
                  }),
                  l.jsxs("span", {
                    className: "batch-value",
                    children: [T.perInchWeight, " kg"],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    H = () =>
      l.jsxs("div", {
        className: "form-section",
        children: [
          l.jsx("div", {
            className: "section-title",
            children: "Input Raw Materials",
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", { className: "form-label", children: "Fuel Oil" }),
              l.jsx("input", {
                type: "text",
                className: "form-input",
                placeholder: "Enter fuel oil consumption",
                value: o.fuelOil,
                onChange: (R) => F("fuelOil", R.target.value),
              }),
              l.jsx("div", { className: "form-unit", children: 'inch(")' }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", {
                className: "form-label",
                children: "Aluminium Scrap",
              }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                placeholder: "Enter weight",
                value: o.aluminiumScrap,
                onChange: (R) => F("aluminiumScrap", R.target.value),
              }),
              l.jsx("div", { className: "form-unit", children: "Kg" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", { className: "form-label", children: "Silicon" }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                placeholder: "Enter silicon weight in kg",
                value: o.silicon,
                onChange: (R) => F("silicon", R.target.value),
              }),
              l.jsx("div", { className: "form-unit", children: "Kg" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", { className: "form-label", children: "Magnesium" }),
              l.jsx("input", {
                type: "text",
                className: "form-input",
                placeholder: "Enter magnesium weight in kg",
                value: o.magnesium,
                onChange: (R) => F("magnesium", R.target.value),
              }),
              l.jsx("div", { className: "form-unit", children: "Kg" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", { className: "form-label", children: "Manganese" }),
              l.jsx("input", {
                type: "text",
                className: "form-input",
                placeholder: "Enter manganese weight in kg",
                value: o.manganese,
                onChange: (R) => F("manganese", R.target.value),
              }),
              l.jsx("div", { className: "form-unit", children: "Kg" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", { className: "form-label", children: "Copper" }),
              l.jsx("input", {
                type: "text",
                className: "form-input",
                placeholder: "Enter copper weight in kg",
                value: o.copper,
                onChange: (R) => F("copper", R.target.value),
              }),
              l.jsx("div", { className: "form-unit", children: "Kg" }),
            ],
          }),
          h.map((R) =>
            l.jsxs(
              "div",
              {
                className: "form-grid",
                children: [
                  l.jsx("div", {
                    className: "form-label",
                    children: l.jsx("input", {
                      type: "text",
                      className: "form-input material-name",
                      placeholder: "Enter material name",
                      value: R.name,
                      onChange: (r) => G(R.id, "name", r.target.value),
                    }),
                  }),
                  l.jsx("input", {
                    type: "number",
                    className: "form-input",
                    placeholder: "Enter weight in kg",
                    value: R.weight,
                    onChange: (r) => G(R.id, "weight", r.target.value),
                  }),
                  l.jsx("div", {
                    className: "form-unit",
                    children: l.jsx("button", {
                      className: "btn btn-secondary remove-btn",
                      onClick: () => D(R.id),
                      style: { padding: "4px 8px", fontSize: "0.8rem" },
                      children: "✕",
                    }),
                  }),
                ],
              },
              R.id,
            ),
          ),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", { className: "form-label" }),
              l.jsx("button", {
                className: "btn btn-primary",
                onClick: k,
                style: { width: "100%", marginTop: "10px" },
                children: "+ Add Material",
              }),
              l.jsx("div", { className: "form-unit" }),
            ],
          }),
        ],
      }),
    le = () =>
      l.jsxs("div", {
        className: "form-section",
        children: [
          l.jsx("div", {
            className: "section-title",
            children: "Output Materials",
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", {
                className: "form-label",
                children: "Aluminium Log Length (Feet)",
              }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                placeholder: "Enter length in feet",
                value: o.logLengthFeet,
                onChange: (R) => F("logLengthFeet", R.target.value),
              }),
              l.jsx("div", { className: "form-unit", children: "feet" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", {
                className: "form-label",
                children: "Aluminium Log Length (Inches)",
              }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                placeholder: "Enter length in inches",
                value: o.logLengthInches,
                onChange: (R) => F("logLengthInches", R.target.value),
              }),
              l.jsx("div", { className: "form-unit", children: "inch" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", {
                className: "form-label",
                children: "Number of Logs",
              }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                placeholder: "Enter number of logs",
                value: o.numberOfLogs,
                onChange: (R) => F("numberOfLogs", R.target.value),
              }),
              l.jsx("div", { className: "form-unit", children: "pieces" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", {
                className: "form-label",
                children: "Total Aluminium Log Weight",
              }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                disabled: !0,
                value: c.toFixed(2),
              }),
              l.jsx("div", { className: "form-unit", children: "Kg" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", { className: "form-label", children: "Slag" }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                placeholder: "Enter slag weight in kg",
                value: o.slag,
                onChange: (R) => F("slag", R.target.value),
              }),
              l.jsx("div", { className: "form-unit", children: "Kg" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", { className: "form-label", children: "Iron Waste" }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                placeholder: "Enter iron waste weight in kg",
                value: o.ironWaste,
                onChange: (R) => F("ironWaste", R.target.value),
              }),
              l.jsx("div", { className: "form-unit", children: "Kg" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", {
                className: "form-label",
                children: "Weight Loss",
              }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                disabled: !0,
                value: o.weightLoss,
              }),
              l.jsx("div", { className: "form-unit", children: "Kg" }),
            ],
          }),
        ],
      }),
    ie = () =>
      l.jsxs("div", {
        className: "form-section",
        children: [
          l.jsx("div", {
            className: "section-title",
            children: "Recovery Data (%)",
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", {
                className: "form-label",
                children: "Aluminium Recovery",
              }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                disabled: !0,
                value: o.aluminiumRecovery,
              }),
              l.jsx("div", { className: "form-unit", children: "%" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", {
                className: "form-label",
                children: "Slag Recovery",
              }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                disabled: !0,
                value: o.slagRecovery,
              }),
              l.jsx("div", { className: "form-unit", children: "%" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", {
                className: "form-label",
                children: "Iron Recovery",
              }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                disabled: !0,
                value: o.ironRecovery,
              }),
              l.jsx("div", { className: "form-unit", children: "%" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", {
                className: "form-label",
                children: "Weight Loss recovery",
              }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                disabled: !0,
                value: o.weightLossRecovery,
              }),
              l.jsx("div", { className: "form-unit", children: "%" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", {
                className: "form-label",
                children: "Fuel Consumption per Ton",
              }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                disabled: !0,
                value: o.fuelConsumption,
              }),
              l.jsx("div", { className: "form-unit", children: "Kg" }),
            ],
          }),
        ],
      });
  return l.jsxs("div", {
    className: "main-container",
    children: [
      l.jsx(rt, { currentPage: "Full Entry - Ø114" }),
      l.jsxs("div", {
        className: "content",
        children: [
          J(),
          H(),
          le(),
          ie(),
          l.jsxs("div", {
            className: "note-box",
            children: [
              l.jsx("strong", { children: "Note:" }),
              " Gray fields are calculated automatically based on formulas. Orange fields are for manual input.",
            ],
          }),
          l.jsxs("div", {
            className: "form-actions",
            children: [
              l.jsx("button", {
                className: "btn btn-primary",
                onClick: me,
                children: "Calculate",
              }),
              l.jsx("button", {
                className: "btn btn-success",
                onClick: he,
                children: "Save Entry",
              }),
              l.jsx("button", {
                className: "btn btn-secondary",
                onClick: oe,
                children: "Clear Form",
              }),
            ],
          }),
        ],
      }),
      y && j && l.jsx(Sy, { recordData: j, onConfirm: de, onCancel: ye }),
      l.jsx(Xe, {
        position: "top-right",
        autoClose: 5e3,
        hideProgressBar: !1,
        newestOnTop: !1,
        closeOnClick: !0,
        rtl: !1,
        pauseOnFocusLoss: !0,
        draggable: !0,
        pauseOnHover: !0,
        theme: "light",
      }),
    ],
  });
}
function Sy({ recordData: c, onConfirm: d, onCancel: h }) {
  const u =
    (parseFloat(c.aluminiumScrap) || 0) +
    (parseFloat(c.silicon) || 0) +
    (parseFloat(c.magnesium) || 0) +
    (parseFloat(c.manganese) || 0) +
    (parseFloat(c.copper) || 0) +
    (c.additionalMaterials?.reduce(
      (y, b) => y + (parseFloat(b.weight) || 0),
      0,
    ) || 0);
  return l.jsx("div", {
    className: "modal-overlay",
    children: l.jsxs("div", {
      className: "modal verification-modal",
      children: [
        l.jsxs("div", {
          className: "modal-header",
          children: [
            l.jsx("h2", { children: "🔍 Verify Record Details" }),
            l.jsx("button", {
              onClick: h,
              className: "modal-close",
              children: "×",
            }),
          ],
        }),
        l.jsx("div", {
          className: "modal-body",
          children: l.jsxs("div", {
            className: "verification-content",
            children: [
              l.jsx("div", { className: "verification-icon", children: "📋" }),
              l.jsx("p", {
                className: "verification-title",
                children: "Please verify the following details before saving:",
              }),
              l.jsxs("div", {
                className: "verification-details",
                children: [
                  l.jsxs("div", {
                    className: "detail-row",
                    children: [
                      l.jsx("span", {
                        className: "detail-label",
                        children: "Batch Number:",
                      }),
                      l.jsx("span", {
                        className: "detail-value",
                        children: c.batchNumber,
                      }),
                    ],
                  }),
                  l.jsxs("div", {
                    className: "detail-row",
                    children: [
                      l.jsx("span", {
                        className: "detail-label",
                        children: "Fuel Oil:",
                      }),
                      l.jsx("span", {
                        className: "detail-value",
                        children: c.fuelOil || "Not entered",
                      }),
                    ],
                  }),
                  l.jsxs("div", {
                    className: "detail-row",
                    children: [
                      l.jsx("span", {
                        className: "detail-label",
                        children: "Total Log Weight:",
                      }),
                      l.jsxs("span", {
                        className: "detail-value",
                        children: [c.totalLogWeight || "0", " kg"],
                      }),
                    ],
                  }),
                  l.jsxs("div", {
                    className: "detail-row",
                    children: [
                      l.jsx("span", {
                        className: "detail-label",
                        children: "Aluminium Recovery:",
                      }),
                      l.jsxs("span", {
                        className: "detail-value",
                        children: [c.aluminiumRecovery || "0", "%"],
                      }),
                    ],
                  }),
                  l.jsxs("div", {
                    className: "detail-row",
                    children: [
                      l.jsx("span", {
                        className: "detail-label",
                        children: "Total Input Materials:",
                      }),
                      l.jsxs("span", {
                        className: "detail-value",
                        children: [u.toFixed(2), " kg"],
                      }),
                    ],
                  }),
                ],
              }),
              l.jsxs("div", {
                className: "verification-warning",
                children: [
                  l.jsx("div", { className: "warning-icon", children: "⚠️" }),
                  l.jsx("p", {
                    children:
                      "Please review all details carefully. This action cannot be undone.",
                  }),
                ],
              }),
            ],
          }),
        }),
        l.jsxs("div", {
          className: "modal-footer",
          children: [
            l.jsx("button", {
              onClick: h,
              className: "btn btn-secondary",
              children: "Cancel",
            }),
            l.jsx("button", {
              onClick: d,
              className: "btn btn-success",
              children: "✅ Confirm & Save",
            }),
          ],
        }),
      ],
    }),
  });
}
function Ey() {
  nt();
  const [c, d] = S.useState(0),
    [h, u] = S.useState([]),
    [y, b] = S.useState(!1),
    [j, L] = S.useState(null),
    [o, p] = S.useState({
      batchNumber: "",
      fuelOil: "",
      aluminiumScrap: "",
      silicon: "",
      magnesium: "",
      manganese: "",
      copper: "",
      logLengthFeet: "",
      logLengthInches: "",
      numberOfLogs: "",
      totalLogWeight: "",
      slag: "",
      ironWaste: "",
      weightLoss: "",
      weightLossRecovery: "",
      aluminiumRecovery: "",
      slagRecovery: "",
      ironRecovery: "",
      fuelConsumption: "",
    }),
    [T, K] = S.useState({
      diameter: 127,
      perFeetWeight: 10.42,
      perInchWeight: 0.87,
    });
  (S.useEffect(() => {
    (async () => {
      try {
        const f = await window.electronAPI.getSettings();
        f.success &&
          f.settings.batchInfo &&
          f.settings.batchInfo["full-entry-127"] &&
          K(f.settings.batchInfo["full-entry-127"]);
      } catch (f) {
        console.error("Error loading batch info:", f);
      }
    })();
  }, []),
    S.useEffect(() => {
      F();
    }, []),
    S.useEffect(() => {
      ($(), _(), P(), V(), ae(), ne(), ce(), me());
    }, [
      o.logLengthFeet,
      o.logLengthInches,
      o.numberOfLogs,
      o.fuelOil,
      o.silicon,
      o.magnesium,
      o.manganese,
      o.copper,
      o.slag,
      o.ironWaste,
      h,
      c,
    ]));
  const F = async () => {
      try {
        const r = await window.electronAPI.loadRecords();
        let f = 0;
        r.success &&
          r.records.length > 0 &&
          r.records
            .filter((C) => C.batchNumber && C.batchNumber.includes("Ø127"))
            .forEach((C) => {
              const ue = C.batchNumber.split("/");
              if (ue.length >= 4) {
                const we = parseInt(ue[3]);
                !isNaN(we) && we > f && (f = we);
              }
            });
        const g = f + 1,
          x = new Date(),
          N = String(x.getDate()).padStart(2, "0"),
          w = String(x.getMonth() + 1).padStart(2, "0"),
          A = String(g).padStart(3, "0"),
          Z = `Ø127/${N}/${w}/${A}`;
        p((X) => ({ ...X, batchNumber: Z }));
      } catch (r) {
        console.error("Error generating batch number:", r);
        const f = new Date(),
          g = String(f.getDate()).padStart(2, "0"),
          x = String(f.getMonth() + 1).padStart(2, "0"),
          N = Math.floor(Math.random() * 1e3)
            .toString()
            .padStart(3, "0"),
          w = `Ø127/${g}/${x}/${N}`;
        p((A) => ({ ...A, batchNumber: w }));
      }
    },
    z = (r, f) => {
      p((g) => ({ ...g, [r]: f }));
    },
    k = () => h.reduce((r, f) => r + (parseFloat(f.weight) || 0), 0),
    D = () => {
      const r = { id: Date.now(), name: "", weight: "" };
      u((f) => [...f, r]);
    },
    G = (r) => {
      u((f) => f.filter((g) => g.id !== r));
    },
    M = (r, f, g) => {
      u((x) => x.map((N) => (N.id === r ? { ...N, [f]: g } : N)));
    },
    $ = () => {
      const r = parseFloat(o.logLengthFeet) || 0,
        f = parseFloat(o.logLengthInches) || 0,
        g = parseFloat(o.numberOfLogs) || 0,
        x = r * T.perFeetWeight,
        N = f * T.perInchWeight,
        A = (x + N) * g;
      (d(A), p((Z) => ({ ...Z, totalLogWeight: A.toFixed(1) })));
    },
    _ = () => {
      if (c <= 0) {
        p((g) => ({ ...g, fuelConsumption: "0.00" }));
        return;
      }
      const f = (((parseFloat(o.fuelOil) || 0) * 41) / c) * 1e3;
      p((g) => ({ ...g, fuelConsumption: f.toFixed(2) }));
    },
    P = () => {
      if (c <= 0) {
        p((A) => ({ ...A, aluminiumScrap: "0.00" }));
        return;
      }
      const r = parseFloat(o.silicon) || 0,
        f = parseFloat(o.magnesium) || 0,
        g = parseFloat(o.manganese) || 0,
        x = parseFloat(o.copper) || 0,
        N = k(),
        w =
          (c * 0.5) / 100 +
          (r +
            f +
            g +
            x +
            c +
            parseFloat(o.slag) +
            parseFloat(o.ironWaste) +
            N);
      p((A) => ({ ...A, aluminiumScrap: w.toFixed(2) }));
    },
    V = () => {
      const r = parseFloat(o.silicon) || 0,
        f = parseFloat(o.magnesium) || 0,
        g = parseFloat(o.manganese) || 0,
        x = parseFloat(o.copper) || 0,
        N = k(),
        A =
          (c * 0.5) / 100 +
          (r +
            f +
            g +
            x +
            c +
            parseFloat(o.slag) +
            parseFloat(o.ironWaste) +
            N) +
          r +
          f +
          g +
          x +
          N,
        Z = c + parseFloat(o.slag) + parseFloat(o.ironWaste) + (c * 0.5) / 100,
        X = A - Z,
        C = (c * 0.5) / 100,
        ue = X + C;
      p((we) => ({ ...we, weightLoss: ue.toFixed(2) }));
    },
    se = () => {
      const r = parseFloat(o.silicon) || 0,
        f = parseFloat(o.magnesium) || 0,
        g = parseFloat(o.manganese) || 0,
        x = parseFloat(o.copper) || 0,
        N = parseFloat(o.slag) || 0,
        w = parseFloat(o.ironWaste) || 0,
        A = k();
      return (c * 0.5) / 100 + (r + f + g + x + c + N + w + A);
    },
    ae = () => {
      const r = parseFloat(o.weightLoss) || 0,
        f = se(),
        g = parseFloat(o.silicon) || 0,
        x = parseFloat(o.magnesium) || 0,
        N = parseFloat(o.manganese) || 0,
        w = parseFloat(o.copper) || 0,
        A = k(),
        Z = f + g + x + N + w + A;
      if (Z <= 0) {
        p((C) => ({ ...C, weightLossRecovery: "0.00" }));
        return;
      }
      const X = (r / Z) * 100;
      p((C) => ({ ...C, weightLossRecovery: X.toFixed(2) }));
    },
    ne = () => {
      const r = c,
        f = se(),
        g = parseFloat(o.silicon) || 0,
        x = parseFloat(o.magnesium) || 0,
        N = parseFloat(o.manganese) || 0,
        w = parseFloat(o.copper) || 0,
        A = k(),
        Z = f + g + x + N + w + A;
      if (Z <= 0) {
        p((C) => ({ ...C, aluminiumRecovery: "0.00" }));
        return;
      }
      const X = (r / Z) * 100;
      p((C) => ({ ...C, aluminiumRecovery: X.toFixed(2) }));
    },
    ce = () => {
      const r = parseFloat(o.slag) || 0,
        f = se(),
        g = parseFloat(o.silicon) || 0,
        x = parseFloat(o.magnesium) || 0,
        N = parseFloat(o.manganese) || 0,
        w = parseFloat(o.copper) || 0,
        A = k(),
        Z = f + g + x + N + w + A;
      if (Z <= 0) {
        p((C) => ({ ...C, slagRecovery: "0.00" }));
        return;
      }
      const X = (r / Z) * 100;
      p((C) => ({ ...C, slagRecovery: X.toFixed(2) }));
    },
    me = () => {
      const r = parseFloat(o.ironWaste) || 0,
        f = se(),
        g = parseFloat(o.silicon) || 0,
        x = parseFloat(o.magnesium) || 0,
        N = parseFloat(o.manganese) || 0,
        w = parseFloat(o.copper) || 0,
        A = k(),
        Z = f + g + x + N + w + A;
      if (Z <= 0) {
        p((C) => ({ ...C, ironRecovery: "0.00" }));
        return;
      }
      const X = (r / Z) * 100;
      p((C) => ({ ...C, ironRecovery: X.toFixed(2) }));
    },
    he = () => {
      U.success("✅ All calculations completed successfully!");
    },
    de = async () => {
      const r = {
        ...o,
        additionalMaterials: h,
        totalAlLogsWeight: c,
        batchInfo: T,
        id: `full127_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        type: "full-entry-127",
      };
      (L(r), b(!0));
    },
    ye = async () => {
      try {
        const r = await window.electronAPI.saveRecord(j, "full-entry-127");
        r.success
          ? (U.success(`✅ Entry saved successfully!
Record ID: ${r.recordId}
Category: ${r.category}`),
            await J())
          : U.error("❌ Failed to save entry: " + r.error);
      } catch (r) {
        (U.error("❌ Error saving entry"),
          console.error("Error saving entry:", r));
      } finally {
        (b(!1), L(null));
      }
    },
    oe = () => {
      (b(!1), L(null), U.info("💾 Save cancelled by user"));
    },
    J = async () => {
      (p({
        batchNumber: "",
        fuelOil: "",
        aluminiumScrap: "",
        silicon: "",
        magnesium: "",
        manganese: "",
        copper: "",
        logLengthFeet: "",
        logLengthInches: "",
        numberOfLogs: "",
        totalLogWeight: "",
        slag: "",
        ironWaste: "",
        weightLoss: "",
        weightLossRecovery: "",
        aluminiumRecovery: "",
        slagRecovery: "",
        ironRecovery: "",
        fuelConsumption: "",
      }),
        d(0),
        u([]),
        await F(),
        U.info("🔄 Form cleared successfully!"));
    },
    H = () =>
      l.jsxs("div", {
        className: "batch-info",
        children: [
          l.jsx("div", {
            className: "section-title",
            children: "Batch Information",
          }),
          l.jsxs("div", {
            className: "batch-grid",
            children: [
              l.jsxs("div", {
                className: "batch-item",
                children: [
                  l.jsx("span", {
                    className: "batch-label",
                    children: "Batch Number:",
                  }),
                  l.jsx("input", {
                    type: "text",
                    className: "form-input",
                    placeholder: "Auto-generated",
                    value: o.batchNumber,
                    disabled: !0,
                  }),
                ],
              }),
              l.jsx("br", {}),
              l.jsxs("div", {
                className: "batch-item",
                children: [
                  l.jsx("span", {
                    className: "batch-label",
                    children: "Diameter:",
                  }),
                  l.jsxs("span", {
                    className: "batch-value",
                    children: [T.diameter, " mm"],
                  }),
                ],
              }),
              l.jsxs("div", {
                className: "batch-item",
                children: [
                  l.jsx("span", {
                    className: "batch-label",
                    children: "Per Feet Weight:",
                  }),
                  l.jsxs("span", {
                    className: "batch-value",
                    children: [T.perFeetWeight, " kg"],
                  }),
                ],
              }),
              l.jsxs("div", {
                className: "batch-item",
                children: [
                  l.jsx("span", {
                    className: "batch-label",
                    children: "Per Inch Weight:",
                  }),
                  l.jsxs("span", {
                    className: "batch-value",
                    children: [T.perInchWeight, " kg"],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    le = () =>
      l.jsxs("div", {
        className: "form-section",
        children: [
          l.jsx("div", {
            className: "section-title",
            children: "Input Raw Materials",
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", { className: "form-label", children: "Fuel Oil" }),
              l.jsx("input", {
                type: "text",
                className: "form-input",
                placeholder: "Enter fuel oil consumption",
                value: o.fuelOil,
                onChange: (r) => z("fuelOil", r.target.value),
              }),
              l.jsx("div", { className: "form-unit", children: 'inch(")' }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", {
                className: "form-label",
                children: "Aluminium Scrap",
              }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                placeholder: "Enter weight",
                value: o.aluminiumScrap,
                onChange: (r) => z("aluminiumScrap", r.target.value),
              }),
              l.jsx("div", { className: "form-unit", children: "Kg" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", { className: "form-label", children: "Silicon" }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                placeholder: "Enter silicon weight in kg",
                value: o.silicon,
                onChange: (r) => z("silicon", r.target.value),
              }),
              l.jsx("div", { className: "form-unit", children: "Kg" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", { className: "form-label", children: "Magnesium" }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                placeholder: "Enter magnesium weight in kg",
                value: o.magnesium,
                onChange: (r) => z("magnesium", r.target.value),
              }),
              l.jsx("div", { className: "form-unit", children: "Kg" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", { className: "form-label", children: "Manganese" }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                placeholder: "Enter manganese weight in kg",
                value: o.manganese,
                onChange: (r) => z("manganese", r.target.value),
              }),
              l.jsx("div", { className: "form-unit", children: "Kg" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", { className: "form-label", children: "Copper" }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                placeholder: "Enter copper weight in kg",
                value: o.copper,
                onChange: (r) => z("copper", r.target.value),
              }),
              l.jsx("div", { className: "form-unit", children: "Kg" }),
            ],
          }),
          h.map((r) =>
            l.jsxs(
              "div",
              {
                className: "form-grid",
                children: [
                  l.jsx("div", {
                    className: "form-label",
                    children: l.jsx("input", {
                      type: "text",
                      className: "form-input material-name",
                      placeholder: "Enter material name",
                      value: r.name,
                      onChange: (f) => M(r.id, "name", f.target.value),
                    }),
                  }),
                  l.jsx("input", {
                    type: "number",
                    className: "form-input",
                    placeholder: "Enter weight in kg",
                    value: r.weight,
                    onChange: (f) => M(r.id, "weight", f.target.value),
                  }),
                  l.jsx("div", {
                    className: "form-unit",
                    children: l.jsx("button", {
                      className: "btn btn-secondary remove-btn",
                      onClick: () => G(r.id),
                      style: { padding: "4px 8px", fontSize: "0.8rem" },
                      children: "✕",
                    }),
                  }),
                ],
              },
              r.id,
            ),
          ),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", { className: "form-label" }),
              l.jsx("button", {
                className: "btn btn-primary",
                onClick: D,
                style: { width: "100%", marginTop: "10px" },
                children: "+ Add Material",
              }),
              l.jsx("div", { className: "form-unit" }),
            ],
          }),
        ],
      }),
    ie = () =>
      l.jsxs("div", {
        className: "form-section",
        children: [
          l.jsx("div", {
            className: "section-title",
            children: "Output Materials",
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", {
                className: "form-label",
                children: "Aluminium Log Length (Feet)",
              }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                placeholder: "Enter length in feet",
                value: o.logLengthFeet,
                onChange: (r) => z("logLengthFeet", r.target.value),
              }),
              l.jsx("div", { className: "form-unit", children: "feet" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", {
                className: "form-label",
                children: "Aluminium Log Length (Inches)",
              }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                placeholder: "Enter length in inches",
                value: o.logLengthInches,
                onChange: (r) => z("logLengthInches", r.target.value),
              }),
              l.jsx("div", { className: "form-unit", children: "inch" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", {
                className: "form-label",
                children: "Number of Logs",
              }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                placeholder: "Enter number of logs",
                value: o.numberOfLogs,
                onChange: (r) => z("numberOfLogs", r.target.value),
              }),
              l.jsx("div", { className: "form-unit", children: "pieces" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", {
                className: "form-label",
                children: "Total Aluminium Log Weight",
              }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                disabled: !0,
                value: c.toFixed(2),
              }),
              l.jsx("div", { className: "form-unit", children: "Kg" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", { className: "form-label", children: "Slag" }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                placeholder: "Enter slag weight in kg",
                value: o.slag,
                onChange: (r) => z("slag", r.target.value),
              }),
              l.jsx("div", { className: "form-unit", children: "Kg" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", { className: "form-label", children: "Iron Waste" }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                placeholder: "Enter iron waste weight in kg",
                value: o.ironWaste,
                onChange: (r) => z("ironWaste", r.target.value),
              }),
              l.jsx("div", { className: "form-unit", children: "Kg" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", {
                className: "form-label",
                children: "Weight Loss",
              }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                disabled: !0,
                value: o.weightLoss,
              }),
              l.jsx("div", { className: "form-unit", children: "Kg" }),
            ],
          }),
        ],
      }),
    R = () =>
      l.jsxs("div", {
        className: "form-section",
        children: [
          l.jsx("div", {
            className: "section-title",
            children: "Recovery Data (%)",
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", {
                className: "form-label",
                children: "Aluminium Recovery",
              }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                disabled: !0,
                value: o.aluminiumRecovery,
              }),
              l.jsx("div", { className: "form-unit", children: "%" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", {
                className: "form-label",
                children: "Slag Recovery",
              }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                disabled: !0,
                value: o.slagRecovery,
              }),
              l.jsx("div", { className: "form-unit", children: "%" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", {
                className: "form-label",
                children: "Iron Recovery",
              }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                disabled: !0,
                value: o.ironRecovery,
              }),
              l.jsx("div", { className: "form-unit", children: "%" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", {
                className: "form-label",
                children: "Weight Loss recovery",
              }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                disabled: !0,
                value: o.weightLossRecovery,
              }),
              l.jsx("div", { className: "form-unit", children: "%" }),
            ],
          }),
          l.jsxs("div", {
            className: "form-grid",
            children: [
              l.jsx("div", {
                className: "form-label",
                children: "Fuel Consumption per Ton",
              }),
              l.jsx("input", {
                type: "number",
                className: "form-input",
                disabled: !0,
                value: o.fuelConsumption,
              }),
              l.jsx("div", { className: "form-unit", children: "Kg" }),
            ],
          }),
        ],
      });
  return l.jsxs("div", {
    className: "main-container",
    children: [
      l.jsx(rt, { currentPage: "Full Entry - Ø127" }),
      l.jsxs("div", {
        className: "content",
        children: [
          H(),
          le(),
          ie(),
          R(),
          l.jsxs("div", {
            className: "note-box",
            children: [
              l.jsx("strong", { children: "Note:" }),
              " Gray fields are calculated automatically based on formulas. Orange fields are for manual input.",
            ],
          }),
          l.jsxs("div", {
            className: "form-actions",
            children: [
              l.jsx("button", {
                className: "btn btn-primary",
                onClick: he,
                children: "Calculate",
              }),
              l.jsx("button", {
                className: "btn btn-success",
                onClick: de,
                children: "Save Entry",
              }),
              l.jsx("button", {
                className: "btn btn-secondary",
                onClick: J,
                children: "Clear Form",
              }),
            ],
          }),
        ],
      }),
      y && j && l.jsx(wy, { recordData: j, onConfirm: ye, onCancel: oe }),
      l.jsx(Xe, {
        position: "top-right",
        autoClose: 5e3,
        hideProgressBar: !1,
        newestOnTop: !1,
        closeOnClick: !0,
        rtl: !1,
        pauseOnFocusLoss: !0,
        draggable: !0,
        pauseOnHover: !0,
        theme: "light",
      }),
    ],
  });
}
function wy({ recordData: c, onConfirm: d, onCancel: h }) {
  const u =
    (parseFloat(c.aluminiumScrap) || 0) +
    (parseFloat(c.silicon) || 0) +
    (parseFloat(c.magnesium) || 0) +
    (parseFloat(c.manganese) || 0) +
    (parseFloat(c.copper) || 0) +
    (c.additionalMaterials?.reduce(
      (y, b) => y + (parseFloat(b.weight) || 0),
      0,
    ) || 0);
  return l.jsx("div", {
    className: "modal-overlay",
    children: l.jsxs("div", {
      className: "modal verification-modal",
      children: [
        l.jsxs("div", {
          className: "modal-header",
          children: [
            l.jsx("h2", { children: "🔍 Verify Record Details" }),
            l.jsx("button", {
              onClick: h,
              className: "modal-close",
              children: "×",
            }),
          ],
        }),
        l.jsx("div", {
          className: "modal-body",
          children: l.jsxs("div", {
            className: "verification-content",
            children: [
              l.jsx("div", { className: "verification-icon", children: "📋" }),
              l.jsx("p", {
                className: "verification-title",
                children: "Please verify the following details before saving:",
              }),
              l.jsxs("div", {
                className: "verification-details",
                children: [
                  l.jsxs("div", {
                    className: "detail-row",
                    children: [
                      l.jsx("span", {
                        className: "detail-label",
                        children: "Batch Number:",
                      }),
                      l.jsx("span", {
                        className: "detail-value",
                        children: c.batchNumber,
                      }),
                    ],
                  }),
                  l.jsxs("div", {
                    className: "detail-row",
                    children: [
                      l.jsx("span", {
                        className: "detail-label",
                        children: "Fuel Oil:",
                      }),
                      l.jsx("span", {
                        className: "detail-value",
                        children: c.fuelOil || "Not entered",
                      }),
                    ],
                  }),
                  l.jsxs("div", {
                    className: "detail-row",
                    children: [
                      l.jsx("span", {
                        className: "detail-label",
                        children: "Total Log Weight:",
                      }),
                      l.jsxs("span", {
                        className: "detail-value",
                        children: [c.totalLogWeight || "0", " kg"],
                      }),
                    ],
                  }),
                  l.jsxs("div", {
                    className: "detail-row",
                    children: [
                      l.jsx("span", {
                        className: "detail-label",
                        children: "Aluminium Recovery:",
                      }),
                      l.jsxs("span", {
                        className: "detail-value",
                        children: [c.aluminiumRecovery || "0", "%"],
                      }),
                    ],
                  }),
                  l.jsxs("div", {
                    className: "detail-row",
                    children: [
                      l.jsx("span", {
                        className: "detail-label",
                        children: "Total Input Materials:",
                      }),
                      l.jsxs("span", {
                        className: "detail-value",
                        children: [u.toFixed(2), " kg"],
                      }),
                    ],
                  }),
                ],
              }),
              l.jsxs("div", {
                className: "verification-warning",
                children: [
                  l.jsx("div", { className: "warning-icon", children: "⚠️" }),
                  l.jsx("p", {
                    children:
                      "Please review all details carefully. This action cannot be undone.",
                  }),
                ],
              }),
            ],
          }),
        }),
        l.jsxs("div", {
          className: "modal-footer",
          children: [
            l.jsx("button", {
              onClick: h,
              className: "btn btn-secondary",
              children: "Cancel",
            }),
            l.jsx("button", {
              onClick: d,
              className: "btn btn-success",
              children: "✅ Confirm & Save",
            }),
          ],
        }),
      ],
    }),
  });
}
function Ty() {
  const c = nt(),
    [d, h] = S.useState({
      shift: "Day Shift",
      operatorName: "",
      captiveSerialNumber: "",
      multiLogEntries: [],
      pressOperations: [],
      backEndWork: { thickness: "1MM", factor: 0.027 },
    }),
    [u, y] = S.useState([]),
    [b, j] = S.useState({}),
    [L, o] = S.useState({});
  (S.useEffect(() => {
    (async () => {
      (await K(), F(), await T(), z());
    })();
  }, []),
    S.useEffect(() => {
      const r = (f) => {
        f.target.closest(".batch-dropdown-container") || o({});
      };
      return (
        document.addEventListener("mousedown", r),
        () => {
          document.removeEventListener("mousedown", r);
        }
      );
    }, []));
  const p = async (r) => {
      try {
        const f = await window.electronAPI.loadRecordsByCategory(
          "captive-production-750mt",
        );
        if (!f.success || !f.records) return 0;
        let g = 0;
        return (
          f.records.forEach((x) => {
            x.multiLogEntries &&
              x.multiLogEntries.forEach((N) => {
                N.batchNumber === r &&
                  (g += parseFloat(N.numberOfLogsUsed) || 0);
              });
          }),
          g
        );
      } catch {
        return 0;
      }
    },
    T = async () => {
      try {
        const r =
            await window.electronAPI.loadRecordsByCategory("quick-entry-114"),
          f = await window.electronAPI.loadRecordsByCategory("full-entry-114"),
          g = await window.electronAPI.loadRecordsByCategory("quick-entry-127"),
          x = await window.electronAPI.loadRecordsByCategory("full-entry-127");
        let N = [];
        (r.success && r.records && (N = [...N, ...r.records]),
          f.success && f.records && (N = [...N, ...f.records]),
          g.success && g.records && (N = [...N, ...g.records]),
          x.success && x.records && (N = [...N, ...x.records]));
        const A = (
          await Promise.all(
            N.map(async (Z) => {
              let X = "Unknown";
              Z.type === "quick-entry-114"
                ? (X = "Quick Ø114")
                : Z.type === "full-entry-114"
                  ? (X = "Full Ø114")
                  : Z.type === "quick-entry-127"
                    ? (X = "Quick Ø127")
                    : Z.type === "full-entry-127" && (X = "Full Ø127");
              const C = parseFloat(Z.numberOfLogs) || 0,
                ue = await p(Z.batchNumber),
                we = C - ue;
              return {
                value: Z.batchNumber,
                label: `${Z.batchNumber} (${X})`,
                type: Z.type,
                timestamp: Z.timestamp,
                totalLogs: C,
                usedLogs: ue,
                remainingLogs: we,
              };
            }),
          )
        )
          .filter((Z) => Z.remainingLogs > 0)
          .sort((Z, X) => new Date(X.timestamp) - new Date(Z.timestamp));
        y(A);
      } catch {}
    },
    K = async () => {
      const r = new Date(),
        f = r.getDate().toString().padStart(2, "0"),
        g = (r.getMonth() + 1).toString().padStart(2, "0"),
        x = r.getFullYear().toString().slice(-2);
      try {
        const N = await window.electronAPI.loadRecords();
        let w = 1;
        if (N.success) {
          const Z = N.records,
            X = `${f}/${g}/${x}`,
            C = Z.filter(
              (we) =>
                we.type === "captive-production-750mt" &&
                we.captiveSerialNumber &&
                we.captiveSerialNumber.includes(X),
            );
          let ue = 0;
          (C.forEach((we) => {
            const ot = we.captiveSerialNumber.match(
              /Ø114\/\d{2}\/\d{2}\/\d{2}\/(\d+)$/,
            );
            if (ot) {
              const ua = parseInt(ot[1]);
              ua > ue && (ue = ua);
            }
          }),
            (w = ue + 1));
        }
        const A = `Ø114/${f}/${g}/${x}/${w}`;
        h((Z) => ({ ...Z, captiveSerialNumber: A }));
      } catch {
        const w = r.getTime().toString().slice(-4),
          A = `Ø114/${f}/${g}/${x}/${w}`;
        h((Z) => ({ ...Z, captiveSerialNumber: A }));
      }
    },
    F = () => {
      const r = Array.from({ length: 8 }, (f, g) => ({
        id: g + 1,
        dieNo: "",
        timeIn: "",
        timeOut: "",
        timeTaken: "",
        inputBillet: {
          size: "",
          weightPerPiece: "",
          numberOfPieces: "",
          totalWeight: "",
        },
        outputQuality: {
          lengthPerPiece: "",
          weightPerPiece: "",
          numberOfPieces: "",
          totalWeight: "",
        },
        recovery: "",
      }));
      h((f) => ({ ...f, pressOperations: r }));
    },
    z = () => {
      const r = Array.from({ length: 6 }, (f, g) => ({
        id: g + 1,
        batchNumber: "Ø114/DD/MM/Sr",
        weightOfLog: "",
        numberOfLogsUsed: "",
        totalWeight: 0,
      }));
      h((f) => ({ ...f, multiLogEntries: r }));
    },
    k = () => {
      const f = {
        id: Math.max(...d.multiLogEntries.map((g) => g.id)) + 1,
        batchNumber: "Ø114/DD/MM/Sr",
        weightOfLog: "",
        numberOfLogsUsed: "",
        totalWeight: 0,
      };
      (h((g) => ({ ...g, multiLogEntries: [...g.multiLogEntries, f] })),
        U.success("New log entry added successfully!"));
    },
    D = (r) => {
      if (d.multiLogEntries.length <= 1) {
        U.warning("At least one log entry is required!");
        return;
      }
      (h((f) => ({
        ...f,
        multiLogEntries: f.multiLogEntries.filter((g, x) => x !== r),
      })),
        j((f) => {
          const g = { ...f };
          delete g[r];
          const x = {};
          return (
            Object.keys(g).forEach((N) => {
              const w = parseInt(N);
              w > r ? (x[w - 1] = g[N]) : w < r && (x[w] = g[N]);
            }),
            x
          );
        }),
        o((f) => {
          const g = { ...f };
          delete g[r];
          const x = {};
          return (
            Object.keys(g).forEach((N) => {
              const w = parseInt(N);
              w > r ? (x[w - 1] = g[N]) : w < r && (x[w] = g[N]);
            }),
            x
          );
        }),
        U.success("Log entry removed successfully!"));
    },
    G = () => {
      const r = {
        id: Date.now(),
        dieNo: "",
        timeIn: "",
        timeOut: "",
        timeTaken: "",
        inputBillet: {
          size: "",
          weightPerPiece: "",
          numberOfPieces: "",
          totalWeight: "",
        },
        outputQuality: {
          lengthPerPiece: "",
          weightPerPiece: "",
          numberOfPieces: "",
          totalWeight: "",
        },
        recovery: "",
      };
      (h((f) => ({ ...f, pressOperations: [...f.pressOperations, r] })),
        U.success("New press operation row added!"));
    },
    M = (r) => {
      if (d.pressOperations.length <= 1) {
        U.warning("At least one press operation is required!");
        return;
      }
      (h((f) => ({
        ...f,
        pressOperations: f.pressOperations.filter((g, x) => x !== r),
      })),
        U.success("Press operation row removed successfully!"));
    },
    $ = (r, f) => {
      if (!r || !f) return "";
      const [g, x] = r.split(":").map(Number),
        [N, w] = f.split(":").map(Number),
        A = g * 60 + x;
      let X = N * 60 + w - A;
      X < 0 && (X += 24 * 60);
      const C = Math.floor(X / 60),
        ue = X % 60;
      return `${C.toString().padStart(2, "0")}:${ue.toString().padStart(2, "0")}`;
    },
    _ = (r) => {
      const f = parseFloat(r) || 0;
      return parseFloat((f * 0.027).toFixed(3));
    },
    P = (r, f) => {
      const g = parseFloat(r) || 0,
        x = parseFloat(f) || 0;
      return g === 0 ? "" : parseFloat(((x / g) * 100).toFixed(2)).toFixed(2);
    },
    V = () => {
      const r = d.multiLogEntries.reduce(
        (f, g) => f + (parseFloat(g.totalWeight) || 0),
        0,
      );
      return parseFloat(r.toFixed(2)).toFixed(2);
    },
    se = () => {
      const r = d.pressOperations.reduce(
          (w, A) => w + (parseFloat(A.inputBillet.totalWeight) || 0),
          0,
        ),
        f = d.pressOperations.reduce(
          (w, A) => w + (parseFloat(A.inputBillet.numberOfPieces) || 0),
          0,
        ),
        g = d.pressOperations.reduce(
          (w, A) => w + (parseFloat(A.outputQuality.totalWeight) || 0),
          0,
        ),
        x = d.pressOperations
          .map((w) => parseFloat(w.recovery) || 0)
          .filter((w) => w > 0),
        N =
          x.length > 0
            ? (x.reduce((w, A) => w + A, 0) / x.length).toFixed(2)
            : "0.00";
      return {
        totalInputWeight: r.toFixed(2),
        totalInputPieces: f,
        totalOutputWeight: g.toFixed(2),
        overallRecovery: N,
      };
    },
    ae = (r, f) => {
      h((g) => ({ ...g, [r]: f }));
    },
    ne = (r, f, g) => {
      h((x) => {
        const N = [...x.multiLogEntries];
        N[r][f] = g;
        const w = u.find((X) => X.value === N[r].batchNumber);
        f === "numberOfLogsUsed" &&
          w &&
          (parseFloat(g) || 0) > w.remainingLogs &&
          (U.error(`Only ${w.remainingLogs} logs available`),
          (N[r].numberOfLogsUsed = w.remainingLogs));
        const A = parseFloat(N[r].weightOfLog) || 0,
          Z = parseFloat(N[r].numberOfLogsUsed) || 0;
        return (
          (N[r].totalWeight = parseFloat((A * Z).toFixed(2))),
          { ...x, multiLogEntries: N }
        );
      });
    },
    ce = (r, f) => {
      (j((g) => ({ ...g, [r]: f })), o((g) => ({ ...g, [r]: !0 })));
    },
    me = async (r, f) => {
      (j((g) => ({ ...g, [r]: f })),
        o((g) => ({ ...g, [r]: !1 })),
        ne(r, "batchNumber", f),
        await he(r, f));
    },
    he = async (r, f) => {
      try {
        const g =
            await window.electronAPI.loadRecordsByCategory("quick-entry-114"),
          x = await window.electronAPI.loadRecordsByCategory("full-entry-114"),
          N = await window.electronAPI.loadRecordsByCategory("quick-entry-127"),
          w = await window.electronAPI.loadRecordsByCategory("full-entry-127");
        let A = null;
        const Z = [
          { result: g, category: "quick-entry-114" },
          { result: x, category: "full-entry-114" },
          { result: N, category: "quick-entry-127" },
          { result: w, category: "full-entry-127" },
        ];
        for (const { result: X, category: C } of Z)
          if (
            X.success &&
            X.records &&
            ((A = X.records.find((ue) => ue.batchNumber === f)), A)
          )
            break;
        if (A) {
          let X = 0;
          if (A.totalLogWeight && A.numberOfLogs) {
            const C = parseFloat(A.totalLogWeight) || 0,
              ue = parseFloat(A.numberOfLogs) || 0;
            ue > 0 && (X = C / ue);
          } else if (A.logLengthFeet && A.logLengthInches) {
            const C = parseFloat(A.logLengthFeet) || 0,
              ue = parseFloat(A.logLengthInches) || 0;
            X = C * 8.4 + ue * 0.7;
          } else if (A.logLengthFeet && A.logLengthInches && A.numberOfLogs) {
            const C = parseFloat(A.logLengthFeet) || 0,
              ue = parseFloat(A.logLengthInches) || 0,
              we = parseFloat(A.numberOfLogs) || 0;
            X = (C * 8.4 + ue * 0.7) * we;
          }
          if (X > 0) {
            const C = parseFloat(X.toFixed(2));
            (ne(r, "weightOfLog", C),
              U.success(`Log weight auto-filled: ${C.toFixed(2)} kg`));
          } else U.warning("Log weight not found for this batch number");
        } else U.warning("Batch number not found in records");
      } catch {
        U.error("Error fetching log weight for batch number");
      }
    },
    de = (r) => {
      const f = b[r] || "";
      return u.filter(
        (g) =>
          g.value.toLowerCase().includes(f.toLowerCase()) ||
          g.label.toLowerCase().includes(f.toLowerCase()),
      );
    },
    ye = (r, f, g, x = null) => {
      h((N) => {
        const w = [...N.pressOperations];
        if (x) {
          if (((w[r][f][x] = g), f === "inputBillet")) {
            if (x === "size") {
              const X = parseFloat(g) || 0;
              w[r].inputBillet.weightPerPiece = _(X);
            }
            if (x === "weightPerPiece" || x === "numberOfPieces") {
              const X = parseFloat(w[r].inputBillet.weightPerPiece) || 0,
                C = parseFloat(w[r].inputBillet.numberOfPieces) || 0;
              w[r].inputBillet.totalWeight = parseFloat((X * C).toFixed(2));
            }
          }
          if (
            f === "outputQuality" &&
            (x === "weightPerPiece" || x === "numberOfPieces")
          ) {
            const X = parseFloat(w[r].outputQuality.weightPerPiece) || 0,
              C = parseFloat(w[r].outputQuality.numberOfPieces) || 0;
            w[r].outputQuality.totalWeight = parseFloat((X * C).toFixed(2));
          }
          const A = parseFloat(w[r].inputBillet.totalWeight) || 0,
            Z = parseFloat(w[r].outputQuality.totalWeight) || 0;
          w[r].recovery = P(A, Z);
        } else
          f === "timeIn" || f === "timeOut"
            ? ((w[r][f] = g),
              w[r].timeIn &&
                w[r].timeOut &&
                (w[r].timeTaken = $(w[r].timeIn, w[r].timeOut)))
            : (w[r][f] = g);
        return { ...N, pressOperations: w };
      });
    },
    oe = async () => {
      try {
        if (!d.shift || !d.operatorName || !d.captiveSerialNumber) {
          U.error(
            "Please fill in all required fields (Shift, Operator Name, Captive Serial Number)",
          );
          return;
        }
        if (d.operatorName.trim().length < 2) {
          U.error("Operator name must be at least 2 characters long");
          return;
        }
        const r = se(),
          f = {
            ...d,
            totals: r,
            timestamp: new Date().toISOString(),
            type: "captive-production-750mt",
            id: `captive_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            category: "captive-production-750mt",
          },
          g = await window.electronAPI.saveRecord(
            f,
            "captive-production-750mt",
          );
        g.success
          ? (U.success("Captive Production record saved successfully!"),
            await K(),
            F(),
            z(),
            j({}),
            o({}),
            h((x) => ({
              ...x,
              operatorName: "",
              backEndWork: { thickness: "1MM", factor: 0.027 },
            })))
          : U.error(g.error || "Failed to save record");
      } catch {
        U.error("Failed to save record");
      }
    },
    J = async () => {
      (await K(),
        F(),
        z(),
        j({}),
        o({}),
        h((r) => ({
          ...r,
          operatorName: "",
          backEndWork: { thickness: "1MM", factor: 0.027 },
        })),
        U.info("Form cleared successfully"));
    },
    H = () =>
      l.jsx("div", {
        className: "form-section",
        children: l.jsxs("div", {
          className: "general-info-table",
          children: [
            l.jsxs("div", {
              className: "table-header",
              children: [
                l.jsx("div", { className: "header-cell", children: "Shift" }),
                l.jsx("div", {
                  className: "header-cell",
                  children: "Operator Name",
                }),
                l.jsx("div", {
                  className: "header-cell",
                  children: "Captive Serial Number",
                }),
              ],
            }),
            l.jsxs("div", {
              className: "table-row",
              children: [
                l.jsx("div", {
                  className: "table-cell",
                  children: l.jsxs("select", {
                    className: "form-input orange-input",
                    value: d.shift,
                    onChange: (r) => ae("shift", r.target.value),
                    children: [
                      l.jsx("option", {
                        value: "Day Shift",
                        children: "Day Shift",
                      }),
                      l.jsx("option", {
                        value: "Night Shift",
                        children: "Night Shift",
                      }),
                    ],
                  }),
                }),
                l.jsx("div", {
                  className: "table-cell",
                  children: l.jsx("input", {
                    type: "text",
                    className: "form-input orange-input",
                    value: d.operatorName,
                    onChange: (r) => ae("operatorName", r.target.value),
                    placeholder: "Enter operator name *",
                    required: !0,
                    title: "Operator name is required",
                  }),
                }),
                l.jsx("div", {
                  className: "table-cell",
                  children: l.jsx("input", {
                    type: "text",
                    className: "form-input",
                    disabled: !0,
                    value: d.captiveSerialNumber,
                  }),
                }),
              ],
            }),
          ],
        }),
      }),
    le = () => {
      const r = V();
      return l.jsxs("div", {
        className: "form-section",
        children: [
          l.jsx("div", {
            className: "section-header",
            children: l.jsx("h2", { children: "Multi Log Heater Input" }),
          }),
          l.jsxs("div", {
            className: "multi-log-table",
            children: [
              l.jsxs("div", {
                className: "table-header",
                children: [
                  l.jsx("div", {
                    className: "header-cell",
                    children: "Batch Number",
                  }),
                  l.jsx("div", {
                    className: "header-cell",
                    children: "Weight of Log",
                  }),
                  l.jsx("div", {
                    className: "header-cell",
                    children: "No of Logs Used",
                  }),
                  l.jsx("div", {
                    className: "header-cell",
                    children: "Total Weight of Logs Used",
                  }),
                  l.jsx("div", {
                    className: "header-cell",
                    children: "Actions",
                  }),
                ],
              }),
              d.multiLogEntries.map((f, g) =>
                l.jsxs(
                  "div",
                  {
                    className: "table-row",
                    children: [
                      l.jsx("div", {
                        className: "table-cell",
                        children: l.jsxs("div", {
                          className: "batch-dropdown-container",
                          children: [
                            l.jsx("input", {
                              type: "text",
                              className:
                                "form-input orange-input batch-search-input",
                              value: b[g] || f.batchNumber,
                              onChange: (x) => ce(g, x.target.value),
                              onFocus: () => o((x) => ({ ...x, [g]: !0 })),
                              placeholder: "Search or select batch number",
                            }),
                            L[g] &&
                              l.jsx("div", {
                                className: "batch-dropdown",
                                children:
                                  de(g).length > 0
                                    ? de(g)
                                        .slice(0, 8)
                                        .map((x, N) =>
                                          l.jsxs(
                                            "div",
                                            {
                                              className: "batch-option",
                                              onClick: () => me(g, x.value),
                                              children: [
                                                l.jsxs("div", {
                                                  className: "batch-number",
                                                  children: [
                                                    x.value,
                                                    " (Remaining: ",
                                                    x.remainingLogs,
                                                    ")",
                                                  ],
                                                }),
                                                l.jsx("div", {
                                                  className: "batch-type",
                                                  children:
                                                    x.type === "quick-entry-114"
                                                      ? "Quick Entry"
                                                      : "Full Entry",
                                                }),
                                              ],
                                            },
                                            N,
                                          ),
                                        )
                                    : l.jsx("div", {
                                        className: "batch-option no-results",
                                        children:
                                          u.length === 0
                                            ? "Loading batch numbers..."
                                            : "No batch numbers found",
                                      }),
                              }),
                          ],
                        }),
                      }),
                      l.jsx("div", {
                        className: "table-cell",
                        children: l.jsx("input", {
                          type: "number",
                          className: "form-input orange-input",
                          value: f.weightOfLog,
                          onChange: (x) => ne(g, "weightOfLog", x.target.value),
                          placeholder: "Enter weight",
                        }),
                      }),
                      l.jsx("div", {
                        className: "table-cell",
                        children: l.jsx("input", {
                          type: "number",
                          className: "form-input orange-input",
                          value: f.numberOfLogsUsed,
                          onChange: (x) =>
                            ne(g, "numberOfLogsUsed", x.target.value),
                          placeholder: "Enter number",
                        }),
                      }),
                      l.jsx("div", {
                        className: "table-cell",
                        children: l.jsx("input", {
                          type: "number",
                          className: "form-input",
                          disabled: !0,
                          value: parseFloat(f.totalWeight || 0).toFixed(2),
                        }),
                      }),
                      l.jsx("div", {
                        className: "table-cell",
                        children: l.jsx("button", {
                          className: "btn btn-danger btn-sm remove-btn",
                          onClick: () => D(g),
                          title: "Remove this row",
                          disabled: d.multiLogEntries.length <= 1,
                          children: "×",
                        }),
                      }),
                    ],
                  },
                  f.id,
                ),
              ),
              l.jsxs("div", {
                className: "table-total-row",
                children: [
                  l.jsx("div", { className: "total-cell" }),
                  l.jsx("div", { className: "total-cell", children: "TOTAL" }),
                  l.jsx("div", { className: "total-cell" }),
                  l.jsx("div", { className: "total-cell", children: r }),
                  l.jsx("div", {
                    className: "total-cell",
                    children: l.jsx("button", {
                      className: "btn btn-success btn-sm add-btn",
                      onClick: k,
                      title: "Add new log entry",
                      children: "+",
                    }),
                  }),
                ],
              }),
            ],
          }),
        ],
      });
    },
    ie = () => {
      const r = se();
      return l.jsxs("div", {
        className: "form-section",
        children: [
          l.jsx("div", {
            className: "section-header",
            children: l.jsx("h2", { children: "Press Input" }),
          }),
          l.jsxs("div", {
            className: "press-operations-table",
            children: [
              l.jsxs("div", {
                className: "excel-header",
                children: [
                  l.jsxs("div", {
                    className: "excel-header-row",
                    children: [
                      l.jsx("div", {
                        className: "excel-header-cell excel-span-1 input-group",
                        children: "DIE No/Name",
                      }),
                      l.jsx("div", {
                        className: "excel-header-cell excel-span-3 time-group",
                        children: "TIME",
                      }),
                      l.jsx("div", {
                        className:
                          "excel-header-cell excel-span-4 input-billet-group",
                        children: "INPUT BILLET (Raw Material)",
                      }),
                      l.jsx("div", {
                        className:
                          "excel-header-cell excel-span-4 output-group",
                        children: "OUTPUT QUALITY (Final Product)",
                      }),
                      l.jsx("div", {
                        className:
                          "excel-header-cell excel-span-1 recovery-group",
                        children: "RECOVERY",
                      }),
                      l.jsx("div", {
                        className: "excel-header-cell excel-span-1 input-group",
                        children: "ACTION",
                      }),
                    ],
                  }),
                  l.jsxs("div", {
                    className: "excel-header-row",
                    children: [
                      l.jsx("div", { className: "excel-header-cell" }),
                      l.jsx("div", {
                        className: "excel-header-cell time-sub",
                        children: "IN (Start)",
                      }),
                      l.jsx("div", {
                        className: "excel-header-cell time-sub",
                        children: "OUT (End)",
                      }),
                      l.jsx("div", {
                        className: "excel-header-cell time-sub",
                        children: "Time Taken",
                      }),
                      l.jsx("div", {
                        className: "excel-header-cell input-sub",
                        children: "SIZE (mm)",
                      }),
                      l.jsx("div", {
                        className: "excel-header-cell input-sub",
                        children: "WT/PCS",
                      }),
                      l.jsx("div", {
                        className: "excel-header-cell input-sub",
                        children: "NO OF PCS",
                      }),
                      l.jsx("div", {
                        className: "excel-header-cell input-sub",
                        children: "TOTAL WT",
                      }),
                      l.jsx("div", {
                        className: "excel-header-cell output-sub",
                        children: "LENGTH/PCS",
                      }),
                      l.jsx("div", {
                        className: "excel-header-cell output-sub",
                        children: "WT/PCS",
                      }),
                      l.jsx("div", {
                        className: "excel-header-cell output-sub",
                        children: "NO OF PCS",
                      }),
                      l.jsx("div", {
                        className: "excel-header-cell output-sub",
                        children: "TOTAL WT",
                      }),
                      l.jsx("div", {
                        className: "excel-header-cell recovery-sub",
                        children: "%",
                      }),
                      l.jsx("div", { className: "excel-header-cell" }),
                    ],
                  }),
                  l.jsxs("div", {
                    className: "excel-header-row",
                    children: [
                      l.jsx("div", { className: "excel-header-cell" }),
                      l.jsx("div", {
                        className: "excel-header-cell",
                        children: "HR:MM",
                      }),
                      l.jsx("div", {
                        className: "excel-header-cell",
                        children: "HR:MM",
                      }),
                      l.jsx("div", {
                        className: "excel-header-cell",
                        children: "HR:MM",
                      }),
                      l.jsx("div", { className: "excel-header-cell" }),
                      l.jsx("div", {
                        className: "excel-header-cell",
                        children: "Kg",
                      }),
                      l.jsx("div", {
                        className: "excel-header-cell",
                        children: "Pieces",
                      }),
                      l.jsx("div", {
                        className: "excel-header-cell",
                        children: "Kg",
                      }),
                      l.jsx("div", {
                        className: "excel-header-cell",
                        children: "FEET/INCH/MM",
                      }),
                      l.jsx("div", {
                        className: "excel-header-cell",
                        children: "Kg",
                      }),
                      l.jsx("div", {
                        className: "excel-header-cell",
                        children: "Pieces",
                      }),
                      l.jsx("div", {
                        className: "excel-header-cell",
                        children: "Kg",
                      }),
                      l.jsx("div", {
                        className: "excel-header-cell",
                        children: "%",
                      }),
                      l.jsx("div", { className: "excel-header-cell" }),
                    ],
                  }),
                ],
              }),
              d.pressOperations.map((f, g) =>
                l.jsxs(
                  "div",
                  {
                    className: "table-row",
                    children: [
                      l.jsx("div", {
                        className: "table-cell",
                        children: l.jsx("input", {
                          type: "text",
                          className: "form-input orange-input",
                          value: f.dieNo,
                          onChange: (x) => ye(g, "dieNo", x.target.value),
                          placeholder: "Die No/Name",
                        }),
                      }),
                      l.jsx("div", {
                        className: "table-cell",
                        children: l.jsx("input", {
                          type: "time",
                          className: "form-input orange-input",
                          value: f.timeIn,
                          onChange: (x) => ye(g, "timeIn", x.target.value),
                        }),
                      }),
                      l.jsx("div", {
                        className: "table-cell",
                        children: l.jsx("input", {
                          type: "time",
                          className: "form-input orange-input",
                          value: f.timeOut,
                          onChange: (x) => ye(g, "timeOut", x.target.value),
                        }),
                      }),
                      l.jsx("div", {
                        className: "table-cell",
                        children: l.jsx("input", {
                          type: "text",
                          className: "form-input",
                          disabled: !0,
                          value: f.timeTaken,
                        }),
                      }),
                      l.jsx("div", {
                        className: "table-cell",
                        children: l.jsx("input", {
                          type: "number",
                          className: "form-input orange-input",
                          value: f.inputBillet.size,
                          onChange: (x) =>
                            ye(g, "inputBillet", x.target.value, "size"),
                          placeholder: "Size (mm)",
                          title:
                            "Enter size in mm - weight will auto-calculate",
                        }),
                      }),
                      l.jsx("div", {
                        className: "table-cell",
                        children: l.jsx("input", {
                          type: "number",
                          disabled: !0,
                          className: "form-input",
                          value: f.inputBillet.weightPerPiece,
                          onChange: (x) =>
                            ye(
                              g,
                              "inputBillet",
                              x.target.value,
                              "weightPerPiece",
                            ),
                          placeholder: "Weight/Piece (Kg)",
                          title: "Auto-calculated from Size × 0.027",
                        }),
                      }),
                      l.jsx("div", {
                        className: "table-cell",
                        children: l.jsx("input", {
                          type: "number",
                          className: "form-input orange-input",
                          value: f.inputBillet.numberOfPieces,
                          onChange: (x) =>
                            ye(
                              g,
                              "inputBillet",
                              x.target.value,
                              "numberOfPieces",
                            ),
                          placeholder: "No of Pcs",
                        }),
                      }),
                      l.jsx("div", {
                        className: "table-cell",
                        children: l.jsx("input", {
                          type: "number",
                          className: "form-input",
                          disabled: !0,
                          value: parseFloat(
                            f.inputBillet.totalWeight || 0,
                          ).toFixed(2),
                        }),
                      }),
                      l.jsx("div", {
                        className: "table-cell",
                        children: l.jsx("input", {
                          type: "number",
                          className: "form-input orange-input",
                          value: f.outputQuality.lengthPerPiece,
                          onChange: (x) =>
                            ye(
                              g,
                              "outputQuality",
                              x.target.value,
                              "lengthPerPiece",
                            ),
                          placeholder: "Length/Piece",
                        }),
                      }),
                      l.jsx("div", {
                        className: "table-cell",
                        children: l.jsx("input", {
                          type: "number",
                          className: "form-input orange-input",
                          value: f.outputQuality.weightPerPiece,
                          onChange: (x) =>
                            ye(
                              g,
                              "outputQuality",
                              x.target.value,
                              "weightPerPiece",
                            ),
                          placeholder: "Weight/Piece",
                        }),
                      }),
                      l.jsx("div", {
                        className: "table-cell",
                        children: l.jsx("input", {
                          type: "number",
                          className: "form-input orange-input",
                          value: f.outputQuality.numberOfPieces,
                          onChange: (x) =>
                            ye(
                              g,
                              "outputQuality",
                              x.target.value,
                              "numberOfPieces",
                            ),
                          placeholder: "No of Pcs",
                        }),
                      }),
                      l.jsx("div", {
                        className: "table-cell",
                        children: l.jsx("input", {
                          type: "number",
                          className: "form-input",
                          disabled: !0,
                          value: parseFloat(
                            f.outputQuality.totalWeight || 0,
                          ).toFixed(2),
                        }),
                      }),
                      l.jsx("div", {
                        className: "table-cell",
                        children: l.jsx("input", {
                          type: "number",
                          className: "form-input",
                          disabled: !0,
                          value: f.recovery,
                        }),
                      }),
                      l.jsx("div", {
                        className: "table-cell",
                        children: l.jsx("button", {
                          className: "btn btn-danger btn-sm remove-btn",
                          onClick: () => M(g),
                          disabled: d.pressOperations.length <= 1,
                          title: "Remove this press operation row",
                          children: "×",
                        }),
                      }),
                    ],
                  },
                  f.id,
                ),
              ),
              l.jsxs("div", {
                className: "table-total-row",
                children: [
                  l.jsx("div", { className: "total-cell", children: "TOTAL" }),
                  l.jsx("div", { className: "total-cell" }),
                  l.jsx("div", { className: "total-cell" }),
                  l.jsx("div", { className: "total-cell" }),
                  l.jsx("div", { className: "total-cell" }),
                  l.jsx("div", { className: "total-cell" }),
                  l.jsx("div", {
                    className: "total-cell",
                    children: r.totalInputPieces,
                  }),
                  l.jsxs("div", {
                    className: "total-cell",
                    children: [r.totalInputWeight, "Kg"],
                  }),
                  l.jsx("div", { className: "total-cell", children: "Total" }),
                  l.jsx("div", { className: "total-cell" }),
                  l.jsx("div", { className: "total-cell" }),
                  l.jsxs("div", {
                    className: "total-cell",
                    children: [r.totalOutputWeight, "Kg"],
                  }),
                  l.jsxs("div", {
                    className: "total-cell",
                    children: [r.overallRecovery, "%"],
                  }),
                  l.jsx("div", { className: "total-cell" }),
                ],
              }),
              l.jsx("div", {
                className: "table-add-row",
                children: l.jsx("div", {
                  className: "add-row-cell",
                  children: l.jsx("button", {
                    className: "press-add-btn",
                    onClick: G,
                    title: "Add new press operation row",
                    children: "+ Add Row",
                  }),
                }),
              }),
            ],
          }),
          l.jsx("div", {
            className: "press-summary-grid",
            children: l.jsxs("div", {
              className: "summary-item",
              children: [
                l.jsx("div", {
                  className: "summary-label",
                  children: "Total Weight of log used",
                }),
                l.jsxs("div", {
                  className: "summary-value",
                  children: [r.totalInputWeight, " Kgs"],
                }),
              ],
            }),
          }),
        ],
      });
    },
    R = () =>
      l.jsxs("div", {
        className: "backend-work-display",
        children: [
          l.jsx("div", {
            className: "backend-header",
            children: l.jsx("h3", {
              children: "BACK END WORK (JUST FOR CALCULATION)",
            }),
          }),
          l.jsxs("div", {
            className: "backend-info",
            children: [
              l.jsxs("div", {
                className: "backend-item",
                children: [
                  l.jsx("span", {
                    className: "backend-label",
                    children: "Thickness:",
                  }),
                  l.jsx("span", {
                    className: "backend-value",
                    children: "1MM",
                  }),
                ],
              }),
              l.jsxs("div", {
                className: "backend-item",
                children: [
                  l.jsx("span", {
                    className: "backend-label",
                    children: "Factor:",
                  }),
                  l.jsx("span", {
                    className: "backend-value",
                    children: "0.027",
                  }),
                ],
              }),
            ],
          }),
          l.jsxs("div", {
            className: "backend-note",
            children: [
              l.jsx("strong", { children: "Note:" }),
              " Orange fields are for manual input. Gray fields are calculated automatically.",
            ],
          }),
        ],
      });
  return l.jsxs("div", {
    className: "main-container",
    children: [
      l.jsx(rt, { currentPage: "Captive Production 750MT" }),
      l.jsxs("div", {
        className: "content",
        children: [
          R(),
          H(),
          le(),
          ie(),
          l.jsxs("div", {
            className: "form-actions",
            children: [
              l.jsx("button", {
                className: "btn btn-primary",
                onClick: oe,
                children: "Save Entry",
              }),
              l.jsx("button", {
                className: "btn btn-secondary",
                onClick: J,
                children: "Clear Form",
              }),
              l.jsx("button", {
                className: "btn btn-info",
                onClick: () => c("/records?filter=captive-production-750mt"),
                children: "View Saved Records",
              }),
              l.jsx("button", {
                className: "btn btn-warning",
                onClick: () => c("/"),
                children: "Home",
              }),
            ],
          }),
        ],
      }),
      l.jsx(Xe, {
        position: "top-right",
        autoClose: 5e3,
        hideProgressBar: !1,
        newestOnTop: !1,
        closeOnClick: !0,
        rtl: !1,
        pauseOnFocusLoss: !0,
        draggable: !0,
        pauseOnHover: !0,
        theme: "light",
      }),
    ],
  });
}
function Ry() {
  const c = nt(),
    [d, h] = S.useState({
      shift: "Day Shift",
      operatorName: "",
      captiveSerialNumber: "",
      multiLogEntries: [],
      pressOperations: [],
      backEndWork: { thickness: "1MM", factor: 0.034 },
    }),
    [u, y] = S.useState([]),
    [b, j] = S.useState({}),
    [L, o] = S.useState({});
  (S.useEffect(() => {
    (async () => {
      (await T(), K(), await p(), F());
    })();
  }, []),
    S.useEffect(() => {
      const R = (r) => {
        r.target.closest(".batch-dropdown-container") || o({});
      };
      return (
        document.addEventListener("mousedown", R),
        () => {
          document.removeEventListener("mousedown", R);
        }
      );
    }, []));
  const p = async () => {
      try {
        const R =
            await window.electronAPI.loadRecordsByCategory("quick-entry-114"),
          r = await window.electronAPI.loadRecordsByCategory("full-entry-114"),
          f = await window.electronAPI.loadRecordsByCategory("quick-entry-127"),
          g = await window.electronAPI.loadRecordsByCategory("full-entry-127");
        let x = [];
        (R.success && R.records && (x = [...x, ...R.records]),
          r.success && r.records && (x = [...x, ...r.records]),
          f.success && f.records && (x = [...x, ...f.records]),
          g.success && g.records && (x = [...x, ...g.records]));
        const N = x.map((w) => {
          let A = "Unknown";
          return (
            w.type === "quick-entry-114"
              ? (A = "Quick Ø114")
              : w.type === "full-entry-114"
                ? (A = "Full Ø114")
                : w.type === "quick-entry-127"
                  ? (A = "Quick Ø127")
                  : w.type === "full-entry-127" && (A = "Full Ø127"),
            {
              value: w.batchNumber,
              label: `${w.batchNumber} (${A})`,
              type: w.type,
              timestamp: w.timestamp,
            }
          );
        });
        (N.sort((w, A) => new Date(A.timestamp) - new Date(w.timestamp)), y(N));
      } catch {}
    },
    T = async () => {
      const R = new Date(),
        r = R.getDate().toString().padStart(2, "0"),
        f = (R.getMonth() + 1).toString().padStart(2, "0"),
        g = R.getFullYear().toString().slice(-2);
      try {
        const x = await window.electronAPI.loadRecords();
        let N = 1;
        if (x.success) {
          const A = x.records,
            Z = `${r}/${f}/${g}`,
            X = A.filter(
              (ue) =>
                ue.type === "captive-production-1100mt" &&
                ue.captiveSerialNumber &&
                ue.captiveSerialNumber.includes(Z),
            );
          let C = 0;
          (X.forEach((ue) => {
            const we = ue.captiveSerialNumber.match(
              /Ø1100\/\d{2}\/\d{2}\/\d{2}\/(\d+)$/,
            );
            if (we) {
              const ot = parseInt(we[1]);
              ot > C && (C = ot);
            }
          }),
            (N = C + 1));
        }
        const w = `Ø1100/${r}/${f}/${g}/${N}`;
        h((A) => ({ ...A, captiveSerialNumber: w }));
      } catch {
        const N = R.getTime().toString().slice(-4),
          w = `Ø1100/${r}/${f}/${g}/${N}`;
        h((A) => ({ ...A, captiveSerialNumber: w }));
      }
    },
    K = () => {
      const R = Array.from({ length: 8 }, (r, f) => ({
        id: f + 1,
        dieNo: "",
        timeIn: "",
        timeOut: "",
        timeTaken: "",
        inputBillet: {
          size: "",
          weightPerPiece: "",
          numberOfPieces: "",
          totalWeight: "",
        },
        outputQuality: {
          lengthPerPiece: "",
          weightPerPiece: "",
          numberOfPieces: "",
          totalWeight: "",
        },
        recovery: "",
      }));
      h((r) => ({ ...r, pressOperations: R }));
    },
    F = () => {
      const R = Array.from({ length: 6 }, (r, f) => ({
        id: f + 1,
        batchNumber: "Ø1100/DD/MM/Sr",
        weightOfLog: "",
        numberOfLogsUsed: "",
        totalWeight: 0,
      }));
      h((r) => ({ ...r, multiLogEntries: R }));
    },
    z = () => {
      const r = {
        id: Math.max(...d.multiLogEntries.map((f) => f.id)) + 1,
        batchNumber: "Ø1100/DD/MM/Sr",
        weightOfLog: "",
        numberOfLogsUsed: "",
        totalWeight: 0,
      };
      (h((f) => ({ ...f, multiLogEntries: [...f.multiLogEntries, r] })),
        U.success("New log entry added successfully!"));
    },
    k = (R) => {
      if (d.multiLogEntries.length <= 1) {
        U.warning("At least one log entry is required!");
        return;
      }
      (h((r) => ({
        ...r,
        multiLogEntries: r.multiLogEntries.filter((f, g) => g !== R),
      })),
        j((r) => {
          const f = { ...r };
          delete f[R];
          const g = {};
          return (
            Object.keys(f).forEach((x) => {
              const N = parseInt(x);
              N > R ? (g[N - 1] = f[x]) : N < R && (g[N] = f[x]);
            }),
            g
          );
        }),
        o((r) => {
          const f = { ...r };
          delete f[R];
          const g = {};
          return (
            Object.keys(f).forEach((x) => {
              const N = parseInt(x);
              N > R ? (g[N - 1] = f[x]) : N < R && (g[N] = f[x]);
            }),
            g
          );
        }),
        U.success("Log entry removed successfully!"));
    },
    D = () => {
      const R = {
        id: Date.now(),
        dieNo: "",
        timeIn: "",
        timeOut: "",
        timeTaken: "",
        inputBillet: {
          size: "",
          weightPerPiece: "",
          numberOfPieces: "",
          totalWeight: "",
        },
        outputQuality: {
          lengthPerPiece: "",
          weightPerPiece: "",
          numberOfPieces: "",
          totalWeight: "",
        },
        recovery: "",
      };
      (h((r) => ({ ...r, pressOperations: [...r.pressOperations, R] })),
        U.success("New press operation row added!"));
    },
    G = (R) => {
      if (d.pressOperations.length <= 1) {
        U.warning("At least one press operation is required!");
        return;
      }
      (h((r) => ({
        ...r,
        pressOperations: r.pressOperations.filter((f, g) => g !== R),
      })),
        U.success("Press operation row removed successfully!"));
    },
    M = (R, r) => {
      if (!R || !r) return "";
      const [f, g] = R.split(":").map(Number),
        [x, N] = r.split(":").map(Number),
        w = f * 60 + g;
      let Z = x * 60 + N - w;
      Z < 0 && (Z += 24 * 60);
      const X = Math.floor(Z / 60),
        C = Z % 60;
      return `${X.toString().padStart(2, "0")}:${C.toString().padStart(2, "0")}`;
    },
    $ = (R) => {
      const r = parseFloat(R) || 0;
      return parseFloat((r * 0.027).toFixed(3));
    },
    _ = (R, r) => {
      const f = parseFloat(R) || 0,
        g = parseFloat(r) || 0;
      return f === 0 ? "" : parseFloat(((g / f) * 100).toFixed(2)).toFixed(2);
    },
    P = () => {
      const R = d.multiLogEntries.reduce(
        (r, f) => r + (parseFloat(f.totalWeight) || 0),
        0,
      );
      return parseFloat(R.toFixed(2)).toFixed(2);
    },
    V = () => {
      const R = d.pressOperations.reduce(
          (N, w) => N + (parseFloat(w.inputBillet.totalWeight) || 0),
          0,
        ),
        r = d.pressOperations.reduce(
          (N, w) => N + (parseFloat(w.inputBillet.numberOfPieces) || 0),
          0,
        ),
        f = d.pressOperations.reduce(
          (N, w) => N + (parseFloat(w.outputQuality.totalWeight) || 0),
          0,
        ),
        g = d.pressOperations
          .map((N) => parseFloat(N.recovery) || 0)
          .filter((N) => N > 0),
        x =
          g.length > 0
            ? (g.reduce((N, w) => N + w, 0) / g.length).toFixed(2)
            : "0.00";
      return {
        totalInputWeight: R.toFixed(2),
        totalInputPieces: r,
        totalOutputWeight: f.toFixed(2),
        overallRecovery: x,
      };
    },
    se = (R, r) => {
      h((f) => ({ ...f, [R]: r }));
    },
    ae = (R, r, f) => {
      h((g) => {
        const x = [...g.multiLogEntries];
        if (((x[R][r] = f), r === "weightOfLog" || r === "numberOfLogsUsed")) {
          const N = parseFloat(x[R].weightOfLog) || 0,
            w = parseFloat(x[R].numberOfLogsUsed) || 0,
            A = N * w;
          x[R].totalWeight = parseFloat(A.toFixed(2));
        }
        return { ...g, multiLogEntries: x };
      });
    },
    ne = (R, r) => {
      (j((f) => ({ ...f, [R]: r })), o((f) => ({ ...f, [R]: !0 })));
    },
    ce = async (R, r) => {
      (j((f) => ({ ...f, [R]: r })),
        o((f) => ({ ...f, [R]: !1 })),
        ae(R, "batchNumber", r),
        await me(R, r));
    },
    me = async (R, r) => {
      try {
        const f =
            await window.electronAPI.loadRecordsByCategory("quick-entry-114"),
          g = await window.electronAPI.loadRecordsByCategory("full-entry-114"),
          x = await window.electronAPI.loadRecordsByCategory("quick-entry-127"),
          N = await window.electronAPI.loadRecordsByCategory("full-entry-127");
        let w = null;
        const A = [
          { result: f, category: "quick-entry-114" },
          { result: g, category: "full-entry-114" },
          { result: x, category: "quick-entry-127" },
          { result: N, category: "full-entry-127" },
        ];
        for (const { result: Z, category: X } of A)
          if (
            Z.success &&
            Z.records &&
            ((w = Z.records.find((C) => C.batchNumber === r)), w)
          )
            break;
        if (w) {
          let Z = 0;
          if (w.totalLogWeight) Z = parseFloat(w.totalLogWeight) || 0;
          else if (w.logLengthFeet && w.logLengthInches && w.numberOfLogs) {
            const X = parseFloat(w.logLengthFeet) || 0,
              C = parseFloat(w.logLengthInches) || 0,
              ue = parseFloat(w.numberOfLogs) || 0;
            Z = (X * 8.4 + C * 0.7) * ue;
          }
          if (Z > 0) {
            const X = parseFloat(Z.toFixed(2));
            (ae(R, "weightOfLog", X),
              U.success(`Log weight auto-filled: ${X.toFixed(2)} kg`));
          } else U.warning("Log weight not found for this batch number");
        } else U.warning("Batch number not found in records");
      } catch {
        U.error("Error fetching log weight for batch number");
      }
    },
    he = (R) => {
      const r = b[R] || "";
      return u.filter(
        (f) =>
          f.value.toLowerCase().includes(r.toLowerCase()) ||
          f.label.toLowerCase().includes(r.toLowerCase()),
      );
    },
    de = (R, r, f, g = null) => {
      h((x) => {
        const N = [...x.pressOperations];
        if (g) {
          if (((N[R][r][g] = f), r === "inputBillet")) {
            if (g === "size") {
              const Z = parseFloat(f) || 0;
              N[R].inputBillet.weightPerPiece = $(Z);
            }
            if (g === "weightPerPiece" || g === "numberOfPieces") {
              const Z = parseFloat(N[R].inputBillet.weightPerPiece) || 0,
                X = parseFloat(N[R].inputBillet.numberOfPieces) || 0;
              N[R].inputBillet.totalWeight = parseFloat((Z * X).toFixed(2));
            }
          }
          if (
            r === "outputQuality" &&
            (g === "weightPerPiece" || g === "numberOfPieces")
          ) {
            const Z = parseFloat(N[R].outputQuality.weightPerPiece) || 0,
              X = parseFloat(N[R].outputQuality.numberOfPieces) || 0;
            N[R].outputQuality.totalWeight = parseFloat((Z * X).toFixed(2));
          }
          const w = parseFloat(N[R].inputBillet.totalWeight) || 0,
            A = parseFloat(N[R].outputQuality.totalWeight) || 0;
          N[R].recovery = _(w, A);
        } else
          r === "timeIn" || r === "timeOut"
            ? ((N[R][r] = f),
              N[R].timeIn &&
                N[R].timeOut &&
                (N[R].timeTaken = M(N[R].timeIn, N[R].timeOut)))
            : (N[R][r] = f);
        return { ...x, pressOperations: N };
      });
    },
    ye = async () => {
      try {
        if (!d.shift || !d.operatorName || !d.captiveSerialNumber) {
          U.error(
            "Please fill in all required fields (Shift, Operator Name, Captive Serial Number)",
          );
          return;
        }
        if (d.operatorName.trim().length < 2) {
          U.error("Operator name must be at least 2 characters long");
          return;
        }
        const R = V(),
          r = {
            ...d,
            totals: R,
            timestamp: new Date().toISOString(),
            type: "captive-production-1100mt",
            id: `captive_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            category: "captive-production-1100mt",
          },
          f = await window.electronAPI.saveRecord(
            r,
            "captive-production-1100mt",
          );
        f.success
          ? (U.success("Captive Production record saved successfully!"),
            await T(),
            K(),
            F(),
            j({}),
            o({}),
            h((g) => ({
              ...g,
              operatorName: "",
              backEndWork: { thickness: "1MM", factor: 0.027 },
            })))
          : U.error(f.error || "Failed to save record");
      } catch {
        U.error("Failed to save record");
      }
    },
    oe = async () => {
      (await T(),
        K(),
        F(),
        j({}),
        o({}),
        h((R) => ({
          ...R,
          operatorName: "",
          backEndWork: { thickness: "1MM", factor: 0.027 },
        })),
        U.info("Form cleared successfully"));
    },
    J = () =>
      l.jsx("div", {
        className: "form-section",
        children: l.jsxs("div", {
          className: "general-info-table",
          children: [
            l.jsxs("div", {
              className: "table-header",
              children: [
                l.jsx("div", { className: "header-cell", children: "Shift" }),
                l.jsx("div", {
                  className: "header-cell",
                  children: "Operator Name",
                }),
                l.jsx("div", {
                  className: "header-cell",
                  children: "Captive Serial Number",
                }),
              ],
            }),
            l.jsxs("div", {
              className: "table-row",
              children: [
                l.jsx("div", {
                  className: "table-cell",
                  children: l.jsxs("select", {
                    className: "form-input orange-input",
                    value: d.shift,
                    onChange: (R) => se("shift", R.target.value),
                    children: [
                      l.jsx("option", {
                        value: "Day Shift",
                        children: "Day Shift",
                      }),
                      l.jsx("option", {
                        value: "Night Shift",
                        children: "Night Shift",
                      }),
                    ],
                  }),
                }),
                l.jsx("div", {
                  className: "table-cell",
                  children: l.jsx("input", {
                    type: "text",
                    className: "form-input orange-input",
                    value: d.operatorName,
                    onChange: (R) => se("operatorName", R.target.value),
                    placeholder: "Enter operator name *",
                    required: !0,
                    title: "Operator name is required",
                  }),
                }),
                l.jsx("div", {
                  className: "table-cell",
                  children: l.jsx("input", {
                    type: "text",
                    className: "form-input",
                    disabled: !0,
                    value: d.captiveSerialNumber,
                  }),
                }),
              ],
            }),
          ],
        }),
      }),
    H = () => {
      const R = P();
      return l.jsxs("div", {
        className: "form-section",
        children: [
          l.jsx("div", {
            className: "section-header",
            children: l.jsx("h2", { children: "Multi Log Heater Input" }),
          }),
          l.jsxs("div", {
            className: "multi-log-table",
            children: [
              l.jsxs("div", {
                className: "table-header",
                children: [
                  l.jsx("div", {
                    className: "header-cell",
                    children: "Batch Number",
                  }),
                  l.jsx("div", {
                    className: "header-cell",
                    children: "Weight of Log",
                  }),
                  l.jsx("div", {
                    className: "header-cell",
                    children: "No of Logs Used",
                  }),
                  l.jsx("div", {
                    className: "header-cell",
                    children: "Total Weight of Logs Used",
                  }),
                  l.jsx("div", {
                    className: "header-cell",
                    children: "Actions",
                  }),
                ],
              }),
              d.multiLogEntries.map((r, f) =>
                l.jsxs(
                  "div",
                  {
                    className: "table-row",
                    children: [
                      l.jsx("div", {
                        className: "table-cell",
                        children: l.jsxs("div", {
                          className: "batch-dropdown-container",
                          children: [
                            l.jsx("input", {
                              type: "text",
                              className:
                                "form-input orange-input batch-search-input",
                              value: b[f] || r.batchNumber,
                              onChange: (g) => ne(f, g.target.value),
                              onFocus: () => o((g) => ({ ...g, [f]: !0 })),
                              placeholder: "Search or select batch number",
                            }),
                            L[f] &&
                              l.jsx("div", {
                                className: "batch-dropdown",
                                children:
                                  he(f).length > 0
                                    ? he(f)
                                        .slice(0, 8)
                                        .map((g, x) =>
                                          l.jsxs(
                                            "div",
                                            {
                                              className: "batch-option",
                                              onClick: () => ce(f, g.value),
                                              children: [
                                                l.jsx("div", {
                                                  className: "batch-number",
                                                  children: g.value,
                                                }),
                                                l.jsx("div", {
                                                  className: "batch-type",
                                                  children:
                                                    g.type === "quick-entry-114"
                                                      ? "Quick Entry"
                                                      : "Full Entry",
                                                }),
                                              ],
                                            },
                                            `${f}-${x}-${g.value}`,
                                          ),
                                        )
                                    : l.jsx("div", {
                                        className: "batch-option no-results",
                                        children:
                                          u.length === 0
                                            ? "Loading batch numbers..."
                                            : "No batch numbers found",
                                      }),
                              }),
                          ],
                        }),
                      }),
                      l.jsx("div", {
                        className: "table-cell",
                        children: l.jsx("input", {
                          type: "number",
                          className: "form-input orange-input",
                          value: r.weightOfLog || "",
                          onChange: (g) => ae(f, "weightOfLog", g.target.value),
                          placeholder: "Enter weight",
                        }),
                      }),
                      l.jsx("div", {
                        className: "table-cell",
                        children: l.jsx("input", {
                          type: "number",
                          className: "form-input orange-input",
                          value: r.numberOfLogsUsed || "",
                          onChange: (g) =>
                            ae(f, "numberOfLogsUsed", g.target.value),
                          placeholder: "Enter number",
                        }),
                      }),
                      l.jsx("div", {
                        className: "table-cell",
                        children: l.jsx("input", {
                          type: "number",
                          className: "form-input",
                          disabled: !0,
                          value: parseFloat(r.totalWeight || 0).toFixed(2),
                        }),
                      }),
                      l.jsx("div", {
                        className: "table-cell",
                        children: l.jsx("button", {
                          className: "btn btn-danger btn-sm remove-btn",
                          onClick: () => k(f),
                          title: "Remove this row",
                          disabled: d.multiLogEntries.length <= 1,
                          children: "×",
                        }),
                      }),
                    ],
                  },
                  r.id,
                ),
              ),
              l.jsxs("div", {
                className: "table-total-row",
                children: [
                  l.jsx("div", { className: "total-cell" }),
                  l.jsx("div", { className: "total-cell", children: "TOTAL" }),
                  l.jsx("div", { className: "total-cell" }),
                  l.jsx("div", { className: "total-cell", children: R }),
                  l.jsx("div", {
                    className: "total-cell",
                    children: l.jsx("button", {
                      className: "btn btn-success btn-sm add-btn",
                      onClick: z,
                      title: "Add new log entry",
                      children: "+",
                    }),
                  }),
                ],
              }),
            ],
          }),
        ],
      });
    },
    le = () => {
      const R = V();
      return l.jsxs("div", {
        className: "form-section",
        children: [
          l.jsx("div", {
            className: "section-header",
            children: l.jsx("h2", { children: "Press Input" }),
          }),
          l.jsxs("div", {
            className: "press-operations-table",
            children: [
              l.jsxs("div", {
                className: "excel-header",
                children: [
                  l.jsxs("div", {
                    className: "excel-header-row",
                    children: [
                      l.jsx("div", {
                        className: "excel-header-cell excel-span-1 input-group",
                        children: "DIE No/Name",
                      }),
                      l.jsx("div", {
                        className: "excel-header-cell excel-span-3 time-group",
                        children: "TIME",
                      }),
                      l.jsx("div", {
                        className:
                          "excel-header-cell excel-span-4 input-billet-group",
                        children: "INPUT BILLET (Raw Material)",
                      }),
                      l.jsx("div", {
                        className:
                          "excel-header-cell excel-span-4 output-group",
                        children: "OUTPUT QUALITY (Final Product)",
                      }),
                      l.jsx("div", {
                        className:
                          "excel-header-cell excel-span-1 recovery-group",
                        children: "RECOVERY",
                      }),
                      l.jsx("div", {
                        className: "excel-header-cell excel-span-1 input-group",
                        children: "ACTION",
                      }),
                    ],
                  }),
                  l.jsxs("div", {
                    className: "excel-header-row",
                    children: [
                      l.jsx("div", { className: "excel-header-cell" }),
                      l.jsx("div", {
                        className: "excel-header-cell time-sub",
                        children: "IN (Start)",
                      }),
                      l.jsx("div", {
                        className: "excel-header-cell time-sub",
                        children: "OUT (End)",
                      }),
                      l.jsx("div", {
                        className: "excel-header-cell time-sub",
                        children: "Time Taken",
                      }),
                      l.jsx("div", {
                        className: "excel-header-cell input-sub",
                        children: "SIZE (mm)",
                      }),
                      l.jsx("div", {
                        className: "excel-header-cell input-sub",
                        children: "WT/PCS",
                      }),
                      l.jsx("div", {
                        className: "excel-header-cell input-sub",
                        children: "NO OF PCS",
                      }),
                      l.jsx("div", {
                        className: "excel-header-cell input-sub",
                        children: "TOTAL WT",
                      }),
                      l.jsx("div", {
                        className: "excel-header-cell output-sub",
                        children: "LENGTH/PCS",
                      }),
                      l.jsx("div", {
                        className: "excel-header-cell output-sub",
                        children: "WT/PCS",
                      }),
                      l.jsx("div", {
                        className: "excel-header-cell output-sub",
                        children: "NO OF PCS",
                      }),
                      l.jsx("div", {
                        className: "excel-header-cell output-sub",
                        children: "TOTAL WT",
                      }),
                      l.jsx("div", {
                        className: "excel-header-cell recovery-sub",
                        children: "%",
                      }),
                      l.jsx("div", { className: "excel-header-cell" }),
                    ],
                  }),
                  l.jsxs("div", {
                    className: "excel-header-row",
                    children: [
                      l.jsx("div", { className: "excel-header-cell" }),
                      l.jsx("div", {
                        className: "excel-header-cell",
                        children: "HR:MM",
                      }),
                      l.jsx("div", {
                        className: "excel-header-cell",
                        children: "HR:MM",
                      }),
                      l.jsx("div", {
                        className: "excel-header-cell",
                        children: "HR:MM",
                      }),
                      l.jsx("div", { className: "excel-header-cell" }),
                      l.jsx("div", {
                        className: "excel-header-cell",
                        children: "Kg",
                      }),
                      l.jsx("div", {
                        className: "excel-header-cell",
                        children: "Pieces",
                      }),
                      l.jsx("div", {
                        className: "excel-header-cell",
                        children: "Kg",
                      }),
                      l.jsx("div", {
                        className: "excel-header-cell",
                        children: "FEET/INCH/MM",
                      }),
                      l.jsx("div", {
                        className: "excel-header-cell",
                        children: "Kg",
                      }),
                      l.jsx("div", {
                        className: "excel-header-cell",
                        children: "Pieces",
                      }),
                      l.jsx("div", {
                        className: "excel-header-cell",
                        children: "Kg",
                      }),
                      l.jsx("div", {
                        className: "excel-header-cell",
                        children: "%",
                      }),
                      l.jsx("div", { className: "excel-header-cell" }),
                    ],
                  }),
                ],
              }),
              d.pressOperations.map((r, f) =>
                l.jsxs(
                  "div",
                  {
                    className: "table-row",
                    children: [
                      l.jsx("div", {
                        className: "table-cell",
                        children: l.jsx("input", {
                          type: "text",
                          className: "form-input orange-input",
                          value: r.dieNo || "",
                          onChange: (g) => de(f, "dieNo", g.target.value),
                          placeholder: "Die No/Name",
                        }),
                      }),
                      l.jsx("div", {
                        className: "table-cell",
                        children: l.jsx("input", {
                          type: "time",
                          className: "form-input orange-input",
                          value: r.timeIn || "",
                          onChange: (g) => de(f, "timeIn", g.target.value),
                        }),
                      }),
                      l.jsx("div", {
                        className: "table-cell",
                        children: l.jsx("input", {
                          type: "time",
                          className: "form-input orange-input",
                          value: r.timeOut || "",
                          onChange: (g) => de(f, "timeOut", g.target.value),
                        }),
                      }),
                      l.jsx("div", {
                        className: "table-cell",
                        children: l.jsx("input", {
                          type: "text",
                          className: "form-input",
                          disabled: !0,
                          value: r.timeTaken,
                        }),
                      }),
                      l.jsx("div", {
                        className: "table-cell",
                        children: l.jsx("input", {
                          type: "number",
                          className: "form-input orange-input",
                          value: r.inputBillet.size || "",
                          onChange: (g) =>
                            de(f, "inputBillet", g.target.value, "size"),
                          placeholder: "Size (mm)",
                          title:
                            "Enter size in mm - weight will auto-calculate",
                        }),
                      }),
                      l.jsx("div", {
                        className: "table-cell",
                        children: l.jsx("input", {
                          type: "number",
                          disabled: !0,
                          className: "form-input",
                          value: r.inputBillet.weightPerPiece,
                          onChange: (g) =>
                            de(
                              f,
                              "inputBillet",
                              g.target.value,
                              "weightPerPiece",
                            ),
                          placeholder: "Weight/Piece (Kg)",
                          title: "Auto-calculated from Size × 0.027",
                        }),
                      }),
                      l.jsx("div", {
                        className: "table-cell",
                        children: l.jsx("input", {
                          type: "number",
                          className: "form-input orange-input",
                          value: r.inputBillet.numberOfPieces || "",
                          onChange: (g) =>
                            de(
                              f,
                              "inputBillet",
                              g.target.value,
                              "numberOfPieces",
                            ),
                          placeholder: "No of Pcs",
                        }),
                      }),
                      l.jsx("div", {
                        className: "table-cell",
                        children: l.jsx("input", {
                          type: "number",
                          className: "form-input",
                          disabled: !0,
                          value: parseFloat(
                            r.inputBillet.totalWeight || 0,
                          ).toFixed(2),
                        }),
                      }),
                      l.jsx("div", {
                        className: "table-cell",
                        children: l.jsx("input", {
                          type: "number",
                          className: "form-input orange-input",
                          value: r.outputQuality.lengthPerPiece || "",
                          onChange: (g) =>
                            de(
                              f,
                              "outputQuality",
                              g.target.value,
                              "lengthPerPiece",
                            ),
                          placeholder: "Length/Piece",
                        }),
                      }),
                      l.jsx("div", {
                        className: "table-cell",
                        children: l.jsx("input", {
                          type: "number",
                          className: "form-input orange-input",
                          value: r.outputQuality.weightPerPiece || "",
                          onChange: (g) =>
                            de(
                              f,
                              "outputQuality",
                              g.target.value,
                              "weightPerPiece",
                            ),
                          placeholder: "Weight/Piece",
                        }),
                      }),
                      l.jsx("div", {
                        className: "table-cell",
                        children: l.jsx("input", {
                          type: "number",
                          className: "form-input orange-input",
                          value: r.outputQuality.numberOfPieces || "",
                          onChange: (g) =>
                            de(
                              f,
                              "outputQuality",
                              g.target.value,
                              "numberOfPieces",
                            ),
                          placeholder: "No of Pcs",
                        }),
                      }),
                      l.jsx("div", {
                        className: "table-cell",
                        children: l.jsx("input", {
                          type: "number",
                          className: "form-input",
                          disabled: !0,
                          value: parseFloat(
                            r.outputQuality.totalWeight || 0,
                          ).toFixed(2),
                        }),
                      }),
                      l.jsx("div", {
                        className: "table-cell",
                        children: l.jsx("input", {
                          type: "number",
                          className: "form-input",
                          disabled: !0,
                          value: r.recovery,
                        }),
                      }),
                      l.jsx("div", {
                        className: "table-cell",
                        children: l.jsx("button", {
                          className: "btn btn-danger btn-sm remove-btn",
                          onClick: () => G(f),
                          disabled: d.pressOperations.length <= 1,
                          title: "Remove this press operation row",
                          children: "×",
                        }),
                      }),
                    ],
                  },
                  r.id,
                ),
              ),
              l.jsxs("div", {
                className: "table-total-row",
                children: [
                  l.jsx("div", { className: "total-cell", children: "TOTAL" }),
                  l.jsx("div", { className: "total-cell" }),
                  l.jsx("div", { className: "total-cell" }),
                  l.jsx("div", { className: "total-cell" }),
                  l.jsx("div", { className: "total-cell" }),
                  l.jsx("div", { className: "total-cell" }),
                  l.jsx("div", {
                    className: "total-cell",
                    children: R.totalInputPieces,
                  }),
                  l.jsxs("div", {
                    className: "total-cell",
                    children: [R.totalInputWeight, "Kg"],
                  }),
                  l.jsx("div", { className: "total-cell", children: "Total" }),
                  l.jsx("div", { className: "total-cell" }),
                  l.jsx("div", { className: "total-cell" }),
                  l.jsxs("div", {
                    className: "total-cell",
                    children: [R.totalOutputWeight, "Kg"],
                  }),
                  l.jsxs("div", {
                    className: "total-cell",
                    children: [R.overallRecovery, "%"],
                  }),
                  l.jsx("div", { className: "total-cell" }),
                ],
              }),
              l.jsx("div", {
                className: "table-add-row",
                children: l.jsx("div", {
                  className: "add-row-cell",
                  children: l.jsx("button", {
                    className: "press-add-btn",
                    onClick: D,
                    title: "Add new press operation row",
                    children: "+ Add Row",
                  }),
                }),
              }),
            ],
          }),
          l.jsx("div", {
            className: "press-summary-grid",
            children: l.jsxs("div", {
              className: "summary-item",
              children: [
                l.jsx("div", {
                  className: "summary-label",
                  children: "Total Weight of log used",
                }),
                l.jsx("div", {
                  className: "summary-value",
                  children: R.totalInputPieces,
                }),
              ],
            }),
          }),
        ],
      });
    },
    ie = () =>
      l.jsxs("div", {
        className: "backend-work-display",
        children: [
          l.jsx("div", {
            className: "backend-header",
            children: l.jsx("h3", {
              children: "BACK END WORK (JUST FOR CALCULATION)",
            }),
          }),
          l.jsxs("div", {
            className: "backend-info",
            children: [
              l.jsxs("div", {
                className: "backend-item",
                children: [
                  l.jsx("span", {
                    className: "backend-label",
                    children: "Thickness:",
                  }),
                  l.jsx("span", {
                    className: "backend-value",
                    children: "1MM",
                  }),
                ],
              }),
              l.jsxs("div", {
                className: "backend-item",
                children: [
                  l.jsx("span", {
                    className: "backend-label",
                    children: "Factor:",
                  }),
                  l.jsx("span", {
                    className: "backend-value",
                    children: "0.027",
                  }),
                ],
              }),
            ],
          }),
          l.jsxs("div", {
            className: "backend-note",
            children: [
              l.jsx("strong", { children: "Note:" }),
              " Orange fields are for manual input. Gray fields are calculated automatically.",
            ],
          }),
        ],
      });
  return l.jsxs("div", {
    className: "main-container",
    children: [
      l.jsx(rt, { currentPage: "Captive Production 1100MT" }),
      l.jsxs("div", {
        className: "content",
        children: [
          ie(),
          J(),
          H(),
          le(),
          l.jsxs("div", {
            className: "form-actions",
            children: [
              l.jsx("button", {
                className: "btn btn-primary",
                onClick: ye,
                children: "Save Entry",
              }),
              l.jsx("button", {
                className: "btn btn-secondary",
                onClick: oe,
                children: "Clear Form",
              }),
              l.jsx("button", {
                className: "btn btn-info",
                onClick: () => c("/records?filter=captive-production-1100mt"),
                children: "View Saved Records",
              }),
              l.jsx("button", {
                className: "btn btn-warning",
                onClick: () => c("/"),
                children: "Home",
              }),
            ],
          }),
        ],
      }),
      l.jsx(Xe, {
        position: "top-right",
        autoClose: 5e3,
        hideProgressBar: !1,
        newestOnTop: !1,
        closeOnClick: !0,
        rtl: !1,
        pauseOnFocusLoss: !0,
        draggable: !0,
        pauseOnHover: !0,
        theme: "light",
      }),
    ],
  });
}
function Cy() {
  const c = nt(),
    [d, h] = S.useState({
      rejectionSerialNumber: "",
      rejectionEntries: [],
      timestamp: new Date().toISOString(),
    }),
    [u, y] = S.useState([]);
  S.useEffect(() => {
    (async () => {
      (await b(), await j());
    })();
  }, []);
  const b = async () => {
      const z = new Date(),
        k = z.getDate().toString().padStart(2, "0"),
        D = (z.getMonth() + 1).toString().padStart(2, "0"),
        G = z.getFullYear().toString().slice(-2);
      try {
        const M = await window.electronAPI.loadRecords();
        let $ = 1;
        if (M.success) {
          const P = M.records,
            V = `${k}/${D}/${G}`,
            se = P.filter(
              (ne) =>
                ne.type === "final-rejection-qc" &&
                ne.rejectionSerialNumber &&
                ne.rejectionSerialNumber.includes(V),
            );
          let ae = 0;
          (se.forEach((ne) => {
            const ce = ne.rejectionSerialNumber.match(
              /FRQ\/\d{2}\/\d{2}\/\d{2}\/(\d+)$/,
            );
            if (ce) {
              const me = parseInt(ce[1]);
              me > ae && (ae = me);
            }
          }),
            ($ = ae + 1));
        }
        const _ = `FRQ/${k}/${D}/${G}/${$}`;
        h((P) => ({ ...P, rejectionSerialNumber: _ }));
      } catch (M) {
        console.error("Error generating serial number:", M);
      }
    },
    j = async () => {
      try {
        const z = await window.electronAPI.loadRecords();
        if (z.success) {
          const k = new Date().toDateString(),
            G = z.records.filter(
              (_) =>
                (_.type === "captive-production-750mt" ||
                  _.type === "captive-production-1100mt") &&
                new Date(_.timestamp).toDateString() === k,
            );
          let M = [];
          (G.forEach((_) => {
            _.pressOperations &&
              Array.isArray(_.pressOperations) &&
              _.pressOperations.forEach((P) => {
                P.dieNo &&
                  P.outputQuality &&
                  P.outputQuality.lengthPerPiece &&
                  M.push({
                    dieNo: P.dieNo,
                    lengthPerPiece: P.outputQuality.lengthPerPiece,
                    numberOfPieces: P.outputQuality.numberOfPieces || 0,
                  });
              });
          }),
            y(M));
          const $ = M.map((_, P) => ({
            id: P + 1,
            dieNo: _.dieNo,
            numberOfPieces: parseInt(_.numberOfPieces) || 0,
            lengthPerPiece: parseFloat(_.lengthPerPiece).toFixed(2),
            rejectedPieces: 0,
          }));
          h((_) => ({ ..._, rejectionEntries: $.length > 0 ? $ : [] }));
        }
      } catch (z) {
        (console.error("Error loading press operations data:", z),
          U.error("Failed to load press operations data"));
      }
    },
    L = (z, k, D) => {
      h((G) => {
        const M = [...G.rejectionEntries],
          $ = parseInt(D) || 0;
        {
          if ($ > M[z].numberOfPieces)
            return (
              U.error(
                `Rejected pieces cannot exceed total (${M[z].numberOfPieces})`,
              ),
              G
            );
          M[z][k] = $;
        }
        return { ...G, rejectionEntries: M };
      });
    },
    p = d.rejectionEntries.reduce(
      (z, k) => (
        (z.totalNumberOfPieces += parseInt(k.numberOfPieces) || 0),
        (z.totalRejectedPieces += parseInt(k.rejectedPieces) || 0),
        (z.totalRemainingPieces +=
          (parseInt(k.numberOfPieces) || 0) -
          (parseInt(k.rejectedPieces) || 0)),
        z
      ),
      {
        totalNumberOfPieces: 0,
        totalRejectedPieces: 0,
        totalRemainingPieces: 0,
      },
    ),
    T = async () => {
      if (!d.rejectionSerialNumber) {
        U.error("Serial number is required");
        return;
      }
      if (
        d.rejectionEntries.length === 0 ||
        d.rejectionEntries.every((D) => D.rejectedPieces === 0)
      ) {
        U.error("Please add at least one rejection entry");
        return;
      }
      if (d.rejectionEntries.filter((D) => D.rejectedPieces > 0).length === 0) {
        U.error("Please fill in at least one rejection entry");
        return;
      }
      const k = {
        type: "final-rejection-qc",
        rejectionSerialNumber: d.rejectionSerialNumber,
        rejectionEntries: d.rejectionEntries,
        totalNumberOfPieces: p.totalNumberOfPieces,
        totalRejectedPieces: p.totalRejectedPieces,
        totalRemainingPieces: p.totalRemainingPieces,
        timestamp: new Date().toISOString(),
      };
      (console.log("=== SAVING FINAL REJECTION RECORD ==="),
        console.log("Record data:", k),
        console.log("Category: final-rejection-qc"));
      try {
        console.log("Calling saveRecord with:", k, "final-rejection-qc");
        const D = await window.electronAPI.saveRecord(k, "final-rejection-qc");
        (console.log("Save result:", D),
          D.success
            ? (U.success("Record saved successfully!"),
              setTimeout(() => {
                window.location.reload();
              }, 1500))
            : U.error(D.error || "Failed to save record"));
      } catch (D) {
        (console.error("Error saving record:", D),
          U.error("Error saving record"));
      }
    },
    K = () => {
      c("/");
    },
    F = () =>
      l.jsxs("div", {
        className: "form-section",
        children: [
          l.jsxs("div", {
            className: "section-header",
            children: [
              l.jsx("h2", { children: "Final Rejection at QC" }),
              l.jsxs("div", {
                className: "serial-number",
                children: [
                  l.jsx("label", { children: "Serial Number:" }),
                  l.jsx("span", {
                    className: "serial-value",
                    children: d.rejectionSerialNumber,
                  }),
                ],
              }),
            ],
          }),
          l.jsxs("div", {
            className: "press-operations-table",
            children: [
              l.jsx("div", {
                className: "excel-header",
                children: l.jsxs("div", {
                  className: "excel-header-row",
                  style: {
                    backgroundColor: "#2c3e50",
                    color: "white",
                    fontWeight: "bold",
                    textAlign: "center",
                    padding: "12px 0",
                  },
                  children: [
                    l.jsx("div", {
                      className: "excel-header-cell excel-span-2 input-group",
                      children: "DIE No/Name",
                    }),
                    l.jsx("div", {
                      className: "excel-header-cell excel-span-2 input-group",
                      children: "NO OF PCS",
                    }),
                    l.jsx("div", {
                      className: "excel-header-cell excel-span-2 input-group",
                      children: "LENGTH/PCS",
                    }),
                    l.jsx("div", {
                      className: "excel-header-cell excel-span-2 input-group",
                      children: "Rejected PCS",
                    }),
                    l.jsx("div", {
                      className: "excel-header-cell excel-span-1 input-group",
                      children: "Remaining",
                    }),
                  ],
                }),
              }),
              d.rejectionEntries.map((z, k) => {
                const D =
                  (parseInt(z.numberOfPieces) || 0) -
                  (parseInt(z.rejectedPieces) || 0);
                return l.jsxs(
                  "div",
                  {
                    className: "table-row",
                    children: [
                      l.jsx("div", {
                        className: "table-cell",
                        style: { gridColumn: "span 2" },
                        children: l.jsx("input", {
                          type: "text",
                          className: "form-input",
                          disabled: !0,
                          value: z.dieNo || "",
                        }),
                      }),
                      l.jsx("div", {
                        className: "table-cell",
                        style: { gridColumn: "span 2" },
                        children: l.jsx("input", {
                          type: "text",
                          className: "form-input",
                          disabled: !0,
                          value: z.numberOfPieces || 0,
                        }),
                      }),
                      l.jsx("div", {
                        className: "table-cell",
                        style: { gridColumn: "span 2" },
                        children: l.jsx("input", {
                          type: "text",
                          className: "form-input",
                          disabled: !0,
                          value: z.lengthPerPiece || "",
                        }),
                      }),
                      l.jsx("div", {
                        className: "table-cell",
                        style: { gridColumn: "span 2" },
                        children: l.jsx("input", {
                          type: "number",
                          className: "form-input orange-input",
                          value: z.rejectedPieces || 0,
                          onChange: (G) =>
                            L(k, "rejectedPieces", G.target.value),
                          placeholder: "0",
                          min: "0",
                          max: z.numberOfPieces || 0,
                        }),
                      }),
                      l.jsx("div", {
                        className: "table-cell",
                        style: { gridColumn: "span 1" },
                        children: l.jsx("span", {
                          className: "remaining-value",
                          style: {
                            fontWeight: "bold",
                            color: D > 0 ? "green" : "red",
                          },
                          children: D,
                        }),
                      }),
                    ],
                  },
                  z.id,
                );
              }),
              l.jsxs("div", {
                className: "table-total-row",
                children: [
                  l.jsx("div", {
                    className: "total-cell",
                    style: { gridColumn: "span 2" },
                    children: "TOTAL",
                  }),
                  l.jsx("div", {
                    className: "total-cell",
                    style: { gridColumn: "span 2" },
                    children: p.totalNumberOfPieces,
                  }),
                  l.jsx("div", {
                    className: "total-cell",
                    style: { gridColumn: "span 2" },
                    children: "-",
                  }),
                  l.jsx("div", {
                    className: "total-cell",
                    style: { gridColumn: "span 2" },
                    children: p.totalRejectedPieces,
                  }),
                  l.jsx("div", {
                    className: "total-cell",
                    style: {
                      gridColumn: "span 1",
                      fontWeight: "bold",
                      color: p.totalRemainingPieces > 0 ? "green" : "red",
                    },
                    children: p.totalRemainingPieces,
                  }),
                ],
              }),
            ],
          }),
        ],
      });
  return l.jsxs("div", {
    className: "main-container",
    children: [
      l.jsx(rt, {
        items: [
          { label: "Home", path: "/" },
          { label: "Final Rejection at QC", path: "/final-rejection-qc" },
        ],
      }),
      l.jsxs("div", {
        className: "form-container",
        children: [
          l.jsxs("div", {
            className: "form-header",
            children: [
              l.jsx("h1", { children: "Final Rejection at QC" }),
              l.jsx("p", {
                children:
                  "Track rejected pieces from production - Today's Data",
              }),
            ],
          }),
          d.rejectionEntries.length > 0
            ? l.jsxs(l.Fragment, {
                children: [
                  F(),
                  l.jsxs("div", {
                    className: "form-actions",
                    children: [
                      l.jsx("button", {
                        className: "btn btn-primary",
                        onClick: T,
                        title: "Save the rejection record",
                        children: "💾 Save Record",
                      }),
                      l.jsx("button", {
                        className: "btn btn-secondary",
                        onClick: K,
                        title: "Cancel and go back to home",
                        children: "← Cancel",
                      }),
                    ],
                  }),
                ],
              })
            : l.jsxs("div", {
                className: "empty-state",
                children: [
                  l.jsx("p", {
                    children:
                      "No production data found for today. Please add data in Captive Production first.",
                  }),
                  l.jsx("button", {
                    className: "btn btn-primary",
                    onClick: () => c("/captive-production-750mt"),
                    children: "Go to Captive Production 750MT",
                  }),
                ],
              }),
        ],
      }),
      l.jsx(Xe, {
        position: "top-right",
        autoClose: 5e3,
        hideProgressBar: !1,
        newestOnTop: !1,
        closeOnClick: !0,
        rtl: !1,
        pauseOnFocusLoss: !0,
        draggable: !0,
        pauseOnHover: !0,
        theme: "light",
      }),
    ],
  });
}
function Oy() {
  const c = nt(),
    [d, h] = S.useState(""),
    [u, y] = S.useState([]);
  S.useEffect(() => {
    b();
  }, []);
  const b = async () => {
      try {
        const o = await window.electronAPI.loadRecords();
        if (o.success) {
          const p = o.records.filter((T) => T.type === "category-management");
          y(p);
        }
      } catch (o) {
        console.error(o);
      }
    },
    j = async () => {
      if (!d.trim()) {
        U.error("Please enter a category name");
        return;
      }
      if (u.some((p) => p.name.toLowerCase() === d.toLowerCase())) {
        U.error("Category already exists");
        return;
      }
      const o = {
        type: "category-management",
        name: d,
        timestamp: new Date().toISOString(),
      };
      try {
        (await window.electronAPI.saveRecord(o, "category-management"))
          .success && (U.success("Category added"), h(""), b());
      } catch {
        U.error("Failed to add category");
      }
    },
    L = async (o) => {
      if (window.confirm("Are you sure you want to delete this category?"))
        try {
          const p = await window.electronAPI.deleteRecord(
            o,
            "category-management",
          );
          p.success
            ? (U.success("Category deleted successfully"), b())
            : U.error(p.error || "Failed to delete category");
        } catch (p) {
          (console.error(p), U.error("Error deleting category"));
        }
    };
  return l.jsxs("div", {
    className: "main-container",
    children: [
      l.jsx(rt, {
        items: [
          { label: "Home", path: "/" },
          { label: "Manage Categories", path: "/category-manager" },
        ],
      }),
      l.jsxs("div", {
        className: "form-container",
        children: [
          l.jsxs("div", {
            className: "form-header",
            children: [
              l.jsx("h1", { children: "Manage Categories" }),
              l.jsx("p", {
                children:
                  "Add categories for Final Production (e.g., Anodized, Powder Coated)",
              }),
            ],
          }),
          l.jsx("div", {
            className: "form-section",
            style: { marginBottom: "20px" },
            children: l.jsxs("div", {
              style: { display: "flex", gap: "10px" },
              children: [
                l.jsx("input", {
                  type: "text",
                  className: "form-input",
                  placeholder: "Enter Category Name",
                  value: d,
                  onChange: (o) => h(o.target.value),
                  onKeyPress: (o) => o.key === "Enter" && j(),
                }),
                l.jsx("button", {
                  className: "btn btn-primary",
                  onClick: j,
                  children: "+ Add Category",
                }),
              ],
            }),
          }),
          l.jsxs("div", {
            className: "press-operations-table",
            children: [
              l.jsx("div", {
                className: "excel-header",
                children: l.jsxs("div", {
                  className: "excel-header-row",
                  style: {
                    backgroundColor: "#2c3e50",
                    color: "white",
                    fontWeight: "bold",
                  },
                  children: [
                    l.jsx("div", {
                      style: { padding: "10px", flex: 1 },
                      children: "Category Name",
                    }),
                    l.jsx("div", {
                      style: {
                        padding: "10px",
                        width: "100px",
                        textAlign: "center",
                      },
                      children: "Action",
                    }),
                  ],
                }),
              }),
              u.length > 0
                ? u.map((o) =>
                    l.jsxs(
                      "div",
                      {
                        className: "table-row",
                        style: {
                          display: "flex",
                          borderBottom: "1px solid #ddd",
                        },
                        children: [
                          l.jsx("div", {
                            style: { padding: "10px", flex: 1 },
                            children: o.name,
                          }),
                          l.jsx("div", {
                            style: {
                              padding: "10px",
                              width: "100px",
                              textAlign: "center",
                            },
                            children: l.jsx("button", {
                              className: "btn btn-secondary",
                              style: {
                                padding: "5px 10px",
                                fontSize: "12px",
                                backgroundColor: "#e74c3c",
                                color: "white",
                              },
                              onClick: () => L(o.id),
                              children: "Delete",
                            }),
                          }),
                        ],
                      },
                      o.id || o.timestamp,
                    ),
                  )
                : l.jsx("div", {
                    style: {
                      padding: "20px",
                      textAlign: "center",
                      color: "#666",
                    },
                    children: "No categories found.",
                  }),
            ],
          }),
          l.jsx("div", {
            className: "form-actions",
            style: { marginTop: "20px" },
            children: l.jsx("button", {
              className: "btn btn-secondary",
              onClick: () => c("/"),
              children: "Back to Home",
            }),
          }),
        ],
      }),
      l.jsx(Xe, {}),
    ],
  });
}
function _y() {
  const c = nt(),
    [d, h] = S.useState({
      bundleSerialNumber: "",
      category: "",
      dieNo: "",
      cutLength: "",
      weight: "",
      pcs: "",
      average: "",
    }),
    [u, y] = S.useState([]),
    [b, j] = S.useState([]),
    [L, o] = S.useState([]),
    [p, T] = S.useState([]),
    [K, F] = S.useState([]),
    [z, k] = S.useState(0);
  S.useEffect(() => {
    (async () => {
      (await D(), await G());
    })();
  }, []);
  const D = async () => {
      const V = new Date(),
        se = V.getDate().toString().padStart(2, "0"),
        ae = (V.getMonth() + 1).toString().padStart(2, "0"),
        ne = V.getFullYear().toString().slice(-2);
      try {
        const ce = await window.electronAPI.loadRecords();
        let me = 1;
        if (ce.success) {
          const he = `${se}/${ae}/${ne}`,
            de = ce.records.filter(
              (oe) =>
                oe.type === "final-production-entry" &&
                oe.bundleSerialNumber &&
                oe.bundleSerialNumber.includes(he),
            );
          let ye = 0;
          (de.forEach((oe) => {
            const J = oe.bundleSerialNumber.match(
              /BND\/\d{2}\/\d{2}\/\d{2}\/(\d+)$/,
            );
            if (J) {
              const H = parseInt(J[1]);
              H > ye && (ye = H);
            }
          }),
            (me = ye + 1));
        }
        h((he) => ({
          ...he,
          bundleSerialNumber: `BND/${se}/${ae}/${ne}/${me}`,
        }));
      } catch (ce) {
        console.error("Serial gen error", ce);
      }
    },
    G = async () => {
      try {
        const V = await window.electronAPI.loadRecords();
        if (!V.success) return;
        const se = V.records,
          ae = se.filter((oe) => oe.type === "category-management");
        y(ae);
        const ne = se.filter((oe) => oe.type === "final-production-entry");
        (ne.sort((oe, J) => new Date(J.timestamp) - new Date(oe.timestamp)),
          j(ne));
        const ce = se.filter(
            (oe) =>
              oe.type === "captive-production-750mt" ||
              oe.type === "captive-production-1100mt",
          ),
          me = se.filter((oe) => oe.type === "final-production-entry"),
          he = {};
        (ce.forEach((oe) => {
          oe.pressOperations &&
            Array.isArray(oe.pressOperations) &&
            oe.pressOperations.forEach((J) => {
              if (
                J.dieNo &&
                J.outputQuality &&
                J.outputQuality.lengthPerPiece
              ) {
                const H = parseFloat(J.outputQuality.lengthPerPiece).toFixed(2),
                  le = parseFloat(J.outputQuality.totalWeight || 0),
                  ie = `${J.dieNo}-${H}`;
                (he[ie] ||
                  (he[ie] = {
                    dieNo: J.dieNo,
                    cutLength: H,
                    totalProduced: 0,
                    totalUsed: 0,
                  }),
                  (he[ie].totalProduced += le));
              }
            });
        }),
          me.forEach((oe) => {
            if (oe.dieNo && oe.cutLength) {
              const J = parseFloat(oe.cutLength).toFixed(2),
                H = `${oe.dieNo}-${J}`;
              he[H] && (he[H].totalUsed += parseFloat(oe.weight || 0));
            }
          }));
        const de = Object.values(he)
          .map((oe) => ({ ...oe, remaining: oe.totalProduced - oe.totalUsed }))
          .filter((oe) => oe.remaining > 0.01);
        o(de);
        const ye = [...new Set(de.map((oe) => oe.dieNo))];
        T(ye);
      } catch (V) {
        (console.error("Error loading data", V),
          U.error("Failed to load inventory data"));
      }
    },
    M = (V) => {
      const se = V.target.value;
      h((ne) => ({
        ...ne,
        dieNo: se,
        cutLength: "",
        weight: "",
        pcs: "",
        average: "",
      }));
      const ae = L.filter((ne) => ne.dieNo === se).map((ne) => ne.cutLength);
      (F(ae), k(0));
    },
    $ = (V) => {
      const se = V.target.value;
      h((ne) => ({ ...ne, cutLength: se, weight: "", pcs: "", average: "" }));
      const ae = L.find((ne) => ne.dieNo === d.dieNo && ne.cutLength === se);
      ae
        ? (k(ae.remaining),
          U.info(`Available Weight: ${ae.remaining.toFixed(2)} kg`))
        : k(0);
    },
    _ = (V, se) => {
      h((ae) => {
        const ne = { ...ae, [V]: se },
          ce = parseFloat(ne.weight) || 0,
          me = parseFloat(ne.pcs) || 0;
        return (
          ce > 0 && me > 0
            ? (ne.average = (ce / me).toFixed(2))
            : (ne.average = ""),
          ne
        );
      });
    },
    P = async () => {
      if (!d.category) return U.error("Please select a Category");
      if (!d.dieNo) return U.error("Please select a Die Number");
      if (!d.cutLength) return U.error("Please select a Cut Length");
      if (!d.weight || parseFloat(d.weight) <= 0)
        return U.error("Please enter Weight");
      if (!d.pcs || parseFloat(d.pcs) <= 0) return U.error("Please enter PCS");
      if (parseFloat(d.weight) > z)
        return U.error(
          `Weight cannot exceed available stock (${z.toFixed(2)} kg)`,
        );
      const se = {
        type: "final-production-entry",
        ...d,
        timestamp: new Date().toISOString(),
      };
      try {
        (await window.electronAPI.saveRecord(se, "final-production-entry"))
          .success
          ? (U.success("Bundle Entry Saved!"),
            setTimeout(() => window.location.reload(), 1500))
          : U.error("Failed to save");
      } catch (ae) {
        (console.error(ae), U.error("Error saving record"));
      }
    };
  return l.jsxs("div", {
    className: "main-container",
    children: [
      l.jsx(rt, {
        items: [
          { label: "Home", path: "/" },
          { label: "Final Production Entry", path: "/final-production" },
        ],
      }),
      l.jsxs("div", {
        className: "form-container",
        children: [
          l.jsxs("div", {
            className: "form-header",
            style: {
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            },
            children: [
              l.jsxs("div", {
                children: [
                  l.jsx("h1", { children: "Final Production Entry" }),
                  l.jsx("p", {
                    children: "Create bundles from production output",
                  }),
                ],
              }),
              l.jsx("button", {
                className: "btn btn-primary",
                onClick: () => c("/category-manager"),
                style: { fontSize: "14px", padding: "8px 16px" },
                children: "+ Manage Categories",
              }),
            ],
          }),
          l.jsx("div", {
            className: "form-section",
            children: l.jsxs("div", {
              className: "press-operations-table",
              children: [
                l.jsxs("div", {
                  className: "table-row",
                  children: [
                    l.jsxs("div", {
                      className: "table-cell",
                      style: { gridColumn: "span 2" },
                      children: [
                        l.jsx("label", { children: "Bundle Number" }),
                        l.jsx("input", {
                          type: "text",
                          className: "form-input",
                          disabled: !0,
                          value: d.bundleSerialNumber,
                        }),
                      ],
                    }),
                    l.jsxs("div", {
                      className: "table-cell",
                      style: { gridColumn: "span 4" },
                      children: [
                        l.jsx("label", { children: "Category" }),
                        l.jsxs("select", {
                          className: "form-input",
                          value: d.category,
                          onChange: (V) =>
                            h((se) => ({ ...se, category: V.target.value })),
                          children: [
                            l.jsx("option", {
                              value: "",
                              children: "Select Category",
                            }),
                            u.map((V) =>
                              l.jsx(
                                "option",
                                { value: V.name, children: V.name },
                                V.id || V.timestamp,
                              ),
                            ),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                l.jsxs("div", {
                  className: "table-row",
                  children: [
                    l.jsxs("div", {
                      className: "table-cell",
                      style: { gridColumn: "span 3" },
                      children: [
                        l.jsx("label", { children: "Die Number" }),
                        l.jsxs("select", {
                          className: "form-input",
                          value: d.dieNo,
                          onChange: M,
                          children: [
                            l.jsx("option", {
                              value: "",
                              children: "Select Die",
                            }),
                            p.map((V) =>
                              l.jsx("option", { value: V, children: V }, V),
                            ),
                          ],
                        }),
                      ],
                    }),
                    l.jsxs("div", {
                      className: "table-cell",
                      style: { gridColumn: "span 3" },
                      children: [
                        l.jsx("label", { children: "Cut Length" }),
                        l.jsxs("select", {
                          className: "form-input",
                          value: d.cutLength,
                          onChange: $,
                          disabled: !d.dieNo,
                          children: [
                            l.jsx("option", {
                              value: "",
                              children: "Select Length",
                            }),
                            K.map((V, se) =>
                              l.jsx("option", { value: V, children: V }, se),
                            ),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                l.jsxs("div", {
                  className: "table-row",
                  children: [
                    l.jsxs("div", {
                      className: "table-cell",
                      style: { gridColumn: "span 2" },
                      children: [
                        l.jsx("label", { children: "Weight (kg)" }),
                        l.jsx("input", {
                          type: "number",
                          className: "form-input orange-input",
                          value: d.weight,
                          onChange: (V) => _("weight", V.target.value),
                          placeholder: "0.00",
                          disabled: !d.cutLength,
                        }),
                        l.jsxs("small", {
                          style: {
                            color: "#666",
                            fontSize: "10px",
                            display: "block",
                            marginTop: "2px",
                          },
                          children: ["Available: ", z.toFixed(2), " kg"],
                        }),
                      ],
                    }),
                    l.jsxs("div", {
                      className: "table-cell",
                      style: { gridColumn: "span 2" },
                      children: [
                        l.jsx("label", { children: "PCS (Nos)" }),
                        l.jsx("input", {
                          type: "number",
                          className: "form-input",
                          value: d.pcs,
                          onChange: (V) => _("pcs", V.target.value),
                          placeholder: "0",
                        }),
                      ],
                    }),
                    l.jsxs("div", {
                      className: "table-cell",
                      style: { gridColumn: "span 2" },
                      children: [
                        l.jsx("label", { children: "Average (kg/pc)" }),
                        l.jsx("input", {
                          type: "text",
                          className: "form-input",
                          disabled: !0,
                          value: d.average,
                          placeholder: "Auto-calculated",
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          }),
          l.jsxs("div", {
            className: "form-actions",
            children: [
              l.jsx("button", {
                className: "btn btn-primary",
                onClick: P,
                children: "Save Bundle",
              }),
              l.jsx("button", {
                className: "btn btn-secondary",
                onClick: () => c("/"),
                children: "Cancel",
              }),
            ],
          }),
        ],
      }),
      b.length > 0 &&
        l.jsxs("div", {
          className: "form-container",
          style: { marginTop: "30px" },
          children: [
            l.jsx("div", {
              className: "section-header",
              children: l.jsx("h2", { children: "Entry History" }),
            }),
            l.jsxs("div", {
              className: "press-operations-table",
              children: [
                l.jsx("div", {
                  className: "excel-header",
                  children: l.jsxs("div", {
                    className: "excel-header-row",
                    style: {
                      backgroundColor: "#2c3e50",
                      color: "white",
                      fontWeight: "bold",
                      textAlign: "center",
                      padding: "12px 0",
                    },
                    children: [
                      l.jsx("div", {
                        className: "excel-header-cell",
                        style: { flex: 1.5 },
                        children: "Bundle Number",
                      }),
                      l.jsx("div", {
                        className: "excel-header-cell",
                        style: { flex: 1 },
                        children: "Category",
                      }),
                      l.jsx("div", {
                        className: "excel-header-cell",
                        style: { flex: 1 },
                        children: "Die Number",
                      }),
                      l.jsx("div", {
                        className: "excel-header-cell",
                        style: { flex: 1 },
                        children: "Cut Length",
                      }),
                      l.jsx("div", {
                        className: "excel-header-cell",
                        style: { flex: 1 },
                        children: "Weight (kg)",
                      }),
                      l.jsx("div", {
                        className: "excel-header-cell",
                        style: { flex: 1 },
                        children: "PCS",
                      }),
                      l.jsx("div", {
                        className: "excel-header-cell",
                        style: { flex: 1 },
                        children: "Average",
                      }),
                    ],
                  }),
                }),
                b.map((V, se) =>
                  l.jsxs(
                    "div",
                    {
                      className: "table-row",
                      style: {
                        display: "flex",
                        borderBottom: "1px solid #eee",
                      },
                      children: [
                        l.jsx("div", {
                          style: { padding: "10px", flex: 1.5 },
                          children: V.bundleSerialNumber,
                        }),
                        l.jsx("div", {
                          style: { padding: "10px", flex: 1 },
                          children: V.category,
                        }),
                        l.jsx("div", {
                          style: { padding: "10px", flex: 1 },
                          children: V.dieNo,
                        }),
                        l.jsx("div", {
                          style: { padding: "10px", flex: 1 },
                          children: V.cutLength,
                        }),
                        l.jsx("div", {
                          style: { padding: "10px", flex: 1 },
                          children: V.weight,
                        }),
                        l.jsx("div", {
                          style: { padding: "10px", flex: 1 },
                          children: V.pcs,
                        }),
                        l.jsx("div", {
                          style: { padding: "10px", flex: 1 },
                          children: V.average,
                        }),
                      ],
                    },
                    V.id || se,
                  ),
                ),
              ],
            }),
          ],
        }),
      l.jsx(Xe, {}),
    ],
  });
}
function Ay() {
  const c = nt(),
    d = oa(),
    [h, u] = S.useState([]),
    [y, b] = S.useState(!0),
    [j, L] = S.useState(null),
    [o, p] = S.useState(""),
    [T, K] = S.useState("all"),
    [F, z] = S.useState(null),
    [k, D] = S.useState(!1),
    [G, M] = S.useState(""),
    [$, _] = S.useState(!1),
    [P, V] = S.useState([]),
    [se, ae] = S.useState("all"),
    [ne, ce] = S.useState(""),
    [me, he] = S.useState(!1),
    [de, ye] = S.useState(1),
    [oe] = S.useState(10);
  S.useEffect(() => {
    (J(), H(), le());
    const ue = new URLSearchParams(d.search).get("filter");
    ue && ae(ue);
  }, [d.search]);
  const J = async () => {
      try {
        b(!0);
        const C = await window.electronAPI.loadRecords();
        C.success
          ? u(C.records)
          : (L(C.error), U.error("Failed to load records: " + C.error));
      } catch {
        (L("Failed to load records"), U.error("Failed to load records"));
      } finally {
        b(!1);
      }
    },
    H = async () => {
      try {
        const C = await window.electronAPI.getCategories();
        C.success && V(C.categories);
      } catch {}
    },
    le = async () => {
      try {
        const C = await window.electronAPI.getDataDirectory();
        ce(C.directoryPath);
      } catch {}
    },
    ie = (C) => {
      (z(C), D(!0), M(""), _(!1));
    },
    R = async () => {
      try {
        const C = await window.electronAPI.getSettings();
        if (!C.success) {
          U.error("Failed to load settings: " + C.error);
          return;
        }
        const ue = C.settings.deletePassword || "admin123";
        if (G !== ue) {
          (U.error("❌ Incorrect password. Please try again."), M(""));
          return;
        }
        const we = await window.electronAPI.deleteRecord(F.id, F.category);
        we.success
          ? (u((ot) => ot.filter((ua) => ua.id !== F.id)),
            D(!1),
            z(null),
            M(""),
            _(!1),
            U.success("✅ Record deleted successfully!"))
          : U.error("❌ Failed to delete record: " + we.error);
      } catch {
        U.error("❌ Error deleting record");
      }
    },
    r = async () => {
      try {
        const C = await window.electronAPI.exportToCSV(h);
        C.success
          ? U.success(`✅ Records exported to CSV successfully!
File saved at: ${C.filePath}`)
          : U.error("❌ Failed to export CSV: " + C.error);
      } catch {
        U.error("❌ Error exporting CSV");
      }
    },
    f = async () => {
      try {
        const C = await window.electronAPI.exportToExcel(h);
        C.success
          ? U.success(`✅ Records exported to Excel successfully!
File saved at: ${C.filePath}`)
          : U.error("❌ Failed to export Excel: " + C.error);
      } catch {
        U.error("❌ Error exporting Excel");
      }
    },
    g = h.filter((C) => {
      const ue =
          C.batchNumber?.toLowerCase().includes(o.toLowerCase()) ||
          C.rejectionSerialNumber?.toLowerCase().includes(o.toLowerCase()) ||
          C.captiveSerialNumber?.toLowerCase().includes(o.toLowerCase()) ||
          C.timestamp?.includes(o) ||
          C.fuelOil?.includes(o),
        we =
          T === "all" ||
          C.type === "final-rejection-qc" ||
          C.type === "captive-production-750mt" ||
          C.type === "captive-production-1100mt" ||
          (T === "127" && C.batchNumber?.includes("127")) ||
          (T === "114" && C.batchNumber?.includes("114")),
        ot = se === "all" || C.category === se;
      return ue && we && ot;
    }),
    x = de * oe,
    N = x - oe,
    w = g.slice(N, x),
    A = Math.ceil(g.length / oe);
  S.useEffect(() => {
    ye(1);
  }, [o, T, se]);
  const Z = (C) => {
      ye(C);
    },
    X = (C) => new Date(C).toLocaleString();
  return y
    ? l.jsxs("div", {
        className: "main-container",
        children: [
          l.jsxs("div", {
            className: "header-nav",
            children: [
              l.jsx("h1", { children: "Records Manager" }),
              l.jsx("button", {
                onClick: () => c("/"),
                className: "back-btn",
                children: "← Back to Home",
              }),
            ],
          }),
          l.jsx("div", {
            className: "content",
            children: l.jsx("div", {
              className: "loading",
              children: "Loading records...",
            }),
          }),
          l.jsx(Xe, {}),
        ],
      })
    : l.jsxs("div", {
        className: "main-container",
        children: [
          l.jsx(rt, { currentPage: "Records Manager" }),
          l.jsxs("div", {
            className: "content",
            children: [
              l.jsxs("div", {
                className: "controls-section",
                children: [
                  l.jsxs("div", {
                    className: "search-filter",
                    children: [
                      l.jsx("input", {
                        type: "text",
                        placeholder:
                          "Search by batch number, date, or fuel oil...",
                        value: o,
                        onChange: (C) => p(C.target.value),
                        className: "search-input",
                      }),
                      l.jsxs("select", {
                        value: T,
                        onChange: (C) => K(C.target.value),
                        className: "filter-select",
                        children: [
                          l.jsx("option", {
                            value: "all",
                            children: "All Records",
                          }),
                          l.jsx("option", {
                            value: "127",
                            children: "Ø127 Records",
                          }),
                          l.jsx("option", {
                            value: "114",
                            children: "Ø114 Records",
                          }),
                        ],
                      }),
                      l.jsxs("select", {
                        value: se,
                        onChange: (C) => ae(C.target.value),
                        className: "filter-select",
                        children: [
                          l.jsx("option", {
                            value: "all",
                            children: "All Categories",
                          }),
                          P.map((C) =>
                            l.jsxs(
                              "option",
                              {
                                value: C.name,
                                children: [
                                  C.displayName,
                                  " (",
                                  C.recordCount,
                                  ")",
                                ],
                              },
                              C.name,
                            ),
                          ),
                        ],
                      }),
                    ],
                  }),
                  l.jsxs("div", {
                    className: "export-buttons",
                    children: [
                      l.jsx("button", {
                        onClick: r,
                        className: "btn btn-secondary",
                        children: "📊 Export to CSV",
                      }),
                      l.jsx("button", {
                        onClick: f,
                        className: "btn btn-secondary",
                        children: "📈 Export to Excel",
                      }),
                      l.jsx("button", {
                        onClick: J,
                        className: "btn btn-primary",
                        children: "🔄 Refresh",
                      }),
                      !1,
                    ],
                  }),
                ],
              }),
              l.jsxs("div", {
                className: "records-count",
                children: [
                  "Showing ",
                  N + 1,
                  "-",
                  Math.min(x, g.length),
                  " of ",
                  g.length,
                  " records (Page ",
                  de,
                  " of ",
                  A,
                  ")",
                ],
              }),
              l.jsx("div", {
                className: "records-table-container",
                children: l.jsxs("table", {
                  className: "records-table",
                  children: [
                    l.jsx("thead", {
                      children: l.jsxs("tr", {
                        children: [
                          l.jsx("th", { children: "Serial/Batch" }),
                          l.jsx("th", { children: "Category" }),
                          l.jsx("th", { children: "Date" }),
                          l.jsx("th", { children: "Details" }),
                          l.jsx("th", { children: "Total Weight" }),
                          l.jsx("th", { children: "Recovery" }),
                          l.jsx("th", { children: "Actions" }),
                        ],
                      }),
                    }),
                    l.jsx("tbody", {
                      children:
                        w.length === 0
                          ? l.jsx("tr", {
                              children: l.jsx("td", {
                                colSpan: "7",
                                className: "no-records",
                                children:
                                  h.length === 0
                                    ? "No records found. Create your first record!"
                                    : "No records match your search criteria.",
                              }),
                            })
                          : w.map((C) =>
                              l.jsxs(
                                "tr",
                                {
                                  children: [
                                    l.jsx("td", {
                                      children:
                                        C.type === "captive-production-750mt"
                                          ? C.captiveSerialNumber || "-"
                                          : C.type === "final-rejection-qc"
                                            ? C.rejectionSerialNumber || "-"
                                            : C.batchNumber || "-",
                                    }),
                                    l.jsx("td", {
                                      children: C.category
                                        ? C.category
                                            .replace(/-/g, " ")
                                            .replace(/\b\w/g, (ue) =>
                                              ue.toUpperCase(),
                                            )
                                        : "-",
                                    }),
                                    l.jsx("td", { children: X(C.timestamp) }),
                                    l.jsx("td", {
                                      children:
                                        C.type === "captive-production-750mt"
                                          ? C.shift || "-"
                                          : C.type === "final-rejection-qc"
                                            ? `Rej: ${C.totalRejectedPieces || 0}`
                                            : C.fuelOil || "-",
                                    }),
                                    l.jsx("td", {
                                      children:
                                        C.type === "captive-production-750mt"
                                          ? C.totals?.totalMultiLogWeight
                                            ? `${C.totals.totalMultiLogWeight} kg`
                                            : "-"
                                          : C.type === "final-rejection-qc"
                                            ? "-"
                                            : C.totalLogWeight
                                              ? `${C.totalLogWeight} kg`
                                              : "-",
                                    }),
                                    l.jsx("td", {
                                      children:
                                        C.type === "captive-production-750mt"
                                          ? C.totals?.averageRecovery
                                            ? `${C.totals.averageRecovery}%`
                                            : "-"
                                          : C.type === "final-rejection-qc"
                                            ? `Rem: ${C.totalRemainingPieces || 0}`
                                            : C.aluminiumRecovery
                                              ? `${C.aluminiumRecovery}%`
                                              : "-",
                                    }),
                                    l.jsxs("td", {
                                      className: "actions",
                                      children: [
                                        l.jsx("button", {
                                          onClick: () =>
                                            c(
                                              `/view-record/${encodeURIComponent(C.id)}`,
                                            ),
                                          className: "btn btn-small btn-info",
                                          title: "View record details",
                                          children: "👁️ View",
                                        }),
                                        l.jsx("button", {
                                          onClick: () => ie(C),
                                          className: "btn btn-small btn-danger",
                                          title: "Delete record",
                                          children: "🗑️ Delete",
                                        }),
                                      ],
                                    }),
                                  ],
                                },
                                C.id,
                              ),
                            ),
                    }),
                  ],
                }),
              }),
              A > 1 &&
                l.jsxs("div", {
                  className: "pagination",
                  children: [
                    l.jsx("button", {
                      onClick: () => Z(de - 1),
                      disabled: de === 1,
                      className: "btn btn-secondary pagination-btn",
                      children: "← Previous",
                    }),
                    l.jsx("div", {
                      className: "page-numbers",
                      children: Array.from(
                        { length: A },
                        (C, ue) => ue + 1,
                      ).map((C) =>
                        l.jsx(
                          "button",
                          {
                            onClick: () => Z(C),
                            className: `btn pagination-btn ${de === C ? "btn-primary" : "btn-secondary"}`,
                            children: C,
                          },
                          C,
                        ),
                      ),
                    }),
                    l.jsx("button", {
                      onClick: () => Z(de + 1),
                      disabled: de === A,
                      className: "btn btn-secondary pagination-btn",
                      children: "Next →",
                    }),
                  ],
                }),
              k &&
                F &&
                l.jsx(Ly, {
                  record: F,
                  password: G,
                  showPassword: $,
                  onPasswordChange: M,
                  onShowPasswordChange: _,
                  onConfirm: R,
                  onCancel: () => {
                    (D(!1), z(null), M(""), _(!1));
                  },
                }),
              me && l.jsx(My, { dataDirectory: ne, onClose: () => he(!1) }),
            ],
          }),
          l.jsx(Xe, {
            position: "top-right",
            autoClose: 5e3,
            hideProgressBar: !1,
            newestOnTop: !1,
            closeOnClick: !0,
            rtl: !1,
            pauseOnFocusLoss: !0,
            draggable: !0,
            pauseOnHover: !0,
            theme: "light",
          }),
        ],
      });
}
function Ly({
  record: c,
  password: d,
  showPassword: h,
  onPasswordChange: u,
  onShowPasswordChange: y,
  onConfirm: b,
  onCancel: j,
}) {
  return l.jsx("div", {
    className: "modal-overlay",
    children: l.jsxs("div", {
      className: "modal delete-modal",
      children: [
        l.jsxs("div", {
          className: "modal-header",
          children: [
            l.jsx("h2", { children: "🗑️ Delete Record" }),
            l.jsx("button", {
              onClick: j,
              className: "modal-close",
              children: "×",
            }),
          ],
        }),
        l.jsxs("div", {
          className: "modal-body",
          children: [
            l.jsxs("div", {
              className: "delete-warning",
              children: [
                l.jsx("div", { className: "warning-icon", children: "⚠️" }),
                l.jsx("p", {
                  children: l.jsx("strong", {
                    children: "Are you sure you want to delete this record?",
                  }),
                }),
                l.jsx("p", { children: "This action cannot be undone." }),
              ],
            }),
            l.jsxs("div", {
              className: "record-details",
              children: [
                l.jsxs("p", {
                  children: [
                    l.jsx("strong", { children: "Batch Number:" }),
                    " ",
                    c.batchNumber,
                  ],
                }),
                l.jsxs("p", {
                  children: [
                    l.jsx("strong", { children: "Date:" }),
                    " ",
                    new Date(c.timestamp).toLocaleString(),
                  ],
                }),
                l.jsxs("p", {
                  children: [
                    l.jsx("strong", { children: "Category:" }),
                    " ",
                    c.category
                      ? c.category
                          .replace(/-/g, " ")
                          .replace(/\b\w/g, (L) => L.toUpperCase())
                      : "-",
                  ],
                }),
              ],
            }),
            l.jsxs("div", {
              className: "password-section",
              children: [
                l.jsx("label", {
                  htmlFor: "delete-password",
                  children: "Enter Delete Password:",
                }),
                l.jsxs("div", {
                  className: "password-input-container",
                  children: [
                    l.jsx("input", {
                      id: "delete-password",
                      type: h ? "text" : "password",
                      value: d,
                      onChange: (L) => u(L.target.value),
                      placeholder: "Enter password to confirm deletion",
                      className: "form-input",
                      autoFocus: !0,
                    }),
                    l.jsx("button", {
                      type: "button",
                      onClick: () => y(!h),
                      className: "password-toggle-btn",
                      title: h ? "Hide password" : "Show password",
                      children: h ? "👁️" : "👁️‍🗨️",
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        l.jsxs("div", {
          className: "modal-footer",
          children: [
            l.jsx("button", {
              onClick: j,
              className: "btn btn-secondary",
              children: "Cancel",
            }),
            l.jsx("button", {
              onClick: b,
              className: "btn btn-danger",
              disabled: !d.trim(),
              children: "Delete Record",
            }),
          ],
        }),
      ],
    }),
  });
}
function My({ dataDirectory: c, onClose: d }) {
  const h = async () => {
    try {
      (await window.electronAPI.copyToClipboard(c)).success
        ? U.success("✅ Data path copied to clipboard!")
        : U.error("❌ Failed to copy path to clipboard");
    } catch {
      U.error("❌ Error copying path to clipboard");
    }
  };
  return l.jsx("div", {
    className: "modal-overlay",
    children: l.jsxs("div", {
      className: "modal data-path-modal",
      children: [
        l.jsxs("div", {
          className: "modal-header",
          children: [
            l.jsx("h2", { children: "📁 Data Storage Location" }),
            l.jsx("button", {
              onClick: d,
              className: "modal-close",
              children: "×",
            }),
          ],
        }),
        l.jsx("div", {
          className: "modal-body",
          children: l.jsxs("div", {
            className: "data-path-info",
            children: [
              l.jsx("p", {
                children: l.jsx("strong", {
                  children: "Your data is stored in the following directory:",
                }),
              }),
              l.jsx("div", {
                className: "path-display",
                children: l.jsx("code", { children: c }),
              }),
              l.jsx("p", {
                className: "path-instructions",
                children:
                  "You can copy this path and paste it in File Explorer to view your saved files. The directory contains separate folders for each category of records.",
              }),
            ],
          }),
        }),
        l.jsxs("div", {
          className: "modal-footer",
          children: [
            l.jsx("button", {
              onClick: d,
              className: "btn btn-secondary",
              children: "Close",
            }),
            l.jsx("button", {
              onClick: h,
              className: "btn btn-primary",
              children: "📋 Copy Path",
            }),
          ],
        }),
      ],
    }),
  });
}
function Dy() {
  const c = nt(),
    [d, h] = S.useState({
      deletePassword: "",
      autoBackup: !1,
      backupInterval: 7,
      backupLocation: "",
      batchInfo: {
        "quick-entry-127": {
          diameter: 127,
          perFeetWeight: 10.42,
          perInchWeight: 0.87,
        },
        "quick-entry-114": {
          diameter: 114,
          perFeetWeight: 8.4,
          perInchWeight: 0.7,
        },
        "full-entry-114": {
          diameter: 114,
          perFeetWeight: 8.4,
          perInchWeight: 0.7,
        },
        "full-entry-127": {
          diameter: 127,
          perFeetWeight: 10.42,
          perInchWeight: 0.87,
        },
      },
    }),
    [u, y] = S.useState(!0),
    [b, j] = S.useState(!1),
    [L, o] = S.useState(!1),
    [p, T] = S.useState(!1),
    [K, F] = S.useState(!1),
    [z, k] = S.useState(""),
    [D, G] = S.useState({}),
    [M, $] = S.useState(""),
    [_, P] = S.useState("");
  S.useEffect(() => {
    V();
  }, []);
  const V = async () => {
      try {
        y(!0);
        const J = await window.electronAPI.getSettings();
        if (J.success) {
          const H = {
            ...J.settings,
            batchInfo: J.settings.batchInfo || {
              "quick-entry-127": {
                diameter: 127,
                perFeetWeight: 10.42,
                perInchWeight: 0.87,
              },
              "quick-entry-114": {
                diameter: 114,
                perFeetWeight: 8.4,
                perInchWeight: 0.7,
              },
              "full-entry-114": {
                diameter: 114,
                perFeetWeight: 8.4,
                perInchWeight: 0.7,
              },
              "full-entry-127": {
                diameter: 127,
                perFeetWeight: 10.42,
                perInchWeight: 0.87,
              },
            },
          };
          h(H);
        } else U.error("Failed to load settings: " + J.error);
      } catch (J) {
        (U.error("Error loading settings"),
          console.error("Error loading settings:", J));
      } finally {
        y(!1);
      }
    },
    se = async () => {
      try {
        j(!0);
        const J = await window.electronAPI.saveSettings(d);
        J.success
          ? U.success("✅ Settings saved successfully!")
          : U.error("❌ Failed to save settings: " + J.error);
      } catch (J) {
        (U.error("❌ Error saving settings"),
          console.error("Error saving settings:", J));
      } finally {
        j(!1);
      }
    },
    ae = (J, H) => {
      h((le) => ({ ...le, [J]: H }));
    },
    ne = (J) => {
      (k(J), G(d.batchInfo[J]), $(""), P(""), F(!0));
    },
    ce = (J, H) => {
      G((le) => ({ ...le, [J]: H }));
    },
    me = async () => {
      if (!M) {
        P("Password is required");
        return;
      }
      try {
        const J = await window.electronAPI.updateBatchInfo({ [z]: D }, M);
        J.success
          ? (h((H) => ({ ...H, batchInfo: J.settings.batchInfo })),
            F(!1),
            U.success("✅ Batch information updated successfully!"))
          : P(J.error);
      } catch (J) {
        (P("Error updating batch information"),
          console.error("Error updating batch info:", J));
      }
    },
    he = () => {
      (F(!1), k(""), G({}), $(""), P(""));
    },
    de = async () => {
      try {
        const J = await window.electronAPI.selectBackupDirectory();
        J.success
          ? (h((H) => ({ ...H, backupLocation: J.directoryPath })),
            U.success("✅ Backup location selected: " + J.directoryPath))
          : U.error("❌ " + J.error);
      } catch (J) {
        (U.error("❌ Error selecting backup location"),
          console.error("Error selecting backup location:", J));
      }
    },
    ye = async () => {
      if (!d.backupLocation) {
        U.error("❌ Please select a backup location first");
        return;
      }
      try {
        o(!0);
        const J = await window.electronAPI.createBackup(d.backupLocation);
        J.success
          ? U.success(`✅ Backup created successfully!

Location: ${J.backupPath}
Records: ${J.totalRecords}
Time: ${new Date(J.timestamp).toLocaleString()}`)
          : U.error("❌ " + J.error);
      } catch (J) {
        (U.error("❌ Error creating backup"),
          console.error("Error creating backup:", J));
      } finally {
        o(!1);
      }
    },
    oe = async () => {
      try {
        T(!0);
        const J = await window.electronAPI.selectBackupDirectory();
        if (J.success) {
          const H = await window.electronAPI.restoreBackup(J.directoryPath);
          H.success
            ? (U.success(`✅ Backup restored successfully!

Backup from: ${new Date(H.backupInfo.timestamp).toLocaleString()}
Records: ${H.backupInfo.totalRecords}
Current data backed up to: ${H.currentBackupPath}`),
              await V())
            : U.error("❌ " + H.error);
        } else U.error("❌ " + J.error);
      } catch (J) {
        (U.error("❌ Error restoring backup"),
          console.error("Error restoring backup:", J));
      } finally {
        T(!1);
      }
    };
  return u
    ? l.jsxs("div", {
        className: "main-container",
        children: [
          l.jsx(rt, { currentPage: "Settings" }),
          l.jsx("div", {
            className: "content",
            children: l.jsx("div", {
              className: "loading",
              children: "Loading settings...",
            }),
          }),
          l.jsx(Xe, {}),
        ],
      })
    : l.jsxs("div", {
        className: "main-container",
        children: [
          l.jsx(rt, { currentPage: "Settings" }),
          l.jsxs("div", {
            className: "content",
            children: [
              l.jsx("div", {
                className: "section-title",
                children: "Application Settings",
              }),
              l.jsxs("div", {
                className: "form-section",
                children: [
                  l.jsx("div", {
                    className: "section-subtitle",
                    children: "🔒 Security Settings",
                  }),
                  l.jsxs("div", {
                    className: "form-grid",
                    children: [
                      l.jsx("div", {
                        className: "form-label",
                        children: "Delete Password",
                      }),
                      l.jsx("input", {
                        type: "password",
                        className: "form-input",
                        placeholder: "Enter password for deleting records",
                        value: d.deletePassword,
                        onChange: (J) => ae("deletePassword", J.target.value),
                      }),
                      l.jsx("div", {
                        className: "form-unit",
                        children: "Required to delete records",
                      }),
                    ],
                  }),
                  l.jsxs("div", {
                    className: "form-note",
                    children: [
                      l.jsx("strong", { children: "Note:" }),
                      " This password is required to delete any records from the system. Keep it secure and remember it, as there's no way to recover deleted records.",
                    ],
                  }),
                ],
              }),
              l.jsxs("div", {
                className: "form-section",
                children: [
                  l.jsx("div", {
                    className: "section-subtitle",
                    children: "💾 Backup & Restore",
                  }),
                  l.jsxs("div", {
                    className: "form-grid",
                    children: [
                      l.jsx("div", {
                        className: "form-label",
                        children: "Backup Location",
                      }),
                      l.jsx("input", {
                        type: "text",
                        className: "form-input",
                        placeholder: "Select backup location (D:, E:, etc.)",
                        value: d.backupLocation,
                        readOnly: !0,
                      }),
                      l.jsx("button", {
                        className: "btn btn-secondary",
                        onClick: de,
                        children: "📁 Select Location",
                      }),
                    ],
                  }),
                  l.jsxs("div", {
                    className: "form-note",
                    children: [
                      l.jsx("strong", { children: "Important:" }),
                      " Backup location cannot be on C drive. Please select a different drive (D:, E:, etc.) for data safety.",
                    ],
                  }),
                  l.jsxs("div", {
                    className: "form-grid",
                    children: [
                      l.jsx("div", {
                        className: "form-label",
                        children: "Auto Backup",
                      }),
                      l.jsxs("div", {
                        className: "checkbox-container",
                        children: [
                          l.jsx("input", {
                            type: "checkbox",
                            id: "autoBackup",
                            checked: d.autoBackup,
                            onChange: (J) => ae("autoBackup", J.target.checked),
                            className: "checkbox-input",
                          }),
                          l.jsx("label", {
                            htmlFor: "autoBackup",
                            className: "checkbox-label",
                            children: "Enable automatic backups",
                          }),
                        ],
                      }),
                      l.jsx("div", { className: "form-unit" }),
                    ],
                  }),
                  l.jsxs("div", {
                    className: "form-grid",
                    children: [
                      l.jsx("div", {
                        className: "form-label",
                        children: "Backup Interval",
                      }),
                      l.jsxs("select", {
                        className: "form-input",
                        value: d.backupInterval,
                        onChange: (J) =>
                          ae("backupInterval", parseInt(J.target.value)),
                        disabled: !d.autoBackup,
                        children: [
                          l.jsx("option", { value: 1, children: "Daily" }),
                          l.jsx("option", { value: 7, children: "Weekly" }),
                          l.jsx("option", { value: 30, children: "Monthly" }),
                        ],
                      }),
                      l.jsx("div", {
                        className: "form-unit",
                        children: "days",
                      }),
                    ],
                  }),
                  l.jsxs("div", {
                    className: "backup-actions",
                    children: [
                      l.jsx("button", {
                        className: "btn btn-primary",
                        onClick: ye,
                        disabled: L || !d.backupLocation,
                        children: L
                          ? "Creating Backup..."
                          : "💾 Create Backup Now",
                      }),
                      l.jsx("button", {
                        className: "btn btn-warning",
                        onClick: oe,
                        disabled: p,
                        children: p ? "Restoring..." : "🔄 Restore from Backup",
                      }),
                    ],
                  }),
                  l.jsxs("div", {
                    className: "form-note",
                    children: [
                      l.jsx("strong", { children: "Backup Info:" }),
                      " Creates a complete backup of all records and settings. Restore will replace current data with backup data (current data will be backed up first).",
                    ],
                  }),
                ],
              }),
              l.jsxs("div", {
                className: "form-section",
                children: [
                  l.jsx("div", {
                    className: "section-subtitle",
                    children: "📏 Batch Information Settings",
                  }),
                  l.jsxs("div", {
                    className: "form-note",
                    children: [
                      l.jsx("strong", { children: "⚠️ Password Required:" }),
                      " You need the delete password to edit batch information.",
                    ],
                  }),
                  l.jsx("div", {
                    className: "batch-info-grid",
                    children: Object.entries(d.batchInfo || {}).map(([J, H]) =>
                      l.jsxs(
                        "div",
                        {
                          className: "batch-info-card",
                          children: [
                            l.jsxs("div", {
                              className: "batch-info-header",
                              children: [
                                l.jsx("h4", {
                                  children: J.replace(/-/g, " ").replace(
                                    /\b\w/g,
                                    (le) => le.toUpperCase(),
                                  ),
                                }),
                                l.jsx("button", {
                                  className: "btn btn-sm btn-primary",
                                  onClick: () => ne(J),
                                  children: "✏️ Edit",
                                }),
                              ],
                            }),
                            l.jsxs("div", {
                              className: "batch-info-content",
                              children: [
                                l.jsxs("div", {
                                  children: [
                                    l.jsx("strong", { children: "Diameter:" }),
                                    " Ø",
                                    H.diameter,
                                    " mm",
                                  ],
                                }),
                                l.jsxs("div", {
                                  children: [
                                    l.jsx("strong", {
                                      children: "Per Feet Weight:",
                                    }),
                                    " ",
                                    H.perFeetWeight,
                                    " kg",
                                  ],
                                }),
                                l.jsxs("div", {
                                  children: [
                                    l.jsx("strong", {
                                      children: "Per Inch Weight:",
                                    }),
                                    " ",
                                    H.perInchWeight,
                                    " kg",
                                  ],
                                }),
                              ],
                            }),
                          ],
                        },
                        J,
                      ),
                    ),
                  }),
                ],
              }),
              l.jsxs("div", {
                className: "form-actions",
                children: [
                  l.jsx("button", {
                    className: "btn btn-secondary",
                    onClick: () => c("/"),
                    children: "Cancel",
                  }),
                  l.jsx("button", {
                    className: "btn btn-info",
                    onClick: () => c("/backup-manager"),
                    children: "💾 Backup Manager",
                  }),
                  l.jsx("button", {
                    className: "btn btn-primary",
                    onClick: se,
                    disabled: b,
                    children: b ? "Saving..." : "Save Settings",
                  }),
                ],
              }),
              l.jsxs("div", {
                className: "info-box",
                children: [
                  l.jsx("div", { className: "info-icon", children: "ℹ️" }),
                  l.jsxs("div", {
                    className: "info-content",
                    children: [
                      l.jsx("h4", { children: "Default Delete Password" }),
                      l.jsxs("p", {
                        children: [
                          "The default delete password is ",
                          l.jsx("strong", { children: "admin123" }),
                          ". Please change it to a secure password for production use.",
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          K &&
            l.jsx("div", {
              className: "modal-overlay",
              children: l.jsxs("div", {
                className: "modal-content",
                children: [
                  l.jsxs("div", {
                    className: "modal-header",
                    children: [
                      l.jsxs("h3", {
                        children: [
                          "✏️ Edit Batch Information - ",
                          z
                            .replace(/-/g, " ")
                            .replace(/\b\w/g, (J) => J.toUpperCase()),
                        ],
                      }),
                      l.jsx("button", {
                        className: "modal-close",
                        onClick: he,
                        children: "×",
                      }),
                    ],
                  }),
                  l.jsxs("div", {
                    className: "modal-body",
                    children: [
                      l.jsxs("div", {
                        className: "form-grid",
                        children: [
                          l.jsx("div", {
                            className: "form-label",
                            children: "Diameter (mm)",
                          }),
                          l.jsx("input", {
                            type: "number",
                            className: "form-input",
                            value: D.diameter || "",
                            onChange: (J) =>
                              ce("diameter", parseFloat(J.target.value)),
                            min: "1",
                            step: "0.1",
                          }),
                          l.jsx("div", {
                            className: "form-unit",
                            children: "mm",
                          }),
                        ],
                      }),
                      l.jsxs("div", {
                        className: "form-grid",
                        children: [
                          l.jsx("div", {
                            className: "form-label",
                            children: "Per Feet Weight",
                          }),
                          l.jsx("input", {
                            type: "number",
                            className: "form-input",
                            value: D.perFeetWeight || "",
                            onChange: (J) =>
                              ce("perFeetWeight", parseFloat(J.target.value)),
                            min: "0.1",
                            step: "0.01",
                          }),
                          l.jsx("div", {
                            className: "form-unit",
                            children: "kg",
                          }),
                        ],
                      }),
                      l.jsxs("div", {
                        className: "form-grid",
                        children: [
                          l.jsx("div", {
                            className: "form-label",
                            children: "Per Inch Weight",
                          }),
                          l.jsx("input", {
                            type: "number",
                            className: "form-input",
                            value: D.perInchWeight || "",
                            onChange: (J) =>
                              ce("perInchWeight", parseFloat(J.target.value)),
                            min: "0.01",
                            step: "0.01",
                          }),
                          l.jsx("div", {
                            className: "form-unit",
                            children: "kg",
                          }),
                        ],
                      }),
                      l.jsxs("div", {
                        className: "form-grid",
                        children: [
                          l.jsx("div", {
                            className: "form-label",
                            children: "Password",
                          }),
                          l.jsx("input", {
                            type: "password",
                            className: "form-input",
                            value: M,
                            onChange: (J) => $(J.target.value),
                            placeholder: "Enter delete password",
                          }),
                          l.jsx("div", { className: "form-unit" }),
                        ],
                      }),
                      _ &&
                        l.jsxs("div", {
                          className: "error-message",
                          children: ["❌ ", _],
                        }),
                    ],
                  }),
                  l.jsxs("div", {
                    className: "modal-actions",
                    children: [
                      l.jsx("button", {
                        className: "btn btn-secondary",
                        onClick: he,
                        children: "Cancel",
                      }),
                      l.jsx("button", {
                        className: "btn btn-primary",
                        onClick: me,
                        children: "Save Changes",
                      }),
                    ],
                  }),
                ],
              }),
            }),
          l.jsx(Xe, {
            position: "top-right",
            autoClose: 5e3,
            hideProgressBar: !1,
            newestOnTop: !1,
            closeOnClick: !0,
            rtl: !1,
            pauseOnFocusLoss: !0,
            draggable: !0,
            pauseOnHover: !0,
            theme: "light",
          }),
        ],
      });
}
function ky() {
  const c = nt(),
    d = Wg(),
    { id: h } = d,
    [u, y] = S.useState(null),
    [b, j] = S.useState(!0),
    [L, o] = S.useState(null);
  S.useEffect(() => {
    h ? p() : (o("No record ID provided"), j(!1));
  }, [h, d]);
  const p = async () => {
      try {
        (j(!0), o(null));
        const D = new Promise(($, _) =>
            setTimeout(() => _(new Error("Loading timeout")), 1e4),
          ),
          G = window.electronAPI.loadRecords(),
          M = await Promise.race([G, D]);
        if (M.success) {
          const $ = decodeURIComponent(h);
          let _ = M.records.find((P) => P.id === h);
          (_ || (_ = M.records.find((P) => P.id === $)),
            _ ||
              (_ = M.records.find(
                (P) =>
                  P.captiveSerialNumber === h ||
                  P.batchNumber === h ||
                  P.rejectionSerialNumber === h ||
                  P.captiveSerialNumber === $ ||
                  P.batchNumber === $ ||
                  P.rejectionSerialNumber === $,
              )),
            _ ||
              (_ = M.records.find(
                (P) =>
                  (P.captiveSerialNumber &&
                    P.captiveSerialNumber.includes(h)) ||
                  (P.batchNumber && P.batchNumber.includes(h)) ||
                  (P.rejectionSerialNumber &&
                    P.rejectionSerialNumber.includes(h)) ||
                  (P.id && P.id.includes(h)),
              )),
            _
              ? (_.id ||
                  (_.id =
                    _.captiveSerialNumber ||
                    _.batchNumber ||
                    `record_${Date.now()}`),
                y(_))
              : (o("Record not found"), U.error("Record not found")));
        } else (o(M.error), U.error("Failed to load record: " + M.error));
      } catch {
        (o("Failed to load record"), U.error("Failed to load record"));
      } finally {
        j(!1);
      }
    },
    T = (D) => new Date(D).toLocaleString(),
    K = (D) =>
      D ? D.replace(/-/g, " ").replace(/\b\w/g, (G) => G.toUpperCase()) : "-";
  if (b)
    return l.jsxs("div", {
      className: "main-container",
      children: [
        l.jsxs("div", {
          className: "header-nav",
          children: [
            l.jsx("h1", { children: "View Record" }),
            l.jsx("button", {
              onClick: () => c("/records"),
              className: "back-btn",
              children: "← Back to Records",
            }),
          ],
        }),
        l.jsx("div", {
          className: "content",
          children: l.jsx("div", {
            className: "loading",
            children: "Loading record...",
          }),
        }),
        l.jsx(Xe, {}),
      ],
    });
  if (L || !u)
    return l.jsxs("div", {
      className: "main-container",
      children: [
        l.jsxs("div", {
          className: "header-nav",
          children: [
            l.jsx("h1", { children: "View Record" }),
            l.jsx("button", {
              onClick: () => c("/records"),
              className: "back-btn",
              children: "← Back to Records",
            }),
          ],
        }),
        l.jsx("div", {
          className: "content",
          children: l.jsxs("div", {
            className: "error-message",
            children: [
              l.jsx("div", { className: "error-icon", children: "❌" }),
              l.jsx("h3", { children: "Record Not Found" }),
              l.jsx("p", {
                children:
                  "The record you're looking for doesn't exist or has been deleted.",
              }),
              l.jsx("button", {
                onClick: () => c("/records"),
                className: "btn btn-primary",
                children: "Back to Records Manager",
              }),
            ],
          }),
        }),
        l.jsx(Xe, {}),
      ],
    });
  return l.jsxs("div", {
    className: "main-container",
    children: [
      l.jsx(rt, { currentPage: "View Record" }),
      l.jsxs("div", {
        className: "content",
        children: [
          l.jsxs("div", {
            className: "record-header",
            children: [
              l.jsxs("div", {
                className: "record-title",
                children: [
                  l.jsx("h2", {
                    children:
                      u.type === "captive-production-750mt"
                        ? `Captive Serial: ${u.captiveSerialNumber || "N/A"}`
                        : u.type === "final-rejection-qc"
                          ? `Rejection Serial: ${u.rejectionSerialNumber || "N/A"}`
                          : `Batch: ${u.batchNumber || "N/A"}`,
                  }),
                  l.jsx("span", {
                    className: "record-category",
                    children: K(u.category),
                  }),
                ],
              }),
              l.jsxs("div", {
                className: "record-meta",
                children: [
                  l.jsxs("div", {
                    className: "meta-item",
                    children: [
                      l.jsx("span", {
                        className: "meta-label",
                        children: "Created:",
                      }),
                      l.jsx("span", {
                        className: "meta-value",
                        children: T(u.timestamp),
                      }),
                    ],
                  }),
                  u.lastModified &&
                    l.jsxs("div", {
                      className: "meta-item",
                      children: [
                        l.jsx("span", {
                          className: "meta-label",
                          children: "Modified:",
                        }),
                        l.jsx("span", {
                          className: "meta-value",
                          children: T(u.lastModified),
                        }),
                      ],
                    }),
                ],
              }),
            ],
          }),
          l.jsx("div", {
            className: "record-details-grid",
            children:
              u.type === "captive-production-750mt"
                ? F()
                : u.type === "final-rejection-qc"
                  ? z()
                  : k(),
          }),
          l.jsxs("div", {
            className: "record-actions",
            children: [
              l.jsx("button", {
                onClick: () => c("/records"),
                className: "btn btn-secondary",
                children: "← Back to Records",
              }),
              l.jsx("button", {
                onClick: () => {
                  const D =
                    u.type === "captive-production-750mt"
                      ? `Captive Serial: ${u.captiveSerialNumber || "N/A"}
Shift: ${u.shift || "N/A"}
Operator: ${u.operatorName || "N/A"}
Date: ${T(u.timestamp)}
Category: ${K(u.category)}`
                      : u.type === "final-rejection-qc"
                        ? `Rejection Serial: ${u.rejectionSerialNumber || "N/A"}
Total Rejected: ${u.totalRejectedPieces || 0}
Total Remaining: ${u.totalRemainingPieces || 0}
Date: ${T(u.timestamp)}`
                        : `Batch: ${u.batchNumber || "N/A"}
Date: ${T(u.timestamp)}
Category: ${K(u.category)}`;
                  (navigator.clipboard.writeText(D),
                    U.success("Record details copied to clipboard!"));
                },
                className: "btn btn-info",
                children: "📋 Copy Details",
              }),
            ],
          }),
        ],
      }),
      l.jsx(Xe, {}),
    ],
  });
  function F() {
    return l.jsxs(l.Fragment, {
      children: [
        l.jsxs("div", {
          className: "detail-section",
          children: [
            l.jsx("h3", {
              className: "section-title",
              children: "📋 General Information",
            }),
            l.jsxs("div", {
              className: "detail-grid",
              children: [
                l.jsxs("div", {
                  className: "detail-item",
                  children: [
                    l.jsx("span", {
                      className: "detail-label",
                      children: "Captive Serial Number:",
                    }),
                    l.jsx("span", {
                      className: "detail-value",
                      children: u.captiveSerialNumber || "-",
                    }),
                  ],
                }),
                l.jsxs("div", {
                  className: "detail-item",
                  children: [
                    l.jsx("span", {
                      className: "detail-label",
                      children: "Shift:",
                    }),
                    l.jsx("span", {
                      className: "detail-value",
                      children: u.shift || "-",
                    }),
                  ],
                }),
                l.jsxs("div", {
                  className: "detail-item",
                  children: [
                    l.jsx("span", {
                      className: "detail-label",
                      children: "Operator Name:",
                    }),
                    l.jsx("span", {
                      className: "detail-value",
                      children: u.operatorName || "-",
                    }),
                  ],
                }),
                l.jsxs("div", {
                  className: "detail-item",
                  children: [
                    l.jsx("span", {
                      className: "detail-label",
                      children: "Category:",
                    }),
                    l.jsx("span", {
                      className: "detail-value",
                      children: K(u.category),
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        u.multiLogEntries &&
          u.multiLogEntries.length > 0 &&
          l.jsxs("div", {
            className: "detail-section",
            children: [
              l.jsx("h3", {
                className: "section-title",
                children: "🔥 Multi Log Heater Input",
              }),
              l.jsx("div", {
                className: "table-container",
                children: l.jsxs("table", {
                  className: "data-table",
                  children: [
                    l.jsx("thead", {
                      children: l.jsxs("tr", {
                        children: [
                          l.jsx("th", { children: "Batch Number" }),
                          l.jsx("th", { children: "Weight of Log (kg)" }),
                          l.jsx("th", { children: "No of Logs Used" }),
                          l.jsx("th", { children: "Total Weight (kg)" }),
                        ],
                      }),
                    }),
                    l.jsx("tbody", {
                      children: u.multiLogEntries.map((D, G) =>
                        l.jsxs(
                          "tr",
                          {
                            children: [
                              l.jsx("td", { children: D.batchNumber || "-" }),
                              l.jsx("td", { children: D.weightOfLog || "0" }),
                              l.jsx("td", {
                                children: D.numberOfLogsUsed || "0",
                              }),
                              l.jsx("td", { children: D.totalWeight || "0" }),
                            ],
                          },
                          G,
                        ),
                      ),
                    }),
                    u.totals &&
                      u.totals.totalMultiLogWeight &&
                      l.jsx("tfoot", {
                        children: l.jsxs("tr", {
                          children: [
                            l.jsx("td", {
                              colSpan: "3",
                              children: l.jsx("strong", { children: "Total:" }),
                            }),
                            l.jsx("td", {
                              children: l.jsxs("strong", {
                                children: [u.totals.totalMultiLogWeight, " kg"],
                              }),
                            }),
                          ],
                        }),
                      }),
                  ],
                }),
              }),
            ],
          }),
        u.pressOperations &&
          u.pressOperations.length > 0 &&
          l.jsxs("div", {
            className: "detail-section",
            children: [
              l.jsx("h3", {
                className: "section-title",
                children: "⚙️ Press Operations",
              }),
              u.pressOperations.map((D, G) =>
                l.jsxs(
                  "div",
                  {
                    className: "press-operation",
                    children: [
                      l.jsxs("h4", {
                        children: [
                          "Operation ",
                          G + 1,
                          ": ",
                          D.dieNo || "Unnamed",
                        ],
                      }),
                      l.jsxs("div", {
                        className: "detail-grid",
                        children: [
                          l.jsxs("div", {
                            className: "detail-item",
                            children: [
                              l.jsx("span", {
                                className: "detail-label",
                                children: "Start Time:",
                              }),
                              l.jsx("span", {
                                className: "detail-value",
                                children: D.timeIn || "-",
                              }),
                            ],
                          }),
                          l.jsxs("div", {
                            className: "detail-item",
                            children: [
                              l.jsx("span", {
                                className: "detail-label",
                                children: "End Time:",
                              }),
                              l.jsx("span", {
                                className: "detail-value",
                                children: D.timeOut || "-",
                              }),
                            ],
                          }),
                          l.jsxs("div", {
                            className: "detail-item",
                            children: [
                              l.jsx("span", {
                                className: "detail-label",
                                children: "Time Taken:",
                              }),
                              l.jsxs("span", {
                                className: "detail-value",
                                children: [D.timeTaken || "-", " minutes"],
                              }),
                            ],
                          }),
                          l.jsxs("div", {
                            className: "detail-item",
                            children: [
                              l.jsx("span", {
                                className: "detail-label",
                                children: "Input Size:",
                              }),
                              l.jsxs("span", {
                                className: "detail-value",
                                children: [D.inputBillet?.size || "-", " mm"],
                              }),
                            ],
                          }),
                          l.jsxs("div", {
                            className: "detail-item",
                            children: [
                              l.jsx("span", {
                                className: "detail-label",
                                children: "Input Weight/Piece:",
                              }),
                              l.jsxs("span", {
                                className: "detail-value",
                                children: [
                                  D.inputBillet?.weightPerPiece || "-",
                                  " kg",
                                ],
                              }),
                            ],
                          }),
                          l.jsxs("div", {
                            className: "detail-item",
                            children: [
                              l.jsx("span", {
                                className: "detail-label",
                                children: "Input Pieces:",
                              }),
                              l.jsx("span", {
                                className: "detail-value",
                                children: D.inputBillet?.numberOfPieces || "-",
                              }),
                            ],
                          }),
                          l.jsxs("div", {
                            className: "detail-item",
                            children: [
                              l.jsx("span", {
                                className: "detail-label",
                                children: "Input Total Weight:",
                              }),
                              l.jsxs("span", {
                                className: "detail-value",
                                children: [
                                  D.inputBillet?.totalWeight || "-",
                                  " kg",
                                ],
                              }),
                            ],
                          }),
                          l.jsxs("div", {
                            className: "detail-item",
                            children: [
                              l.jsx("span", {
                                className: "detail-label",
                                children: "Output Length/Piece:",
                              }),
                              l.jsxs("span", {
                                className: "detail-value",
                                children: [
                                  D.outputQuality?.lengthPerPiece || "-",
                                  " mm",
                                ],
                              }),
                            ],
                          }),
                          l.jsxs("div", {
                            className: "detail-item",
                            children: [
                              l.jsx("span", {
                                className: "detail-label",
                                children: "Output Weight/Piece:",
                              }),
                              l.jsxs("span", {
                                className: "detail-value",
                                children: [
                                  D.outputQuality?.weightPerPiece || "-",
                                  " kg",
                                ],
                              }),
                            ],
                          }),
                          l.jsxs("div", {
                            className: "detail-item",
                            children: [
                              l.jsx("span", {
                                className: "detail-label",
                                children: "Output Pieces:",
                              }),
                              l.jsx("span", {
                                className: "detail-value",
                                children:
                                  D.outputQuality?.numberOfPieces || "-",
                              }),
                            ],
                          }),
                          l.jsxs("div", {
                            className: "detail-item",
                            children: [
                              l.jsx("span", {
                                className: "detail-label",
                                children: "Output Total Weight:",
                              }),
                              l.jsxs("span", {
                                className: "detail-value",
                                children: [
                                  D.outputQuality?.totalWeight || "-",
                                  " kg",
                                ],
                              }),
                            ],
                          }),
                          l.jsxs("div", {
                            className: "detail-item",
                            children: [
                              l.jsx("span", {
                                className: "detail-label",
                                children: "Recovery:",
                              }),
                              l.jsxs("span", {
                                className: "detail-value",
                                children: [D.recovery || "-", "%"],
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  },
                  G,
                ),
              ),
            ],
          }),
        u.backEndWork &&
          l.jsxs("div", {
            className: "detail-section",
            children: [
              l.jsx("h3", {
                className: "section-title",
                children: "🔧 Back End Work",
              }),
              l.jsxs("div", {
                className: "detail-grid",
                children: [
                  l.jsxs("div", {
                    className: "detail-item",
                    children: [
                      l.jsx("span", {
                        className: "detail-label",
                        children: "Thickness:",
                      }),
                      l.jsx("span", {
                        className: "detail-value",
                        children: u.backEndWork.thickness || "-",
                      }),
                    ],
                  }),
                  l.jsxs("div", {
                    className: "detail-item",
                    children: [
                      l.jsx("span", {
                        className: "detail-label",
                        children: "Factor:",
                      }),
                      l.jsx("span", {
                        className: "detail-value",
                        children: u.backEndWork.factor || "-",
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        u.totals &&
          l.jsxs("div", {
            className: "detail-section",
            children: [
              l.jsx("h3", {
                className: "section-title",
                children: "📊 Totals",
              }),
              l.jsxs("div", {
                className: "detail-grid",
                children: [
                  l.jsxs("div", {
                    className: "detail-item",
                    children: [
                      l.jsx("span", {
                        className: "detail-label",
                        children: "Total Multi Log Weight:",
                      }),
                      l.jsxs("span", {
                        className: "detail-value",
                        children: [u.totals.totalMultiLogWeight || "-", " kg"],
                      }),
                    ],
                  }),
                  l.jsxs("div", {
                    className: "detail-item",
                    children: [
                      l.jsx("span", {
                        className: "detail-label",
                        children: "Total Input Weight:",
                      }),
                      l.jsxs("span", {
                        className: "detail-value",
                        children: [u.totals.totalInputWeight || "-", " kg"],
                      }),
                    ],
                  }),
                  l.jsxs("div", {
                    className: "detail-item",
                    children: [
                      l.jsx("span", {
                        className: "detail-label",
                        children: "Total Output Weight:",
                      }),
                      l.jsxs("span", {
                        className: "detail-value",
                        children: [u.totals.totalOutputWeight || "-", " kg"],
                      }),
                    ],
                  }),
                  l.jsxs("div", {
                    className: "detail-item",
                    children: [
                      l.jsx("span", {
                        className: "detail-label",
                        children: "Total Input Pieces:",
                      }),
                      l.jsx("span", {
                        className: "detail-value",
                        children: u.totals.totalInputPieces || "-",
                      }),
                    ],
                  }),
                  l.jsxs("div", {
                    className: "detail-item",
                    children: [
                      l.jsx("span", {
                        className: "detail-label",
                        children: "Average Recovery:",
                      }),
                      l.jsxs("span", {
                        className: "detail-value",
                        children: [u.totals.averageRecovery || "-", "%"],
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
  function z() {
    return l.jsxs(l.Fragment, {
      children: [
        l.jsxs("div", {
          className: "detail-section",
          children: [
            l.jsx("h3", {
              className: "section-title",
              children: "❌ Rejection Summary",
            }),
            l.jsxs("div", {
              className: "detail-grid",
              children: [
                l.jsxs("div", {
                  className: "detail-item",
                  children: [
                    l.jsx("span", {
                      className: "detail-label",
                      children: "Serial Number:",
                    }),
                    l.jsx("span", {
                      className: "detail-value",
                      children: u.rejectionSerialNumber || "-",
                    }),
                  ],
                }),
                l.jsxs("div", {
                  className: "detail-item",
                  children: [
                    l.jsx("span", {
                      className: "detail-label",
                      children: "Total Pieces from Production:",
                    }),
                    l.jsx("span", {
                      className: "detail-value",
                      children: u.totalNumberOfPieces || 0,
                    }),
                  ],
                }),
                l.jsxs("div", {
                  className: "detail-item",
                  children: [
                    l.jsx("span", {
                      className: "detail-label",
                      children: "Total Rejected Pieces:",
                    }),
                    l.jsx("span", {
                      className: "detail-value",
                      style: { color: "red", fontWeight: "bold" },
                      children: u.totalRejectedPieces || 0,
                    }),
                  ],
                }),
                l.jsxs("div", {
                  className: "detail-item",
                  children: [
                    l.jsx("span", {
                      className: "detail-label",
                      children: "Total Remaining Pieces:",
                    }),
                    l.jsx("span", {
                      className: "detail-value",
                      style: { color: "green", fontWeight: "bold" },
                      children: u.totalRemainingPieces || 0,
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        u.rejectionEntries &&
          u.rejectionEntries.length > 0 &&
          l.jsxs("div", {
            className: "detail-section",
            children: [
              l.jsx("h3", {
                className: "section-title",
                children: "📊 Rejection Details",
              }),
              l.jsx("div", {
                className: "table-responsive",
                children: l.jsxs("table", {
                  className: "detail-table",
                  children: [
                    l.jsx("thead", {
                      children: l.jsxs("tr", {
                        children: [
                          l.jsx("th", { children: "DIE No/Name" }),
                          l.jsx("th", { children: "Total PCS" }),
                          l.jsx("th", { children: "LENGTH/PCS" }),
                          l.jsx("th", { children: "Rejected PCS" }),
                          l.jsx("th", { children: "Remaining" }),
                        ],
                      }),
                    }),
                    l.jsx("tbody", {
                      children: u.rejectionEntries.map((D, G) => {
                        const M =
                          (parseInt(D.numberOfPieces) || 0) -
                          (parseInt(D.rejectedPieces) || 0);
                        return l.jsxs(
                          "tr",
                          {
                            children: [
                              l.jsx("td", { children: D.dieNo || "-" }),
                              l.jsx("td", { children: D.numberOfPieces || 0 }),
                              l.jsx("td", {
                                children: D.lengthPerPiece || "-",
                              }),
                              l.jsx("td", {
                                style: { color: "red", fontWeight: "bold" },
                                children: D.rejectedPieces || 0,
                              }),
                              l.jsx("td", {
                                style: {
                                  color: M > 0 ? "green" : "red",
                                  fontWeight: "bold",
                                },
                                children: M,
                              }),
                            ],
                          },
                          G,
                        );
                      }),
                    }),
                  ],
                }),
              }),
            ],
          }),
      ],
    });
  }
  function k() {
    return l.jsxs(l.Fragment, {
      children: [
        l.jsxs("div", {
          className: "detail-section",
          children: [
            l.jsx("h3", {
              className: "section-title",
              children: "📋 Basic Information",
            }),
            l.jsxs("div", {
              className: "detail-grid",
              children: [
                l.jsxs("div", {
                  className: "detail-item",
                  children: [
                    l.jsx("span", {
                      className: "detail-label",
                      children: "Batch Number:",
                    }),
                    l.jsx("span", {
                      className: "detail-value",
                      children: u.batchNumber || "-",
                    }),
                  ],
                }),
                l.jsxs("div", {
                  className: "detail-item",
                  children: [
                    l.jsx("span", {
                      className: "detail-label",
                      children: "Fuel Oil:",
                    }),
                    l.jsx("span", {
                      className: "detail-value",
                      children: u.fuelOil || "-",
                    }),
                  ],
                }),
                l.jsxs("div", {
                  className: "detail-item",
                  children: [
                    l.jsx("span", {
                      className: "detail-label",
                      children: "Category:",
                    }),
                    l.jsx("span", {
                      className: "detail-value",
                      children: K(u.category),
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        l.jsxs("div", {
          className: "detail-section",
          children: [
            l.jsx("h3", {
              className: "section-title",
              children: "🧪 Material Composition",
            }),
            l.jsxs("div", {
              className: "detail-grid",
              children: [
                l.jsxs("div", {
                  className: "detail-item",
                  children: [
                    l.jsx("span", {
                      className: "detail-label",
                      children: "Aluminium Scrap:",
                    }),
                    l.jsxs("span", {
                      className: "detail-value",
                      children: [u.aluminiumScrap || "-", " kg"],
                    }),
                  ],
                }),
                l.jsxs("div", {
                  className: "detail-item",
                  children: [
                    l.jsx("span", {
                      className: "detail-label",
                      children: "Silicon:",
                    }),
                    l.jsxs("span", {
                      className: "detail-value",
                      children: [u.silicon || "-", " kg"],
                    }),
                  ],
                }),
                l.jsxs("div", {
                  className: "detail-item",
                  children: [
                    l.jsx("span", {
                      className: "detail-label",
                      children: "Magnesium:",
                    }),
                    l.jsxs("span", {
                      className: "detail-value",
                      children: [u.magnesium || "-", " kg"],
                    }),
                  ],
                }),
                l.jsxs("div", {
                  className: "detail-item",
                  children: [
                    l.jsx("span", {
                      className: "detail-label",
                      children: "Manganese:",
                    }),
                    l.jsxs("span", {
                      className: "detail-value",
                      children: [u.manganese || "-", " kg"],
                    }),
                  ],
                }),
                l.jsxs("div", {
                  className: "detail-item",
                  children: [
                    l.jsx("span", {
                      className: "detail-label",
                      children: "Copper:",
                    }),
                    l.jsxs("span", {
                      className: "detail-value",
                      children: [u.copper || "-", " kg"],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        l.jsxs("div", {
          className: "detail-section",
          children: [
            l.jsx("h3", {
              className: "section-title",
              children: "📏 Log Specifications",
            }),
            l.jsxs("div", {
              className: "detail-grid",
              children: [
                l.jsxs("div", {
                  className: "detail-item",
                  children: [
                    l.jsx("span", {
                      className: "detail-label",
                      children: "Log Length (Feet):",
                    }),
                    l.jsx("span", {
                      className: "detail-value",
                      children: u.logLengthFeet || "-",
                    }),
                  ],
                }),
                l.jsxs("div", {
                  className: "detail-item",
                  children: [
                    l.jsx("span", {
                      className: "detail-label",
                      children: "Log Length (Inches):",
                    }),
                    l.jsx("span", {
                      className: "detail-value",
                      children: u.logLengthInches || "-",
                    }),
                  ],
                }),
                l.jsxs("div", {
                  className: "detail-item",
                  children: [
                    l.jsx("span", {
                      className: "detail-label",
                      children: "Number of Logs:",
                    }),
                    l.jsx("span", {
                      className: "detail-value",
                      children: u.numberOfLogs || "-",
                    }),
                  ],
                }),
                l.jsxs("div", {
                  className: "detail-item",
                  children: [
                    l.jsx("span", {
                      className: "detail-label",
                      children: "Total Log Weight:",
                    }),
                    l.jsxs("span", {
                      className: "detail-value",
                      children: [u.totalLogWeight || "-", " kg"],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        l.jsxs("div", {
          className: "detail-section",
          children: [
            l.jsx("h3", {
              className: "section-title",
              children: "♻️ Waste & Recovery",
            }),
            l.jsxs("div", {
              className: "detail-grid",
              children: [
                l.jsxs("div", {
                  className: "detail-item",
                  children: [
                    l.jsx("span", {
                      className: "detail-label",
                      children: "Slag:",
                    }),
                    l.jsxs("span", {
                      className: "detail-value",
                      children: [u.slag || "-", " kg"],
                    }),
                  ],
                }),
                l.jsxs("div", {
                  className: "detail-item",
                  children: [
                    l.jsx("span", {
                      className: "detail-label",
                      children: "Iron Waste:",
                    }),
                    l.jsxs("span", {
                      className: "detail-value",
                      children: [u.ironWaste || "-", " kg"],
                    }),
                  ],
                }),
                l.jsxs("div", {
                  className: "detail-item",
                  children: [
                    l.jsx("span", {
                      className: "detail-label",
                      children: "Weight Loss:",
                    }),
                    l.jsxs("span", {
                      className: "detail-value",
                      children: [u.weightLoss || "-", " kg"],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        l.jsxs("div", {
          className: "detail-section",
          children: [
            l.jsx("h3", {
              className: "section-title",
              children: "📊 Recovery Percentages",
            }),
            l.jsxs("div", {
              className: "detail-grid",
              children: [
                l.jsxs("div", {
                  className: "detail-item",
                  children: [
                    l.jsx("span", {
                      className: "detail-label",
                      children: "Weight Loss Recovery:",
                    }),
                    l.jsxs("span", {
                      className: "detail-value",
                      children: [u.weightLossRecovery || "-", "%"],
                    }),
                  ],
                }),
                l.jsxs("div", {
                  className: "detail-item",
                  children: [
                    l.jsx("span", {
                      className: "detail-label",
                      children: "Aluminium Recovery:",
                    }),
                    l.jsxs("span", {
                      className: "detail-value",
                      children: [u.aluminiumRecovery || "-", "%"],
                    }),
                  ],
                }),
                l.jsxs("div", {
                  className: "detail-item",
                  children: [
                    l.jsx("span", {
                      className: "detail-label",
                      children: "Slag Recovery:",
                    }),
                    l.jsxs("span", {
                      className: "detail-value",
                      children: [u.slagRecovery || "-", "%"],
                    }),
                  ],
                }),
                l.jsxs("div", {
                  className: "detail-item",
                  children: [
                    l.jsx("span", {
                      className: "detail-label",
                      children: "Iron Recovery:",
                    }),
                    l.jsxs("span", {
                      className: "detail-value",
                      children: [u.ironRecovery || "-", "%"],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        l.jsxs("div", {
          className: "detail-section",
          children: [
            l.jsx("h3", {
              className: "section-title",
              children: "📝 Additional Information",
            }),
            l.jsxs("div", {
              className: "detail-grid",
              children: [
                l.jsxs("div", {
                  className: "detail-item",
                  children: [
                    l.jsx("span", {
                      className: "detail-label",
                      children: "Fuel Consumption:",
                    }),
                    l.jsxs("span", {
                      className: "detail-value",
                      children: [u.fuelConsumption || "-", " Kg/Ton"],
                    }),
                  ],
                }),
                u.additionalMaterials &&
                  u.additionalMaterials.length > 0 &&
                  l.jsxs("div", {
                    className: "detail-item full-width",
                    children: [
                      l.jsx("span", {
                        className: "detail-label",
                        children: "Additional Materials:",
                      }),
                      l.jsx("div", {
                        className: "additional-materials-list",
                        children: u.additionalMaterials.map((D, G) =>
                          l.jsxs(
                            "div",
                            {
                              className: "material-item",
                              children: [
                                l.jsxs("span", {
                                  className: "material-name",
                                  children: [D.name, ":"],
                                }),
                                l.jsxs("span", {
                                  className: "material-weight",
                                  children: [D.weight, " kg"],
                                }),
                              ],
                            },
                            G,
                          ),
                        ),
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
}
function By() {
  nt();
  const [c, d] = S.useState({
      deletePassword: "",
      autoBackup: !1,
      backupInterval: 7,
      backupLocation: "",
    }),
    [h, u] = S.useState([]),
    [y, b] = S.useState(!0),
    [j, L] = S.useState(!1),
    [o, p] = S.useState(!1),
    [T, K] = S.useState(!1);
  (S.useEffect(() => {
    F();
  }, []),
    S.useEffect(() => {
      c.backupLocation && c.backupLocation.trim() !== "" && !y && k();
    }, [c.backupLocation, y]));
  const F = async () => {
      try {
        b(!0);
        const _ = await window.electronAPI.getSettings();
        _.success
          ? d(_.settings)
          : U.error("Failed to load settings: " + _.error);
      } catch (_) {
        (U.error("Error loading settings"),
          console.error("Error loading settings:", _));
      } finally {
        b(!1);
      }
    },
    z = async () => {
      try {
        const _ = await window.electronAPI.selectBackupDirectory();
        _.success
          ? (d((P) => ({ ...P, backupLocation: _.directoryPath })),
            U.success("✅ Backup location selected: " + _.directoryPath))
          : U.error("❌ " + _.error);
      } catch (_) {
        (U.error("❌ Error selecting backup location"),
          console.error("Error selecting backup location:", _));
      }
    },
    k = async () => {
      if (c.backupLocation) {
        if (!window.electronAPI?.scanAvailableBackups) {
          U.error("❌ Backup scanning function not available");
          return;
        }
        try {
          K(!0);
          const _ = await window.electronAPI.scanAvailableBackups(
            c.backupLocation,
          );
          _.success
            ? u(_.backups)
            : U.error("❌ " + (_.error || "Unknown error scanning backups"));
        } catch (_) {
          (U.error("❌ Error scanning backups: " + _.message),
            console.error("Error scanning backups:", _));
        } finally {
          K(!1);
        }
      }
    },
    D = async () => {
      if (!c.backupLocation) {
        U.error("❌ Please select a backup location first");
        return;
      }
      try {
        L(!0);
        const _ = await window.electronAPI.createBackup(c.backupLocation);
        _.success
          ? (U.success(`✅ Backup created successfully!

Location: ${_.backupPath}
Records: ${_.totalRecords}
Time: ${new Date(_.timestamp).toLocaleString()}`),
            await k())
          : U.error("❌ " + _.error);
      } catch (_) {
        (U.error("❌ Error creating backup"),
          console.error("Error creating backup:", _));
      } finally {
        L(!1);
      }
    },
    G = async (_) => {
      try {
        p(!0);
        const P = await window.electronAPI.restoreBackup(_);
        P.success
          ? (U.success(`✅ Backup restored successfully!

Backup from: ${new Date(P.backupInfo.timestamp).toLocaleString()}
Records: ${P.backupInfo.totalRecords}
Current data backed up to: ${P.currentBackupPath}`),
            await k())
          : U.error("❌ " + P.error);
      } catch (P) {
        (U.error("❌ Error restoring backup"),
          console.error("Error restoring backup:", P));
      } finally {
        p(!1);
      }
    },
    M = async (_) => {
      if (
        confirm(
          "Are you sure you want to delete this backup? This action cannot be undone.",
        )
      )
        try {
          const P = await window.electronAPI.deleteBackup(_);
          P.success
            ? (U.success("✅ Backup deleted successfully!"), await k())
            : U.error("❌ " + P.error);
        } catch (P) {
          (U.error("❌ Error deleting backup"),
            console.error("Error deleting backup:", P));
        }
    },
    $ = (_) => {
      if (_ === 0) return "0 Bytes";
      const P = 1024,
        V = ["Bytes", "KB", "MB", "GB"],
        se = Math.floor(Math.log(_) / Math.log(P));
      return parseFloat((_ / Math.pow(P, se)).toFixed(2)) + " " + V[se];
    };
  return y
    ? l.jsxs("div", {
        className: "main-container",
        children: [
          l.jsx(rt, { currentPage: "Backup Manager" }),
          l.jsx("div", {
            className: "content",
            children: l.jsx("div", {
              className: "loading",
              children: "Loading backup manager...",
            }),
          }),
          l.jsx(Xe, {}),
        ],
      })
    : l.jsxs("div", {
        className: "main-container",
        children: [
          l.jsx(rt, { currentPage: "Backup Manager" }),
          l.jsxs("div", {
            className: "content",
            children: [
              l.jsx("div", {
                className: "section-title",
                children: "Backup & Restore Management",
              }),
              l.jsxs("div", {
                className: "form-section",
                children: [
                  l.jsx("div", {
                    className: "section-subtitle",
                    children: "📁 Backup Location",
                  }),
                  l.jsxs("div", {
                    className: "form-grid",
                    children: [
                      l.jsx("div", {
                        className: "form-label",
                        children: "Backup Location",
                      }),
                      l.jsx("input", {
                        type: "text",
                        className: "form-input",
                        placeholder: "Select backup location (D:, E:, etc.)",
                        value: c.backupLocation,
                        readOnly: !0,
                      }),
                      l.jsx("button", {
                        className: "btn btn-secondary",
                        onClick: z,
                        children: "📁 Select Location",
                      }),
                    ],
                  }),
                  l.jsxs("div", {
                    className: "form-note",
                    children: [
                      l.jsx("strong", { children: "Important:" }),
                      " Backup location cannot be on C drive. Please select a different drive (D:, E:, etc.) for data safety.",
                    ],
                  }),
                ],
              }),
              l.jsxs("div", {
                className: "form-section",
                children: [
                  l.jsx("div", {
                    className: "section-subtitle",
                    children: "💾 Create New Backup",
                  }),
                  l.jsxs("div", {
                    className: "backup-actions",
                    children: [
                      l.jsx("button", {
                        className: "btn btn-primary",
                        onClick: D,
                        disabled: j || !c.backupLocation,
                        children: j
                          ? "Creating Backup..."
                          : "💾 Create Backup Now",
                      }),
                      l.jsx("button", {
                        className: "btn btn-secondary",
                        onClick: k,
                        disabled: T || !c.backupLocation,
                        children: T ? "Scanning..." : "🔄 Refresh Backup List",
                      }),
                    ],
                  }),
                ],
              }),
              l.jsxs("div", {
                className: "form-section",
                children: [
                  l.jsx("div", {
                    className: "section-subtitle",
                    children: "📋 Available Backups",
                  }),
                  c.backupLocation
                    ? h.length === 0
                      ? l.jsxs("div", {
                          className: "info-box",
                          children: [
                            l.jsx("div", {
                              className: "info-icon",
                              children: "📁",
                            }),
                            l.jsxs("div", {
                              className: "info-content",
                              children: [
                                l.jsx("h4", { children: "No Backups Found" }),
                                l.jsx("p", {
                                  children:
                                    "No backups found in the selected location. Create your first backup to get started.",
                                }),
                              ],
                            }),
                          ],
                        })
                      : l.jsx("div", {
                          className: "backups-list",
                          children: h.map((_, P) =>
                            l.jsxs(
                              "div",
                              {
                                className: "backup-item",
                                children: [
                                  l.jsxs("div", {
                                    className: "backup-info",
                                    children: [
                                      l.jsxs("div", {
                                        className: "backup-header",
                                        children: [
                                          l.jsxs("h4", {
                                            children: [
                                              "Backup from ",
                                              new Date(
                                                _.timestamp,
                                              ).toLocaleString(),
                                            ],
                                          }),
                                          l.jsx("span", {
                                            className: "backup-size",
                                            children: $(_.size),
                                          }),
                                        ],
                                      }),
                                      l.jsxs("div", {
                                        className: "backup-details",
                                        children: [
                                          l.jsxs("p", {
                                            children: [
                                              l.jsx("strong", {
                                                children: "Records:",
                                              }),
                                              " ",
                                              _.totalRecords,
                                            ],
                                          }),
                                          l.jsxs("p", {
                                            children: [
                                              l.jsx("strong", {
                                                children: "Location:",
                                              }),
                                              " ",
                                              _.path,
                                            ],
                                          }),
                                          l.jsxs("p", {
                                            children: [
                                              l.jsx("strong", {
                                                children: "Categories:",
                                              }),
                                              " ",
                                              _.categories.join(", "),
                                            ],
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                  l.jsxs("div", {
                                    className: "backup-actions",
                                    children: [
                                      l.jsx("button", {
                                        className: "btn btn-warning btn-small",
                                        onClick: () => G(_.path),
                                        disabled: o,
                                        children: o
                                          ? "Restoring..."
                                          : "🔄 Restore",
                                      }),
                                      l.jsx("button", {
                                        className: "btn btn-danger btn-small",
                                        onClick: () => M(_.path),
                                        children: "🗑️ Delete",
                                      }),
                                    ],
                                  }),
                                ],
                              },
                              P,
                            ),
                          ),
                        })
                    : l.jsxs("div", {
                        className: "info-box",
                        children: [
                          l.jsx("div", {
                            className: "info-icon",
                            children: "ℹ️",
                          }),
                          l.jsxs("div", {
                            className: "info-content",
                            children: [
                              l.jsx("h4", {
                                children: "No Backup Location Set",
                              }),
                              l.jsx("p", {
                                children:
                                  "Please select a backup location to view available backups.",
                              }),
                            ],
                          }),
                        ],
                      }),
                ],
              }),
              l.jsxs("div", {
                className: "form-section",
                children: [
                  l.jsx("div", {
                    className: "section-subtitle",
                    children: "⚙️ Auto Backup Settings",
                  }),
                  l.jsxs("div", {
                    className: "form-grid",
                    children: [
                      l.jsx("div", {
                        className: "form-label",
                        children: "Auto Backup",
                      }),
                      l.jsxs("div", {
                        className: "checkbox-container",
                        children: [
                          l.jsx("input", {
                            type: "checkbox",
                            id: "autoBackup",
                            checked: c.autoBackup,
                            onChange: (_) =>
                              d((P) => ({
                                ...P,
                                autoBackup: _.target.checked,
                              })),
                            className: "checkbox-input",
                          }),
                          l.jsx("label", {
                            htmlFor: "autoBackup",
                            className: "checkbox-label",
                            children: "Enable automatic backups",
                          }),
                        ],
                      }),
                      l.jsx("div", { className: "form-unit" }),
                    ],
                  }),
                  l.jsxs("div", {
                    className: "form-grid",
                    children: [
                      l.jsx("div", {
                        className: "form-label",
                        children: "Backup Interval",
                      }),
                      l.jsxs("select", {
                        className: "form-input",
                        value: c.backupInterval,
                        onChange: (_) =>
                          d((P) => ({
                            ...P,
                            backupInterval: parseInt(_.target.value),
                          })),
                        disabled: !c.autoBackup,
                        children: [
                          l.jsx("option", { value: 1, children: "Daily" }),
                          l.jsx("option", { value: 7, children: "Weekly" }),
                          l.jsx("option", { value: 30, children: "Monthly" }),
                        ],
                      }),
                      l.jsx("div", {
                        className: "form-unit",
                        children: "days",
                      }),
                    ],
                  }),
                  l.jsx("div", {
                    className: "form-actions",
                    children: l.jsx("button", {
                      className: "btn btn-primary",
                      onClick: async () => {
                        try {
                          const _ = await window.electronAPI.saveSettings(c);
                          _.success
                            ? U.success("✅ Auto backup settings saved!")
                            : U.error("❌ Failed to save settings: " + _.error);
                        } catch {
                          U.error("❌ Error saving settings");
                        }
                      },
                      children: "Save Auto Backup Settings",
                    }),
                  }),
                ],
              }),
            ],
          }),
          l.jsx(Xe, {
            position: "top-right",
            autoClose: 5e3,
            hideProgressBar: !1,
            newestOnTop: !1,
            closeOnClick: !0,
            rtl: !1,
            pauseOnFocusLoss: !0,
            draggable: !0,
            pauseOnHover: !0,
            theme: "light",
          }),
        ],
      });
}
function zy() {
  return l.jsx(Rv, {
    children: l.jsx("div", {
      className: "App",
      children: l.jsxs(lv, {
        children: [
          l.jsx(it, { path: "/", element: l.jsx(vy, {}) }),
          l.jsx(it, { path: "/quick-entry-127", element: l.jsx(yy, {}) }),
          l.jsx(it, { path: "/quick-entry-114", element: l.jsx(xy, {}) }),
          l.jsx(it, { path: "/full-entry-114", element: l.jsx(jy, {}) }),
          l.jsx(it, { path: "/full-entry-127", element: l.jsx(Ey, {}) }),
          l.jsx(it, {
            path: "/captive-production-750mt",
            element: l.jsx(Ty, {}),
          }),
          l.jsx(it, {
            path: "/captive-production-1100mt",
            element: l.jsx(Ry, {}),
          }),
          l.jsx(it, { path: "/final-rejection-qc", element: l.jsx(Cy, {}) }),
          l.jsx(it, { path: "/final-production", element: l.jsx(_y, {}) }),
          l.jsx(it, { path: "/category-manager", element: l.jsx(Oy, {}) }),
          l.jsx(it, { path: "/records", element: l.jsx(Ay, {}) }),
          l.jsx(it, { path: "/settings", element: l.jsx(Dy, {}) }),
          l.jsx(it, { path: "/view-record/:id", element: l.jsx(ky, {}) }),
          l.jsx(it, { path: "/backup", element: l.jsx(By, {}) }),
        ],
      }),
    }),
  });
}
dg.createRoot(document.getElementById("root")).render(
  l.jsx(S.StrictMode, { children: l.jsx(zy, {}) }),
);
