function _d(e, t) {
  for (var n = 0; n < t.length; n++) {
    const r = t[n];
    if (typeof r != "string" && !Array.isArray(r)) {
      for (const l in r)
        if (l !== "default" && !(l in e)) {
          const i = Object.getOwnPropertyDescriptor(r, l);
          i &&
            Object.defineProperty(
              e,
              l,
              i.get ? i : { enumerable: !0, get: () => r[l] }
            );
        }
    }
  }
  return Object.freeze(
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" })
  );
}
(function () {
  const t = document.createElement("link").relList;
  if (t && t.supports && t.supports("modulepreload")) return;
  for (const l of document.querySelectorAll('link[rel="modulepreload"]')) r(l);
  new MutationObserver((l) => {
    for (const i of l)
      if (i.type === "childList")
        for (const s of i.addedNodes)
          s.tagName === "LINK" && s.rel === "modulepreload" && r(s);
  }).observe(document, { childList: !0, subtree: !0 });
  function n(l) {
    const i = {};
    return (
      l.integrity && (i.integrity = l.integrity),
      l.referrerPolicy && (i.referrerPolicy = l.referrerPolicy),
      l.crossOrigin === "use-credentials"
        ? (i.credentials = "include")
        : l.crossOrigin === "anonymous"
        ? (i.credentials = "omit")
        : (i.credentials = "same-origin"),
      i
    );
  }
  function r(l) {
    if (l.ep) return;
    l.ep = !0;
    const i = n(l);
    fetch(l.href, i);
  }
})();
function Ld(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default")
    ? e.default
    : e;
}
var Ya = { exports: {} },
  _l = {},
  qa = { exports: {} },
  D = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var vr = Symbol.for("react.element"),
  Rd = Symbol.for("react.portal"),
  Md = Symbol.for("react.fragment"),
  zd = Symbol.for("react.strict_mode"),
  Td = Symbol.for("react.profiler"),
  Fd = Symbol.for("react.provider"),
  Od = Symbol.for("react.context"),
  Dd = Symbol.for("react.forward_ref"),
  Id = Symbol.for("react.suspense"),
  Ad = Symbol.for("react.memo"),
  Bd = Symbol.for("react.lazy"),
  Ls = Symbol.iterator;
function $d(e) {
  return e === null || typeof e != "object"
    ? null
    : ((e = (Ls && e[Ls]) || e["@@iterator"]),
      typeof e == "function" ? e : null);
}
var Ja = {
    isMounted: function () {
      return !1;
    },
    enqueueForceUpdate: function () {},
    enqueueReplaceState: function () {},
    enqueueSetState: function () {},
  },
  Za = Object.assign,
  ba = {};
function Sn(e, t, n) {
  (this.props = e),
    (this.context = t),
    (this.refs = ba),
    (this.updater = n || Ja);
}
Sn.prototype.isReactComponent = {};
Sn.prototype.setState = function (e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null)
    throw Error(
      "setState(...): takes an object of state variables to update or a function which returns an object of state variables."
    );
  this.updater.enqueueSetState(this, e, t, "setState");
};
Sn.prototype.forceUpdate = function (e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function eu() {}
eu.prototype = Sn.prototype;
function Lo(e, t, n) {
  (this.props = e),
    (this.context = t),
    (this.refs = ba),
    (this.updater = n || Ja);
}
var Ro = (Lo.prototype = new eu());
Ro.constructor = Lo;
Za(Ro, Sn.prototype);
Ro.isPureReactComponent = !0;
var Rs = Array.isArray,
  tu = Object.prototype.hasOwnProperty,
  Mo = { current: null },
  nu = { key: !0, ref: !0, __self: !0, __source: !0 };
function ru(e, t, n) {
  var r,
    l = {},
    i = null,
    s = null;
  if (t != null)
    for (r in (t.ref !== void 0 && (s = t.ref),
    t.key !== void 0 && (i = "" + t.key),
    t))
      tu.call(t, r) && !nu.hasOwnProperty(r) && (l[r] = t[r]);
  var a = arguments.length - 2;
  if (a === 1) l.children = n;
  else if (1 < a) {
    for (var u = Array(a), c = 0; c < a; c++) u[c] = arguments[c + 2];
    l.children = u;
  }
  if (e && e.defaultProps)
    for (r in ((a = e.defaultProps), a)) l[r] === void 0 && (l[r] = a[r]);
  return {
    $$typeof: vr,
    type: e,
    key: i,
    ref: s,
    props: l,
    _owner: Mo.current,
  };
}
function Ud(e, t) {
  return {
    $$typeof: vr,
    type: e.type,
    key: t,
    ref: e.ref,
    props: e.props,
    _owner: e._owner,
  };
}
function zo(e) {
  return typeof e == "object" && e !== null && e.$$typeof === vr;
}
function Wd(e) {
  var t = { "=": "=0", ":": "=2" };
  return (
    "$" +
    e.replace(/[=:]/g, function (n) {
      return t[n];
    })
  );
}
var Ms = /\/+/g;
function Zl(e, t) {
  return typeof e == "object" && e !== null && e.key != null
    ? Wd("" + e.key)
    : t.toString(36);
}
function Wr(e, t, n, r, l) {
  var i = typeof e;
  (i === "undefined" || i === "boolean") && (e = null);
  var s = !1;
  if (e === null) s = !0;
  else
    switch (i) {
      case "string":
      case "number":
        s = !0;
        break;
      case "object":
        switch (e.$$typeof) {
          case vr:
          case Rd:
            s = !0;
        }
    }
  if (s)
    return (
      (s = e),
      (l = l(s)),
      (e = r === "" ? "." + Zl(s, 0) : r),
      Rs(l)
        ? ((n = ""),
          e != null && (n = e.replace(Ms, "$&/") + "/"),
          Wr(l, t, n, "", function (c) {
            return c;
          }))
        : l != null &&
          (zo(l) &&
            (l = Ud(
              l,
              n +
                (!l.key || (s && s.key === l.key)
                  ? ""
                  : ("" + l.key).replace(Ms, "$&/") + "/") +
                e
            )),
          t.push(l)),
      1
    );
  if (((s = 0), (r = r === "" ? "." : r + ":"), Rs(e)))
    for (var a = 0; a < e.length; a++) {
      i = e[a];
      var u = r + Zl(i, a);
      s += Wr(i, t, n, u, l);
    }
  else if (((u = $d(e)), typeof u == "function"))
    for (e = u.call(e), a = 0; !(i = e.next()).done; )
      (i = i.value), (u = r + Zl(i, a++)), (s += Wr(i, t, n, u, l));
  else if (i === "object")
    throw (
      ((t = String(e)),
      Error(
        "Objects are not valid as a React child (found: " +
          (t === "[object Object]"
            ? "object with keys {" + Object.keys(e).join(", ") + "}"
            : t) +
          "). If you meant to render a collection of children, use an array instead."
      ))
    );
  return s;
}
function Cr(e, t, n) {
  if (e == null) return e;
  var r = [],
    l = 0;
  return (
    Wr(e, r, "", "", function (i) {
      return t.call(n, i, l++);
    }),
    r
  );
}
function Vd(e) {
  if (e._status === -1) {
    var t = e._result;
    (t = t()),
      t.then(
        function (n) {
          (e._status === 0 || e._status === -1) &&
            ((e._status = 1), (e._result = n));
        },
        function (n) {
          (e._status === 0 || e._status === -1) &&
            ((e._status = 2), (e._result = n));
        }
      ),
      e._status === -1 && ((e._status = 0), (e._result = t));
  }
  if (e._status === 1) return e._result.default;
  throw e._result;
}
var fe = { current: null },
  Vr = { transition: null },
  Hd = {
    ReactCurrentDispatcher: fe,
    ReactCurrentBatchConfig: Vr,
    ReactCurrentOwner: Mo,
  };
function lu() {
  throw Error("act(...) is not supported in production builds of React.");
}
D.Children = {
  map: Cr,
  forEach: function (e, t, n) {
    Cr(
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
      Cr(e, function () {
        t++;
      }),
      t
    );
  },
  toArray: function (e) {
    return (
      Cr(e, function (t) {
        return t;
      }) || []
    );
  },
  only: function (e) {
    if (!zo(e))
      throw Error(
        "React.Children.only expected to receive a single React element child."
      );
    return e;
  },
};
D.Component = Sn;
D.Fragment = Md;
D.Profiler = Td;
D.PureComponent = Lo;
D.StrictMode = zd;
D.Suspense = Id;
D.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Hd;
D.act = lu;
D.cloneElement = function (e, t, n) {
  if (e == null)
    throw Error(
      "React.cloneElement(...): The argument must be a React element, but you passed " +
        e +
        "."
    );
  var r = Za({}, e.props),
    l = e.key,
    i = e.ref,
    s = e._owner;
  if (t != null) {
    if (
      (t.ref !== void 0 && ((i = t.ref), (s = Mo.current)),
      t.key !== void 0 && (l = "" + t.key),
      e.type && e.type.defaultProps)
    )
      var a = e.type.defaultProps;
    for (u in t)
      tu.call(t, u) &&
        !nu.hasOwnProperty(u) &&
        (r[u] = t[u] === void 0 && a !== void 0 ? a[u] : t[u]);
  }
  var u = arguments.length - 2;
  if (u === 1) r.children = n;
  else if (1 < u) {
    a = Array(u);
    for (var c = 0; c < u; c++) a[c] = arguments[c + 2];
    r.children = a;
  }
  return { $$typeof: vr, type: e.type, key: l, ref: i, props: r, _owner: s };
};
D.createContext = function (e) {
  return (
    (e = {
      $$typeof: Od,
      _currentValue: e,
      _currentValue2: e,
      _threadCount: 0,
      Provider: null,
      Consumer: null,
      _defaultValue: null,
      _globalName: null,
    }),
    (e.Provider = { $$typeof: Fd, _context: e }),
    (e.Consumer = e)
  );
};
D.createElement = ru;
D.createFactory = function (e) {
  var t = ru.bind(null, e);
  return (t.type = e), t;
};
D.createRef = function () {
  return { current: null };
};
D.forwardRef = function (e) {
  return { $$typeof: Dd, render: e };
};
D.isValidElement = zo;
D.lazy = function (e) {
  return { $$typeof: Bd, _payload: { _status: -1, _result: e }, _init: Vd };
};
D.memo = function (e, t) {
  return { $$typeof: Ad, type: e, compare: t === void 0 ? null : t };
};
D.startTransition = function (e) {
  var t = Vr.transition;
  Vr.transition = {};
  try {
    e();
  } finally {
    Vr.transition = t;
  }
};
D.unstable_act = lu;
D.useCallback = function (e, t) {
  return fe.current.useCallback(e, t);
};
D.useContext = function (e) {
  return fe.current.useContext(e);
};
D.useDebugValue = function () {};
D.useDeferredValue = function (e) {
  return fe.current.useDeferredValue(e);
};
D.useEffect = function (e, t) {
  return fe.current.useEffect(e, t);
};
D.useId = function () {
  return fe.current.useId();
};
D.useImperativeHandle = function (e, t, n) {
  return fe.current.useImperativeHandle(e, t, n);
};
D.useInsertionEffect = function (e, t) {
  return fe.current.useInsertionEffect(e, t);
};
D.useLayoutEffect = function (e, t) {
  return fe.current.useLayoutEffect(e, t);
};
D.useMemo = function (e, t) {
  return fe.current.useMemo(e, t);
};
D.useReducer = function (e, t, n) {
  return fe.current.useReducer(e, t, n);
};
D.useRef = function (e) {
  return fe.current.useRef(e);
};
D.useState = function (e) {
  return fe.current.useState(e);
};
D.useSyncExternalStore = function (e, t, n) {
  return fe.current.useSyncExternalStore(e, t, n);
};
D.useTransition = function () {
  return fe.current.useTransition();
};
D.version = "18.3.1";
qa.exports = D;
var w = qa.exports;
const iu = Ld(w),
  Qd = _d({ __proto__: null, default: iu }, [w]);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Kd = w,
  Gd = Symbol.for("react.element"),
  Xd = Symbol.for("react.fragment"),
  Yd = Object.prototype.hasOwnProperty,
  qd = Kd.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
  Jd = { key: !0, ref: !0, __self: !0, __source: !0 };
function ou(e, t, n) {
  var r,
    l = {},
    i = null,
    s = null;
  n !== void 0 && (i = "" + n),
    t.key !== void 0 && (i = "" + t.key),
    t.ref !== void 0 && (s = t.ref);
  for (r in t) Yd.call(t, r) && !Jd.hasOwnProperty(r) && (l[r] = t[r]);
  if (e && e.defaultProps)
    for (r in ((t = e.defaultProps), t)) l[r] === void 0 && (l[r] = t[r]);
  return {
    $$typeof: Gd,
    type: e,
    key: i,
    ref: s,
    props: l,
    _owner: qd.current,
  };
}
_l.Fragment = Xd;
_l.jsx = ou;
_l.jsxs = ou;
Ya.exports = _l;
var o = Ya.exports,
  _i = {},
  su = { exports: {} },
  Ee = {},
  au = { exports: {} },
  uu = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ (function (e) {
  function t(L, T) {
    var O = L.length;
    L.push(T);
    e: for (; 0 < O; ) {
      var Y = (O - 1) >>> 1,
        ee = L[Y];
      if (0 < l(ee, T)) (L[Y] = T), (L[O] = ee), (O = Y);
      else break e;
    }
  }
  function n(L) {
    return L.length === 0 ? null : L[0];
  }
  function r(L) {
    if (L.length === 0) return null;
    var T = L[0],
      O = L.pop();
    if (O !== T) {
      L[0] = O;
      e: for (var Y = 0, ee = L.length, kr = ee >>> 1; Y < kr; ) {
        var Lt = 2 * (Y + 1) - 1,
          Jl = L[Lt],
          Rt = Lt + 1,
          Sr = L[Rt];
        if (0 > l(Jl, O))
          Rt < ee && 0 > l(Sr, Jl)
            ? ((L[Y] = Sr), (L[Rt] = O), (Y = Rt))
            : ((L[Y] = Jl), (L[Lt] = O), (Y = Lt));
        else if (Rt < ee && 0 > l(Sr, O)) (L[Y] = Sr), (L[Rt] = O), (Y = Rt);
        else break e;
      }
    }
    return T;
  }
  function l(L, T) {
    var O = L.sortIndex - T.sortIndex;
    return O !== 0 ? O : L.id - T.id;
  }
  if (typeof performance == "object" && typeof performance.now == "function") {
    var i = performance;
    e.unstable_now = function () {
      return i.now();
    };
  } else {
    var s = Date,
      a = s.now();
    e.unstable_now = function () {
      return s.now() - a;
    };
  }
  var u = [],
    c = [],
    m = 1,
    f = null,
    v = 3,
    x = !1,
    y = !1,
    k = !1,
    j = typeof setTimeout == "function" ? setTimeout : null,
    p = typeof clearTimeout == "function" ? clearTimeout : null,
    d = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" &&
    navigator.scheduling !== void 0 &&
    navigator.scheduling.isInputPending !== void 0 &&
    navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function h(L) {
    for (var T = n(c); T !== null; ) {
      if (T.callback === null) r(c);
      else if (T.startTime <= L)
        r(c), (T.sortIndex = T.expirationTime), t(u, T);
      else break;
      T = n(c);
    }
  }
  function g(L) {
    if (((k = !1), h(L), !y))
      if (n(u) !== null) (y = !0), Yl(C);
      else {
        var T = n(c);
        T !== null && ql(g, T.startTime - L);
      }
  }
  function C(L, T) {
    (y = !1), k && ((k = !1), p(N), (N = -1)), (x = !0);
    var O = v;
    try {
      for (
        h(T), f = n(u);
        f !== null && (!(f.expirationTime > T) || (L && !z()));

      ) {
        var Y = f.callback;
        if (typeof Y == "function") {
          (f.callback = null), (v = f.priorityLevel);
          var ee = Y(f.expirationTime <= T);
          (T = e.unstable_now()),
            typeof ee == "function" ? (f.callback = ee) : f === n(u) && r(u),
            h(T);
        } else r(u);
        f = n(u);
      }
      if (f !== null) var kr = !0;
      else {
        var Lt = n(c);
        Lt !== null && ql(g, Lt.startTime - T), (kr = !1);
      }
      return kr;
    } finally {
      (f = null), (v = O), (x = !1);
    }
  }
  var _ = !1,
    R = null,
    N = -1,
    M = 5,
    E = -1;
  function z() {
    return !(e.unstable_now() - E < M);
  }
  function We() {
    if (R !== null) {
      var L = e.unstable_now();
      E = L;
      var T = !0;
      try {
        T = R(!0, L);
      } finally {
        T ? _e() : ((_ = !1), (R = null));
      }
    } else _ = !1;
  }
  var _e;
  if (typeof d == "function")
    _e = function () {
      d(We);
    };
  else if (typeof MessageChannel < "u") {
    var _s = new MessageChannel(),
      Pd = _s.port2;
    (_s.port1.onmessage = We),
      (_e = function () {
        Pd.postMessage(null);
      });
  } else
    _e = function () {
      j(We, 0);
    };
  function Yl(L) {
    (R = L), _ || ((_ = !0), _e());
  }
  function ql(L, T) {
    N = j(function () {
      L(e.unstable_now());
    }, T);
  }
  (e.unstable_IdlePriority = 5),
    (e.unstable_ImmediatePriority = 1),
    (e.unstable_LowPriority = 4),
    (e.unstable_NormalPriority = 3),
    (e.unstable_Profiling = null),
    (e.unstable_UserBlockingPriority = 2),
    (e.unstable_cancelCallback = function (L) {
      L.callback = null;
    }),
    (e.unstable_continueExecution = function () {
      y || x || ((y = !0), Yl(C));
    }),
    (e.unstable_forceFrameRate = function (L) {
      0 > L || 125 < L
        ? console.error(
            "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
          )
        : (M = 0 < L ? Math.floor(1e3 / L) : 5);
    }),
    (e.unstable_getCurrentPriorityLevel = function () {
      return v;
    }),
    (e.unstable_getFirstCallbackNode = function () {
      return n(u);
    }),
    (e.unstable_next = function (L) {
      switch (v) {
        case 1:
        case 2:
        case 3:
          var T = 3;
          break;
        default:
          T = v;
      }
      var O = v;
      v = T;
      try {
        return L();
      } finally {
        v = O;
      }
    }),
    (e.unstable_pauseExecution = function () {}),
    (e.unstable_requestPaint = function () {}),
    (e.unstable_runWithPriority = function (L, T) {
      switch (L) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          L = 3;
      }
      var O = v;
      v = L;
      try {
        return T();
      } finally {
        v = O;
      }
    }),
    (e.unstable_scheduleCallback = function (L, T, O) {
      var Y = e.unstable_now();
      switch (
        (typeof O == "object" && O !== null
          ? ((O = O.delay), (O = typeof O == "number" && 0 < O ? Y + O : Y))
          : (O = Y),
        L)
      ) {
        case 1:
          var ee = -1;
          break;
        case 2:
          ee = 250;
          break;
        case 5:
          ee = 1073741823;
          break;
        case 4:
          ee = 1e4;
          break;
        default:
          ee = 5e3;
      }
      return (
        (ee = O + ee),
        (L = {
          id: m++,
          callback: T,
          priorityLevel: L,
          startTime: O,
          expirationTime: ee,
          sortIndex: -1,
        }),
        O > Y
          ? ((L.sortIndex = O),
            t(c, L),
            n(u) === null &&
              L === n(c) &&
              (k ? (p(N), (N = -1)) : (k = !0), ql(g, O - Y)))
          : ((L.sortIndex = ee), t(u, L), y || x || ((y = !0), Yl(C))),
        L
      );
    }),
    (e.unstable_shouldYield = z),
    (e.unstable_wrapCallback = function (L) {
      var T = v;
      return function () {
        var O = v;
        v = T;
        try {
          return L.apply(this, arguments);
        } finally {
          v = O;
        }
      };
    });
})(uu);
au.exports = uu;
var Zd = au.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var bd = w,
  Ne = Zd;
function S(e) {
  for (
    var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1;
    n < arguments.length;
    n++
  )
    t += "&args[]=" + encodeURIComponent(arguments[n]);
  return (
    "Minified React error #" +
    e +
    "; visit " +
    t +
    " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
  );
}
var cu = new Set(),
  Jn = {};
function Ht(e, t) {
  hn(e, t), hn(e + "Capture", t);
}
function hn(e, t) {
  for (Jn[e] = t, e = 0; e < t.length; e++) cu.add(t[e]);
}
var et = !(
    typeof window > "u" ||
    typeof window.document > "u" ||
    typeof window.document.createElement > "u"
  ),
  Li = Object.prototype.hasOwnProperty,
  ef =
    /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
  zs = {},
  Ts = {};
function tf(e) {
  return Li.call(Ts, e)
    ? !0
    : Li.call(zs, e)
    ? !1
    : ef.test(e)
    ? (Ts[e] = !0)
    : ((zs[e] = !0), !1);
}
function nf(e, t, n, r) {
  if (n !== null && n.type === 0) return !1;
  switch (typeof t) {
    case "function":
    case "symbol":
      return !0;
    case "boolean":
      return r
        ? !1
        : n !== null
        ? !n.acceptsBooleans
        : ((e = e.toLowerCase().slice(0, 5)), e !== "data-" && e !== "aria-");
    default:
      return !1;
  }
}
function rf(e, t, n, r) {
  if (t === null || typeof t > "u" || nf(e, t, n, r)) return !0;
  if (r) return !1;
  if (n !== null)
    switch (n.type) {
      case 3:
        return !t;
      case 4:
        return t === !1;
      case 5:
        return isNaN(t);
      case 6:
        return isNaN(t) || 1 > t;
    }
  return !1;
}
function pe(e, t, n, r, l, i, s) {
  (this.acceptsBooleans = t === 2 || t === 3 || t === 4),
    (this.attributeName = r),
    (this.attributeNamespace = l),
    (this.mustUseProperty = n),
    (this.propertyName = e),
    (this.type = t),
    (this.sanitizeURL = i),
    (this.removeEmptyString = s);
}
var ie = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style"
  .split(" ")
  .forEach(function (e) {
    ie[e] = new pe(e, 0, !1, e, null, !1, !1);
  });
[
  ["acceptCharset", "accept-charset"],
  ["className", "class"],
  ["htmlFor", "for"],
  ["httpEquiv", "http-equiv"],
].forEach(function (e) {
  var t = e[0];
  ie[t] = new pe(t, 1, !1, e[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function (e) {
  ie[e] = new pe(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
[
  "autoReverse",
  "externalResourcesRequired",
  "focusable",
  "preserveAlpha",
].forEach(function (e) {
  ie[e] = new pe(e, 2, !1, e, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope"
  .split(" ")
  .forEach(function (e) {
    ie[e] = new pe(e, 3, !1, e.toLowerCase(), null, !1, !1);
  });
["checked", "multiple", "muted", "selected"].forEach(function (e) {
  ie[e] = new pe(e, 3, !0, e, null, !1, !1);
});
["capture", "download"].forEach(function (e) {
  ie[e] = new pe(e, 4, !1, e, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function (e) {
  ie[e] = new pe(e, 6, !1, e, null, !1, !1);
});
["rowSpan", "start"].forEach(function (e) {
  ie[e] = new pe(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var To = /[\-:]([a-z])/g;
function Fo(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height"
  .split(" ")
  .forEach(function (e) {
    var t = e.replace(To, Fo);
    ie[t] = new pe(t, 1, !1, e, null, !1, !1);
  });
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type"
  .split(" ")
  .forEach(function (e) {
    var t = e.replace(To, Fo);
    ie[t] = new pe(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  });
["xml:base", "xml:lang", "xml:space"].forEach(function (e) {
  var t = e.replace(To, Fo);
  ie[t] = new pe(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function (e) {
  ie[e] = new pe(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
ie.xlinkHref = new pe(
  "xlinkHref",
  1,
  !1,
  "xlink:href",
  "http://www.w3.org/1999/xlink",
  !0,
  !1
);
["src", "href", "action", "formAction"].forEach(function (e) {
  ie[e] = new pe(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function Oo(e, t, n, r) {
  var l = ie.hasOwnProperty(t) ? ie[t] : null;
  (l !== null
    ? l.type !== 0
    : r ||
      !(2 < t.length) ||
      (t[0] !== "o" && t[0] !== "O") ||
      (t[1] !== "n" && t[1] !== "N")) &&
    (rf(t, n, l, r) && (n = null),
    r || l === null
      ? tf(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n))
      : l.mustUseProperty
      ? (e[l.propertyName] = n === null ? (l.type === 3 ? !1 : "") : n)
      : ((t = l.attributeName),
        (r = l.attributeNamespace),
        n === null
          ? e.removeAttribute(t)
          : ((l = l.type),
            (n = l === 3 || (l === 4 && n === !0) ? "" : "" + n),
            r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var lt = bd.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
  Nr = Symbol.for("react.element"),
  Yt = Symbol.for("react.portal"),
  qt = Symbol.for("react.fragment"),
  Do = Symbol.for("react.strict_mode"),
  Ri = Symbol.for("react.profiler"),
  du = Symbol.for("react.provider"),
  fu = Symbol.for("react.context"),
  Io = Symbol.for("react.forward_ref"),
  Mi = Symbol.for("react.suspense"),
  zi = Symbol.for("react.suspense_list"),
  Ao = Symbol.for("react.memo"),
  st = Symbol.for("react.lazy"),
  pu = Symbol.for("react.offscreen"),
  Fs = Symbol.iterator;
function Ln(e) {
  return e === null || typeof e != "object"
    ? null
    : ((e = (Fs && e[Fs]) || e["@@iterator"]),
      typeof e == "function" ? e : null);
}
var K = Object.assign,
  bl;
function An(e) {
  if (bl === void 0)
    try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      bl = (t && t[1]) || "";
    }
  return (
    `
` +
    bl +
    e
  );
}
var ei = !1;
function ti(e, t) {
  if (!e || ei) return "";
  ei = !0;
  var n = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
    if (t)
      if (
        ((t = function () {
          throw Error();
        }),
        Object.defineProperty(t.prototype, "props", {
          set: function () {
            throw Error();
          },
        }),
        typeof Reflect == "object" && Reflect.construct)
      ) {
        try {
          Reflect.construct(t, []);
        } catch (c) {
          var r = c;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (c) {
          r = c;
        }
        e.call(t.prototype);
      }
    else {
      try {
        throw Error();
      } catch (c) {
        r = c;
      }
      e();
    }
  } catch (c) {
    if (c && r && typeof c.stack == "string") {
      for (
        var l = c.stack.split(`
`),
          i = r.stack.split(`
`),
          s = l.length - 1,
          a = i.length - 1;
        1 <= s && 0 <= a && l[s] !== i[a];

      )
        a--;
      for (; 1 <= s && 0 <= a; s--, a--)
        if (l[s] !== i[a]) {
          if (s !== 1 || a !== 1)
            do
              if ((s--, a--, 0 > a || l[s] !== i[a])) {
                var u =
                  `
` + l[s].replace(" at new ", " at ");
                return (
                  e.displayName &&
                    u.includes("<anonymous>") &&
                    (u = u.replace("<anonymous>", e.displayName)),
                  u
                );
              }
            while (1 <= s && 0 <= a);
          break;
        }
    }
  } finally {
    (ei = !1), (Error.prepareStackTrace = n);
  }
  return (e = e ? e.displayName || e.name : "") ? An(e) : "";
}
function lf(e) {
  switch (e.tag) {
    case 5:
      return An(e.type);
    case 16:
      return An("Lazy");
    case 13:
      return An("Suspense");
    case 19:
      return An("SuspenseList");
    case 0:
    case 2:
    case 15:
      return (e = ti(e.type, !1)), e;
    case 11:
      return (e = ti(e.type.render, !1)), e;
    case 1:
      return (e = ti(e.type, !0)), e;
    default:
      return "";
  }
}
function Ti(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case qt:
      return "Fragment";
    case Yt:
      return "Portal";
    case Ri:
      return "Profiler";
    case Do:
      return "StrictMode";
    case Mi:
      return "Suspense";
    case zi:
      return "SuspenseList";
  }
  if (typeof e == "object")
    switch (e.$$typeof) {
      case fu:
        return (e.displayName || "Context") + ".Consumer";
      case du:
        return (e._context.displayName || "Context") + ".Provider";
      case Io:
        var t = e.render;
        return (
          (e = e.displayName),
          e ||
            ((e = t.displayName || t.name || ""),
            (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
          e
        );
      case Ao:
        return (
          (t = e.displayName || null), t !== null ? t : Ti(e.type) || "Memo"
        );
      case st:
        (t = e._payload), (e = e._init);
        try {
          return Ti(e(t));
        } catch {}
    }
  return null;
}
function of(e) {
  var t = e.type;
  switch (e.tag) {
    case 24:
      return "Cache";
    case 9:
      return (t.displayName || "Context") + ".Consumer";
    case 10:
      return (t._context.displayName || "Context") + ".Provider";
    case 18:
      return "DehydratedFragment";
    case 11:
      return (
        (e = t.render),
        (e = e.displayName || e.name || ""),
        t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")
      );
    case 7:
      return "Fragment";
    case 5:
      return t;
    case 4:
      return "Portal";
    case 3:
      return "Root";
    case 6:
      return "Text";
    case 16:
      return Ti(t);
    case 8:
      return t === Do ? "StrictMode" : "Mode";
    case 22:
      return "Offscreen";
    case 12:
      return "Profiler";
    case 21:
      return "Scope";
    case 13:
      return "Suspense";
    case 19:
      return "SuspenseList";
    case 25:
      return "TracingMarker";
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
      if (typeof t == "function") return t.displayName || t.name || null;
      if (typeof t == "string") return t;
  }
  return null;
}
function St(e) {
  switch (typeof e) {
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
function hu(e) {
  var t = e.type;
  return (
    (e = e.nodeName) &&
    e.toLowerCase() === "input" &&
    (t === "checkbox" || t === "radio")
  );
}
function sf(e) {
  var t = hu(e) ? "checked" : "value",
    n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
    r = "" + e[t];
  if (
    !e.hasOwnProperty(t) &&
    typeof n < "u" &&
    typeof n.get == "function" &&
    typeof n.set == "function"
  ) {
    var l = n.get,
      i = n.set;
    return (
      Object.defineProperty(e, t, {
        configurable: !0,
        get: function () {
          return l.call(this);
        },
        set: function (s) {
          (r = "" + s), i.call(this, s);
        },
      }),
      Object.defineProperty(e, t, { enumerable: n.enumerable }),
      {
        getValue: function () {
          return r;
        },
        setValue: function (s) {
          r = "" + s;
        },
        stopTracking: function () {
          (e._valueTracker = null), delete e[t];
        },
      }
    );
  }
}
function Er(e) {
  e._valueTracker || (e._valueTracker = sf(e));
}
function mu(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(),
    r = "";
  return (
    e && (r = hu(e) ? (e.checked ? "true" : "false") : e.value),
    (e = r),
    e !== n ? (t.setValue(e), !0) : !1
  );
}
function tl(e) {
  if (((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u"))
    return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function Fi(e, t) {
  var n = t.checked;
  return K({}, t, {
    defaultChecked: void 0,
    defaultValue: void 0,
    value: void 0,
    checked: n ?? e._wrapperState.initialChecked,
  });
}
function Os(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue,
    r = t.checked != null ? t.checked : t.defaultChecked;
  (n = St(t.value != null ? t.value : n)),
    (e._wrapperState = {
      initialChecked: r,
      initialValue: n,
      controlled:
        t.type === "checkbox" || t.type === "radio"
          ? t.checked != null
          : t.value != null,
    });
}
function vu(e, t) {
  (t = t.checked), t != null && Oo(e, "checked", t, !1);
}
function Oi(e, t) {
  vu(e, t);
  var n = St(t.value),
    r = t.type;
  if (n != null)
    r === "number"
      ? ((n === 0 && e.value === "") || e.value != n) && (e.value = "" + n)
      : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  t.hasOwnProperty("value")
    ? Di(e, t.type, n)
    : t.hasOwnProperty("defaultValue") && Di(e, t.type, St(t.defaultValue)),
    t.checked == null &&
      t.defaultChecked != null &&
      (e.defaultChecked = !!t.defaultChecked);
}
function Ds(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (
      !(
        (r !== "submit" && r !== "reset") ||
        (t.value !== void 0 && t.value !== null)
      )
    )
      return;
    (t = "" + e._wrapperState.initialValue),
      n || t === e.value || (e.value = t),
      (e.defaultValue = t);
  }
  (n = e.name),
    n !== "" && (e.name = ""),
    (e.defaultChecked = !!e._wrapperState.initialChecked),
    n !== "" && (e.name = n);
}
function Di(e, t, n) {
  (t !== "number" || tl(e.ownerDocument) !== e) &&
    (n == null
      ? (e.defaultValue = "" + e._wrapperState.initialValue)
      : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var Bn = Array.isArray;
function an(e, t, n, r) {
  if (((e = e.options), t)) {
    t = {};
    for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
    for (n = 0; n < e.length; n++)
      (l = t.hasOwnProperty("$" + e[n].value)),
        e[n].selected !== l && (e[n].selected = l),
        l && r && (e[n].defaultSelected = !0);
  } else {
    for (n = "" + St(n), t = null, l = 0; l < e.length; l++) {
      if (e[l].value === n) {
        (e[l].selected = !0), r && (e[l].defaultSelected = !0);
        return;
      }
      t !== null || e[l].disabled || (t = e[l]);
    }
    t !== null && (t.selected = !0);
  }
}
function Ii(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(S(91));
  return K({}, t, {
    value: void 0,
    defaultValue: void 0,
    children: "" + e._wrapperState.initialValue,
  });
}
function Is(e, t) {
  var n = t.value;
  if (n == null) {
    if (((n = t.children), (t = t.defaultValue), n != null)) {
      if (t != null) throw Error(S(92));
      if (Bn(n)) {
        if (1 < n.length) throw Error(S(93));
        n = n[0];
      }
      t = n;
    }
    t == null && (t = ""), (n = t);
  }
  e._wrapperState = { initialValue: St(n) };
}
function gu(e, t) {
  var n = St(t.value),
    r = St(t.defaultValue);
  n != null &&
    ((n = "" + n),
    n !== e.value && (e.value = n),
    t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)),
    r != null && (e.defaultValue = "" + r);
}
function As(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function yu(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function Ai(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml"
    ? yu(t)
    : e === "http://www.w3.org/2000/svg" && t === "foreignObject"
    ? "http://www.w3.org/1999/xhtml"
    : e;
}
var Pr,
  xu = (function (e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction
      ? function (t, n, r, l) {
          MSApp.execUnsafeLocalFunction(function () {
            return e(t, n, r, l);
          });
        }
      : e;
  })(function (e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e)
      e.innerHTML = t;
    else {
      for (
        Pr = Pr || document.createElement("div"),
          Pr.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>",
          t = Pr.firstChild;
        e.firstChild;

      )
        e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
function Zn(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var Wn = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0,
  },
  af = ["Webkit", "ms", "Moz", "O"];
Object.keys(Wn).forEach(function (e) {
  af.forEach(function (t) {
    (t = t + e.charAt(0).toUpperCase() + e.substring(1)), (Wn[t] = Wn[e]);
  });
});
function wu(e, t, n) {
  return t == null || typeof t == "boolean" || t === ""
    ? ""
    : n || typeof t != "number" || t === 0 || (Wn.hasOwnProperty(e) && Wn[e])
    ? ("" + t).trim()
    : t + "px";
}
function ju(e, t) {
  e = e.style;
  for (var n in t)
    if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0,
        l = wu(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : (e[n] = l);
    }
}
var uf = K(
  { menuitem: !0 },
  {
    area: !0,
    base: !0,
    br: !0,
    col: !0,
    embed: !0,
    hr: !0,
    img: !0,
    input: !0,
    keygen: !0,
    link: !0,
    meta: !0,
    param: !0,
    source: !0,
    track: !0,
    wbr: !0,
  }
);
function Bi(e, t) {
  if (t) {
    if (uf[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
      throw Error(S(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(S(60));
      if (
        typeof t.dangerouslySetInnerHTML != "object" ||
        !("__html" in t.dangerouslySetInnerHTML)
      )
        throw Error(S(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(S(62));
  }
}
function $i(e, t) {
  if (e.indexOf("-") === -1) return typeof t.is == "string";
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
var Ui = null;
function Bo(e) {
  return (
    (e = e.target || e.srcElement || window),
    e.correspondingUseElement && (e = e.correspondingUseElement),
    e.nodeType === 3 ? e.parentNode : e
  );
}
var Wi = null,
  un = null,
  cn = null;
function Bs(e) {
  if ((e = xr(e))) {
    if (typeof Wi != "function") throw Error(S(280));
    var t = e.stateNode;
    t && ((t = Tl(t)), Wi(e.stateNode, e.type, t));
  }
}
function ku(e) {
  un ? (cn ? cn.push(e) : (cn = [e])) : (un = e);
}
function Su() {
  if (un) {
    var e = un,
      t = cn;
    if (((cn = un = null), Bs(e), t)) for (e = 0; e < t.length; e++) Bs(t[e]);
  }
}
function Cu(e, t) {
  return e(t);
}
function Nu() {}
var ni = !1;
function Eu(e, t, n) {
  if (ni) return e(t, n);
  ni = !0;
  try {
    return Cu(e, t, n);
  } finally {
    (ni = !1), (un !== null || cn !== null) && (Nu(), Su());
  }
}
function bn(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var r = Tl(n);
  if (r === null) return null;
  n = r[t];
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
      (r = !r.disabled) ||
        ((e = e.type),
        (r = !(
          e === "button" ||
          e === "input" ||
          e === "select" ||
          e === "textarea"
        ))),
        (e = !r);
      break e;
    default:
      e = !1;
  }
  if (e) return null;
  if (n && typeof n != "function") throw Error(S(231, t, typeof n));
  return n;
}
var Vi = !1;
if (et)
  try {
    var Rn = {};
    Object.defineProperty(Rn, "passive", {
      get: function () {
        Vi = !0;
      },
    }),
      window.addEventListener("test", Rn, Rn),
      window.removeEventListener("test", Rn, Rn);
  } catch {
    Vi = !1;
  }
function cf(e, t, n, r, l, i, s, a, u) {
  var c = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, c);
  } catch (m) {
    this.onError(m);
  }
}
var Vn = !1,
  nl = null,
  rl = !1,
  Hi = null,
  df = {
    onError: function (e) {
      (Vn = !0), (nl = e);
    },
  };
function ff(e, t, n, r, l, i, s, a, u) {
  (Vn = !1), (nl = null), cf.apply(df, arguments);
}
function pf(e, t, n, r, l, i, s, a, u) {
  if ((ff.apply(this, arguments), Vn)) {
    if (Vn) {
      var c = nl;
      (Vn = !1), (nl = null);
    } else throw Error(S(198));
    rl || ((rl = !0), (Hi = c));
  }
}
function Qt(e) {
  var t = e,
    n = e;
  if (e.alternate) for (; t.return; ) t = t.return;
  else {
    e = t;
    do (t = e), t.flags & 4098 && (n = t.return), (e = t.return);
    while (e);
  }
  return t.tag === 3 ? n : null;
}
function Pu(e) {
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
function $s(e) {
  if (Qt(e) !== e) throw Error(S(188));
}
function hf(e) {
  var t = e.alternate;
  if (!t) {
    if (((t = Qt(e)), t === null)) throw Error(S(188));
    return t !== e ? null : e;
  }
  for (var n = e, r = t; ; ) {
    var l = n.return;
    if (l === null) break;
    var i = l.alternate;
    if (i === null) {
      if (((r = l.return), r !== null)) {
        n = r;
        continue;
      }
      break;
    }
    if (l.child === i.child) {
      for (i = l.child; i; ) {
        if (i === n) return $s(l), e;
        if (i === r) return $s(l), t;
        i = i.sibling;
      }
      throw Error(S(188));
    }
    if (n.return !== r.return) (n = l), (r = i);
    else {
      for (var s = !1, a = l.child; a; ) {
        if (a === n) {
          (s = !0), (n = l), (r = i);
          break;
        }
        if (a === r) {
          (s = !0), (r = l), (n = i);
          break;
        }
        a = a.sibling;
      }
      if (!s) {
        for (a = i.child; a; ) {
          if (a === n) {
            (s = !0), (n = i), (r = l);
            break;
          }
          if (a === r) {
            (s = !0), (r = i), (n = l);
            break;
          }
          a = a.sibling;
        }
        if (!s) throw Error(S(189));
      }
    }
    if (n.alternate !== r) throw Error(S(190));
  }
  if (n.tag !== 3) throw Error(S(188));
  return n.stateNode.current === n ? e : t;
}
function _u(e) {
  return (e = hf(e)), e !== null ? Lu(e) : null;
}
function Lu(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var t = Lu(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var Ru = Ne.unstable_scheduleCallback,
  Us = Ne.unstable_cancelCallback,
  mf = Ne.unstable_shouldYield,
  vf = Ne.unstable_requestPaint,
  q = Ne.unstable_now,
  gf = Ne.unstable_getCurrentPriorityLevel,
  $o = Ne.unstable_ImmediatePriority,
  Mu = Ne.unstable_UserBlockingPriority,
  ll = Ne.unstable_NormalPriority,
  yf = Ne.unstable_LowPriority,
  zu = Ne.unstable_IdlePriority,
  Ll = null,
  Ke = null;
function xf(e) {
  if (Ke && typeof Ke.onCommitFiberRoot == "function")
    try {
      Ke.onCommitFiberRoot(Ll, e, void 0, (e.current.flags & 128) === 128);
    } catch {}
}
var Be = Math.clz32 ? Math.clz32 : kf,
  wf = Math.log,
  jf = Math.LN2;
function kf(e) {
  return (e >>>= 0), e === 0 ? 32 : (31 - ((wf(e) / jf) | 0)) | 0;
}
var _r = 64,
  Lr = 4194304;
function $n(e) {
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
      return e & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return e & 130023424;
    case 134217728:
      return 134217728;
    case 268435456:
      return 268435456;
    case 536870912:
      return 536870912;
    case 1073741824:
      return 1073741824;
    default:
      return e;
  }
}
function il(e, t) {
  var n = e.pendingLanes;
  if (n === 0) return 0;
  var r = 0,
    l = e.suspendedLanes,
    i = e.pingedLanes,
    s = n & 268435455;
  if (s !== 0) {
    var a = s & ~l;
    a !== 0 ? (r = $n(a)) : ((i &= s), i !== 0 && (r = $n(i)));
  } else (s = n & ~l), s !== 0 ? (r = $n(s)) : i !== 0 && (r = $n(i));
  if (r === 0) return 0;
  if (
    t !== 0 &&
    t !== r &&
    !(t & l) &&
    ((l = r & -r), (i = t & -t), l >= i || (l === 16 && (i & 4194240) !== 0))
  )
    return t;
  if ((r & 4 && (r |= n & 16), (t = e.entangledLanes), t !== 0))
    for (e = e.entanglements, t &= r; 0 < t; )
      (n = 31 - Be(t)), (l = 1 << n), (r |= e[n]), (t &= ~l);
  return r;
}
function Sf(e, t) {
  switch (e) {
    case 1:
    case 2:
    case 4:
      return t + 250;
    case 8:
    case 16:
    case 32:
    case 64:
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
    case 67108864:
      return -1;
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
      return -1;
    default:
      return -1;
  }
}
function Cf(e, t) {
  for (
    var n = e.suspendedLanes,
      r = e.pingedLanes,
      l = e.expirationTimes,
      i = e.pendingLanes;
    0 < i;

  ) {
    var s = 31 - Be(i),
      a = 1 << s,
      u = l[s];
    u === -1
      ? (!(a & n) || a & r) && (l[s] = Sf(a, t))
      : u <= t && (e.expiredLanes |= a),
      (i &= ~a);
  }
}
function Qi(e) {
  return (
    (e = e.pendingLanes & -1073741825),
    e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
  );
}
function Tu() {
  var e = _r;
  return (_r <<= 1), !(_r & 4194240) && (_r = 64), e;
}
function ri(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function gr(e, t, n) {
  (e.pendingLanes |= t),
    t !== 536870912 && ((e.suspendedLanes = 0), (e.pingedLanes = 0)),
    (e = e.eventTimes),
    (t = 31 - Be(t)),
    (e[t] = n);
}
function Nf(e, t) {
  var n = e.pendingLanes & ~t;
  (e.pendingLanes = t),
    (e.suspendedLanes = 0),
    (e.pingedLanes = 0),
    (e.expiredLanes &= t),
    (e.mutableReadLanes &= t),
    (e.entangledLanes &= t),
    (t = e.entanglements);
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var l = 31 - Be(n),
      i = 1 << l;
    (t[l] = 0), (r[l] = -1), (e[l] = -1), (n &= ~i);
  }
}
function Uo(e, t) {
  var n = (e.entangledLanes |= t);
  for (e = e.entanglements; n; ) {
    var r = 31 - Be(n),
      l = 1 << r;
    (l & t) | (e[r] & t) && (e[r] |= t), (n &= ~l);
  }
}
var A = 0;
function Fu(e) {
  return (e &= -e), 1 < e ? (4 < e ? (e & 268435455 ? 16 : 536870912) : 4) : 1;
}
var Ou,
  Wo,
  Du,
  Iu,
  Au,
  Ki = !1,
  Rr = [],
  ht = null,
  mt = null,
  vt = null,
  er = new Map(),
  tr = new Map(),
  ut = [],
  Ef =
    "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(
      " "
    );
function Ws(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      ht = null;
      break;
    case "dragenter":
    case "dragleave":
      mt = null;
      break;
    case "mouseover":
    case "mouseout":
      vt = null;
      break;
    case "pointerover":
    case "pointerout":
      er.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      tr.delete(t.pointerId);
  }
}
function Mn(e, t, n, r, l, i) {
  return e === null || e.nativeEvent !== i
    ? ((e = {
        blockedOn: t,
        domEventName: n,
        eventSystemFlags: r,
        nativeEvent: i,
        targetContainers: [l],
      }),
      t !== null && ((t = xr(t)), t !== null && Wo(t)),
      e)
    : ((e.eventSystemFlags |= r),
      (t = e.targetContainers),
      l !== null && t.indexOf(l) === -1 && t.push(l),
      e);
}
function Pf(e, t, n, r, l) {
  switch (t) {
    case "focusin":
      return (ht = Mn(ht, e, t, n, r, l)), !0;
    case "dragenter":
      return (mt = Mn(mt, e, t, n, r, l)), !0;
    case "mouseover":
      return (vt = Mn(vt, e, t, n, r, l)), !0;
    case "pointerover":
      var i = l.pointerId;
      return er.set(i, Mn(er.get(i) || null, e, t, n, r, l)), !0;
    case "gotpointercapture":
      return (
        (i = l.pointerId), tr.set(i, Mn(tr.get(i) || null, e, t, n, r, l)), !0
      );
  }
  return !1;
}
function Bu(e) {
  var t = Tt(e.target);
  if (t !== null) {
    var n = Qt(t);
    if (n !== null) {
      if (((t = n.tag), t === 13)) {
        if (((t = Pu(n)), t !== null)) {
          (e.blockedOn = t),
            Au(e.priority, function () {
              Du(n);
            });
          return;
        }
      } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
        e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
        return;
      }
    }
  }
  e.blockedOn = null;
}
function Hr(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = Gi(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      (Ui = r), n.target.dispatchEvent(r), (Ui = null);
    } else return (t = xr(n)), t !== null && Wo(t), (e.blockedOn = n), !1;
    t.shift();
  }
  return !0;
}
function Vs(e, t, n) {
  Hr(e) && n.delete(t);
}
function _f() {
  (Ki = !1),
    ht !== null && Hr(ht) && (ht = null),
    mt !== null && Hr(mt) && (mt = null),
    vt !== null && Hr(vt) && (vt = null),
    er.forEach(Vs),
    tr.forEach(Vs);
}
function zn(e, t) {
  e.blockedOn === t &&
    ((e.blockedOn = null),
    Ki ||
      ((Ki = !0),
      Ne.unstable_scheduleCallback(Ne.unstable_NormalPriority, _f)));
}
function nr(e) {
  function t(l) {
    return zn(l, e);
  }
  if (0 < Rr.length) {
    zn(Rr[0], e);
    for (var n = 1; n < Rr.length; n++) {
      var r = Rr[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (
    ht !== null && zn(ht, e),
      mt !== null && zn(mt, e),
      vt !== null && zn(vt, e),
      er.forEach(t),
      tr.forEach(t),
      n = 0;
    n < ut.length;
    n++
  )
    (r = ut[n]), r.blockedOn === e && (r.blockedOn = null);
  for (; 0 < ut.length && ((n = ut[0]), n.blockedOn === null); )
    Bu(n), n.blockedOn === null && ut.shift();
}
var dn = lt.ReactCurrentBatchConfig,
  ol = !0;
function Lf(e, t, n, r) {
  var l = A,
    i = dn.transition;
  dn.transition = null;
  try {
    (A = 1), Vo(e, t, n, r);
  } finally {
    (A = l), (dn.transition = i);
  }
}
function Rf(e, t, n, r) {
  var l = A,
    i = dn.transition;
  dn.transition = null;
  try {
    (A = 4), Vo(e, t, n, r);
  } finally {
    (A = l), (dn.transition = i);
  }
}
function Vo(e, t, n, r) {
  if (ol) {
    var l = Gi(e, t, n, r);
    if (l === null) pi(e, t, r, sl, n), Ws(e, r);
    else if (Pf(l, e, t, n, r)) r.stopPropagation();
    else if ((Ws(e, r), t & 4 && -1 < Ef.indexOf(e))) {
      for (; l !== null; ) {
        var i = xr(l);
        if (
          (i !== null && Ou(i),
          (i = Gi(e, t, n, r)),
          i === null && pi(e, t, r, sl, n),
          i === l)
        )
          break;
        l = i;
      }
      l !== null && r.stopPropagation();
    } else pi(e, t, r, null, n);
  }
}
var sl = null;
function Gi(e, t, n, r) {
  if (((sl = null), (e = Bo(r)), (e = Tt(e)), e !== null))
    if (((t = Qt(e)), t === null)) e = null;
    else if (((n = t.tag), n === 13)) {
      if (((e = Pu(t)), e !== null)) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated)
        return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
  return (sl = e), null;
}
function $u(e) {
  switch (e) {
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
      return 1;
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
    case "toggle":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
      return 4;
    case "message":
      switch (gf()) {
        case $o:
          return 1;
        case Mu:
          return 4;
        case ll:
        case yf:
          return 16;
        case zu:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var dt = null,
  Ho = null,
  Qr = null;
function Uu() {
  if (Qr) return Qr;
  var e,
    t = Ho,
    n = t.length,
    r,
    l = "value" in dt ? dt.value : dt.textContent,
    i = l.length;
  for (e = 0; e < n && t[e] === l[e]; e++);
  var s = n - e;
  for (r = 1; r <= s && t[n - r] === l[i - r]; r++);
  return (Qr = l.slice(e, 1 < r ? 1 - r : void 0));
}
function Kr(e) {
  var t = e.keyCode;
  return (
    "charCode" in e
      ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
      : (e = t),
    e === 10 && (e = 13),
    32 <= e || e === 13 ? e : 0
  );
}
function Mr() {
  return !0;
}
function Hs() {
  return !1;
}
function Pe(e) {
  function t(n, r, l, i, s) {
    (this._reactName = n),
      (this._targetInst = l),
      (this.type = r),
      (this.nativeEvent = i),
      (this.target = s),
      (this.currentTarget = null);
    for (var a in e)
      e.hasOwnProperty(a) && ((n = e[a]), (this[a] = n ? n(i) : i[a]));
    return (
      (this.isDefaultPrevented = (
        i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1
      )
        ? Mr
        : Hs),
      (this.isPropagationStopped = Hs),
      this
    );
  }
  return (
    K(t.prototype, {
      preventDefault: function () {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n &&
          (n.preventDefault
            ? n.preventDefault()
            : typeof n.returnValue != "unknown" && (n.returnValue = !1),
          (this.isDefaultPrevented = Mr));
      },
      stopPropagation: function () {
        var n = this.nativeEvent;
        n &&
          (n.stopPropagation
            ? n.stopPropagation()
            : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
          (this.isPropagationStopped = Mr));
      },
      persist: function () {},
      isPersistent: Mr,
    }),
    t
  );
}
var Cn = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function (e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0,
  },
  Qo = Pe(Cn),
  yr = K({}, Cn, { view: 0, detail: 0 }),
  Mf = Pe(yr),
  li,
  ii,
  Tn,
  Rl = K({}, yr, {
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
    getModifierState: Ko,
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
        : (e !== Tn &&
            (Tn && e.type === "mousemove"
              ? ((li = e.screenX - Tn.screenX), (ii = e.screenY - Tn.screenY))
              : (ii = li = 0),
            (Tn = e)),
          li);
    },
    movementY: function (e) {
      return "movementY" in e ? e.movementY : ii;
    },
  }),
  Qs = Pe(Rl),
  zf = K({}, Rl, { dataTransfer: 0 }),
  Tf = Pe(zf),
  Ff = K({}, yr, { relatedTarget: 0 }),
  oi = Pe(Ff),
  Of = K({}, Cn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
  Df = Pe(Of),
  If = K({}, Cn, {
    clipboardData: function (e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    },
  }),
  Af = Pe(If),
  Bf = K({}, Cn, { data: 0 }),
  Ks = Pe(Bf),
  $f = {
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
  Uf = {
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
  Wf = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey",
  };
function Vf(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = Wf[e]) ? !!t[e] : !1;
}
function Ko() {
  return Vf;
}
var Hf = K({}, yr, {
    key: function (e) {
      if (e.key) {
        var t = $f[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress"
        ? ((e = Kr(e)), e === 13 ? "Enter" : String.fromCharCode(e))
        : e.type === "keydown" || e.type === "keyup"
        ? Uf[e.keyCode] || "Unidentified"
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
    getModifierState: Ko,
    charCode: function (e) {
      return e.type === "keypress" ? Kr(e) : 0;
    },
    keyCode: function (e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function (e) {
      return e.type === "keypress"
        ? Kr(e)
        : e.type === "keydown" || e.type === "keyup"
        ? e.keyCode
        : 0;
    },
  }),
  Qf = Pe(Hf),
  Kf = K({}, Rl, {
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
  Gs = Pe(Kf),
  Gf = K({}, yr, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Ko,
  }),
  Xf = Pe(Gf),
  Yf = K({}, Cn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
  qf = Pe(Yf),
  Jf = K({}, Rl, {
    deltaX: function (e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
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
  Zf = Pe(Jf),
  bf = [9, 13, 27, 32],
  Go = et && "CompositionEvent" in window,
  Hn = null;
et && "documentMode" in document && (Hn = document.documentMode);
var ep = et && "TextEvent" in window && !Hn,
  Wu = et && (!Go || (Hn && 8 < Hn && 11 >= Hn)),
  Xs = " ",
  Ys = !1;
function Vu(e, t) {
  switch (e) {
    case "keyup":
      return bf.indexOf(t.keyCode) !== -1;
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
function Hu(e) {
  return (e = e.detail), typeof e == "object" && "data" in e ? e.data : null;
}
var Jt = !1;
function tp(e, t) {
  switch (e) {
    case "compositionend":
      return Hu(t);
    case "keypress":
      return t.which !== 32 ? null : ((Ys = !0), Xs);
    case "textInput":
      return (e = t.data), e === Xs && Ys ? null : e;
    default:
      return null;
  }
}
function np(e, t) {
  if (Jt)
    return e === "compositionend" || (!Go && Vu(e, t))
      ? ((e = Uu()), (Qr = Ho = dt = null), (Jt = !1), e)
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
      return Wu && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var rp = {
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
function qs(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!rp[e.type] : t === "textarea";
}
function Qu(e, t, n, r) {
  ku(r),
    (t = al(t, "onChange")),
    0 < t.length &&
      ((n = new Qo("onChange", "change", null, n, r)),
      e.push({ event: n, listeners: t }));
}
var Qn = null,
  rr = null;
function lp(e) {
  nc(e, 0);
}
function Ml(e) {
  var t = en(e);
  if (mu(t)) return e;
}
function ip(e, t) {
  if (e === "change") return t;
}
var Ku = !1;
if (et) {
  var si;
  if (et) {
    var ai = "oninput" in document;
    if (!ai) {
      var Js = document.createElement("div");
      Js.setAttribute("oninput", "return;"),
        (ai = typeof Js.oninput == "function");
    }
    si = ai;
  } else si = !1;
  Ku = si && (!document.documentMode || 9 < document.documentMode);
}
function Zs() {
  Qn && (Qn.detachEvent("onpropertychange", Gu), (rr = Qn = null));
}
function Gu(e) {
  if (e.propertyName === "value" && Ml(rr)) {
    var t = [];
    Qu(t, rr, e, Bo(e)), Eu(lp, t);
  }
}
function op(e, t, n) {
  e === "focusin"
    ? (Zs(), (Qn = t), (rr = n), Qn.attachEvent("onpropertychange", Gu))
    : e === "focusout" && Zs();
}
function sp(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown")
    return Ml(rr);
}
function ap(e, t) {
  if (e === "click") return Ml(t);
}
function up(e, t) {
  if (e === "input" || e === "change") return Ml(t);
}
function cp(e, t) {
  return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
}
var Ue = typeof Object.is == "function" ? Object.is : cp;
function lr(e, t) {
  if (Ue(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null)
    return !1;
  var n = Object.keys(e),
    r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (r = 0; r < n.length; r++) {
    var l = n[r];
    if (!Li.call(t, l) || !Ue(e[l], t[l])) return !1;
  }
  return !0;
}
function bs(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function ea(e, t) {
  var n = bs(e);
  e = 0;
  for (var r; n; ) {
    if (n.nodeType === 3) {
      if (((r = e + n.textContent.length), e <= t && r >= t))
        return { node: n, offset: t - e };
      e = r;
    }
    e: {
      for (; n; ) {
        if (n.nextSibling) {
          n = n.nextSibling;
          break e;
        }
        n = n.parentNode;
      }
      n = void 0;
    }
    n = bs(n);
  }
}
function Xu(e, t) {
  return e && t
    ? e === t
      ? !0
      : e && e.nodeType === 3
      ? !1
      : t && t.nodeType === 3
      ? Xu(e, t.parentNode)
      : "contains" in e
      ? e.contains(t)
      : e.compareDocumentPosition
      ? !!(e.compareDocumentPosition(t) & 16)
      : !1
    : !1;
}
function Yu() {
  for (var e = window, t = tl(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n) e = t.contentWindow;
    else break;
    t = tl(e.document);
  }
  return t;
}
function Xo(e) {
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
function dp(e) {
  var t = Yu(),
    n = e.focusedElem,
    r = e.selectionRange;
  if (
    t !== n &&
    n &&
    n.ownerDocument &&
    Xu(n.ownerDocument.documentElement, n)
  ) {
    if (r !== null && Xo(n)) {
      if (
        ((t = r.start),
        (e = r.end),
        e === void 0 && (e = t),
        "selectionStart" in n)
      )
        (n.selectionStart = t), (n.selectionEnd = Math.min(e, n.value.length));
      else if (
        ((e = ((t = n.ownerDocument || document) && t.defaultView) || window),
        e.getSelection)
      ) {
        e = e.getSelection();
        var l = n.textContent.length,
          i = Math.min(r.start, l);
        (r = r.end === void 0 ? i : Math.min(r.end, l)),
          !e.extend && i > r && ((l = r), (r = i), (i = l)),
          (l = ea(n, i));
        var s = ea(n, r);
        l &&
          s &&
          (e.rangeCount !== 1 ||
            e.anchorNode !== l.node ||
            e.anchorOffset !== l.offset ||
            e.focusNode !== s.node ||
            e.focusOffset !== s.offset) &&
          ((t = t.createRange()),
          t.setStart(l.node, l.offset),
          e.removeAllRanges(),
          i > r
            ? (e.addRange(t), e.extend(s.node, s.offset))
            : (t.setEnd(s.node, s.offset), e.addRange(t)));
      }
    }
    for (t = [], e = n; (e = e.parentNode); )
      e.nodeType === 1 &&
        t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
    for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++)
      (e = t[n]),
        (e.element.scrollLeft = e.left),
        (e.element.scrollTop = e.top);
  }
}
var fp = et && "documentMode" in document && 11 >= document.documentMode,
  Zt = null,
  Xi = null,
  Kn = null,
  Yi = !1;
function ta(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  Yi ||
    Zt == null ||
    Zt !== tl(r) ||
    ((r = Zt),
    "selectionStart" in r && Xo(r)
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
    (Kn && lr(Kn, r)) ||
      ((Kn = r),
      (r = al(Xi, "onSelect")),
      0 < r.length &&
        ((t = new Qo("onSelect", "select", null, t, n)),
        e.push({ event: t, listeners: r }),
        (t.target = Zt))));
}
function zr(e, t) {
  var n = {};
  return (
    (n[e.toLowerCase()] = t.toLowerCase()),
    (n["Webkit" + e] = "webkit" + t),
    (n["Moz" + e] = "moz" + t),
    n
  );
}
var bt = {
    animationend: zr("Animation", "AnimationEnd"),
    animationiteration: zr("Animation", "AnimationIteration"),
    animationstart: zr("Animation", "AnimationStart"),
    transitionend: zr("Transition", "TransitionEnd"),
  },
  ui = {},
  qu = {};
et &&
  ((qu = document.createElement("div").style),
  "AnimationEvent" in window ||
    (delete bt.animationend.animation,
    delete bt.animationiteration.animation,
    delete bt.animationstart.animation),
  "TransitionEvent" in window || delete bt.transitionend.transition);
function zl(e) {
  if (ui[e]) return ui[e];
  if (!bt[e]) return e;
  var t = bt[e],
    n;
  for (n in t) if (t.hasOwnProperty(n) && n in qu) return (ui[e] = t[n]);
  return e;
}
var Ju = zl("animationend"),
  Zu = zl("animationiteration"),
  bu = zl("animationstart"),
  ec = zl("transitionend"),
  tc = new Map(),
  na =
    "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
      " "
    );
function Nt(e, t) {
  tc.set(e, t), Ht(t, [e]);
}
for (var ci = 0; ci < na.length; ci++) {
  var di = na[ci],
    pp = di.toLowerCase(),
    hp = di[0].toUpperCase() + di.slice(1);
  Nt(pp, "on" + hp);
}
Nt(Ju, "onAnimationEnd");
Nt(Zu, "onAnimationIteration");
Nt(bu, "onAnimationStart");
Nt("dblclick", "onDoubleClick");
Nt("focusin", "onFocus");
Nt("focusout", "onBlur");
Nt(ec, "onTransitionEnd");
hn("onMouseEnter", ["mouseout", "mouseover"]);
hn("onMouseLeave", ["mouseout", "mouseover"]);
hn("onPointerEnter", ["pointerout", "pointerover"]);
hn("onPointerLeave", ["pointerout", "pointerover"]);
Ht(
  "onChange",
  "change click focusin focusout input keydown keyup selectionchange".split(" ")
);
Ht(
  "onSelect",
  "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
    " "
  )
);
Ht("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
Ht(
  "onCompositionEnd",
  "compositionend focusout keydown keypress keyup mousedown".split(" ")
);
Ht(
  "onCompositionStart",
  "compositionstart focusout keydown keypress keyup mousedown".split(" ")
);
Ht(
  "onCompositionUpdate",
  "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
);
var Un =
    "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
      " "
    ),
  mp = new Set("cancel close invalid load scroll toggle".split(" ").concat(Un));
function ra(e, t, n) {
  var r = e.type || "unknown-event";
  (e.currentTarget = n), pf(r, t, void 0, e), (e.currentTarget = null);
}
function nc(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n],
      l = r.event;
    r = r.listeners;
    e: {
      var i = void 0;
      if (t)
        for (var s = r.length - 1; 0 <= s; s--) {
          var a = r[s],
            u = a.instance,
            c = a.currentTarget;
          if (((a = a.listener), u !== i && l.isPropagationStopped())) break e;
          ra(l, a, c), (i = u);
        }
      else
        for (s = 0; s < r.length; s++) {
          if (
            ((a = r[s]),
            (u = a.instance),
            (c = a.currentTarget),
            (a = a.listener),
            u !== i && l.isPropagationStopped())
          )
            break e;
          ra(l, a, c), (i = u);
        }
    }
  }
  if (rl) throw ((e = Hi), (rl = !1), (Hi = null), e);
}
function $(e, t) {
  var n = t[eo];
  n === void 0 && (n = t[eo] = new Set());
  var r = e + "__bubble";
  n.has(r) || (rc(t, e, 2, !1), n.add(r));
}
function fi(e, t, n) {
  var r = 0;
  t && (r |= 4), rc(n, e, r, t);
}
var Tr = "_reactListening" + Math.random().toString(36).slice(2);
function ir(e) {
  if (!e[Tr]) {
    (e[Tr] = !0),
      cu.forEach(function (n) {
        n !== "selectionchange" && (mp.has(n) || fi(n, !1, e), fi(n, !0, e));
      });
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[Tr] || ((t[Tr] = !0), fi("selectionchange", !1, t));
  }
}
function rc(e, t, n, r) {
  switch ($u(t)) {
    case 1:
      var l = Lf;
      break;
    case 4:
      l = Rf;
      break;
    default:
      l = Vo;
  }
  (n = l.bind(null, t, n, e)),
    (l = void 0),
    !Vi ||
      (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
      (l = !0),
    r
      ? l !== void 0
        ? e.addEventListener(t, n, { capture: !0, passive: l })
        : e.addEventListener(t, n, !0)
      : l !== void 0
      ? e.addEventListener(t, n, { passive: l })
      : e.addEventListener(t, n, !1);
}
function pi(e, t, n, r, l) {
  var i = r;
  if (!(t & 1) && !(t & 2) && r !== null)
    e: for (;;) {
      if (r === null) return;
      var s = r.tag;
      if (s === 3 || s === 4) {
        var a = r.stateNode.containerInfo;
        if (a === l || (a.nodeType === 8 && a.parentNode === l)) break;
        if (s === 4)
          for (s = r.return; s !== null; ) {
            var u = s.tag;
            if (
              (u === 3 || u === 4) &&
              ((u = s.stateNode.containerInfo),
              u === l || (u.nodeType === 8 && u.parentNode === l))
            )
              return;
            s = s.return;
          }
        for (; a !== null; ) {
          if (((s = Tt(a)), s === null)) return;
          if (((u = s.tag), u === 5 || u === 6)) {
            r = i = s;
            continue e;
          }
          a = a.parentNode;
        }
      }
      r = r.return;
    }
  Eu(function () {
    var c = i,
      m = Bo(n),
      f = [];
    e: {
      var v = tc.get(e);
      if (v !== void 0) {
        var x = Qo,
          y = e;
        switch (e) {
          case "keypress":
            if (Kr(n) === 0) break e;
          case "keydown":
          case "keyup":
            x = Qf;
            break;
          case "focusin":
            (y = "focus"), (x = oi);
            break;
          case "focusout":
            (y = "blur"), (x = oi);
            break;
          case "beforeblur":
          case "afterblur":
            x = oi;
            break;
          case "click":
            if (n.button === 2) break e;
          case "auxclick":
          case "dblclick":
          case "mousedown":
          case "mousemove":
          case "mouseup":
          case "mouseout":
          case "mouseover":
          case "contextmenu":
            x = Qs;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            x = Tf;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            x = Xf;
            break;
          case Ju:
          case Zu:
          case bu:
            x = Df;
            break;
          case ec:
            x = qf;
            break;
          case "scroll":
            x = Mf;
            break;
          case "wheel":
            x = Zf;
            break;
          case "copy":
          case "cut":
          case "paste":
            x = Af;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            x = Gs;
        }
        var k = (t & 4) !== 0,
          j = !k && e === "scroll",
          p = k ? (v !== null ? v + "Capture" : null) : v;
        k = [];
        for (var d = c, h; d !== null; ) {
          h = d;
          var g = h.stateNode;
          if (
            (h.tag === 5 &&
              g !== null &&
              ((h = g),
              p !== null && ((g = bn(d, p)), g != null && k.push(or(d, g, h)))),
            j)
          )
            break;
          d = d.return;
        }
        0 < k.length &&
          ((v = new x(v, y, null, n, m)), f.push({ event: v, listeners: k }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (
          ((v = e === "mouseover" || e === "pointerover"),
          (x = e === "mouseout" || e === "pointerout"),
          v &&
            n !== Ui &&
            (y = n.relatedTarget || n.fromElement) &&
            (Tt(y) || y[tt]))
        )
          break e;
        if (
          (x || v) &&
          ((v =
            m.window === m
              ? m
              : (v = m.ownerDocument)
              ? v.defaultView || v.parentWindow
              : window),
          x
            ? ((y = n.relatedTarget || n.toElement),
              (x = c),
              (y = y ? Tt(y) : null),
              y !== null &&
                ((j = Qt(y)), y !== j || (y.tag !== 5 && y.tag !== 6)) &&
                (y = null))
            : ((x = null), (y = c)),
          x !== y)
        ) {
          if (
            ((k = Qs),
            (g = "onMouseLeave"),
            (p = "onMouseEnter"),
            (d = "mouse"),
            (e === "pointerout" || e === "pointerover") &&
              ((k = Gs),
              (g = "onPointerLeave"),
              (p = "onPointerEnter"),
              (d = "pointer")),
            (j = x == null ? v : en(x)),
            (h = y == null ? v : en(y)),
            (v = new k(g, d + "leave", x, n, m)),
            (v.target = j),
            (v.relatedTarget = h),
            (g = null),
            Tt(m) === c &&
              ((k = new k(p, d + "enter", y, n, m)),
              (k.target = h),
              (k.relatedTarget = j),
              (g = k)),
            (j = g),
            x && y)
          )
            t: {
              for (k = x, p = y, d = 0, h = k; h; h = Gt(h)) d++;
              for (h = 0, g = p; g; g = Gt(g)) h++;
              for (; 0 < d - h; ) (k = Gt(k)), d--;
              for (; 0 < h - d; ) (p = Gt(p)), h--;
              for (; d--; ) {
                if (k === p || (p !== null && k === p.alternate)) break t;
                (k = Gt(k)), (p = Gt(p));
              }
              k = null;
            }
          else k = null;
          x !== null && la(f, v, x, k, !1),
            y !== null && j !== null && la(f, j, y, k, !0);
        }
      }
      e: {
        if (
          ((v = c ? en(c) : window),
          (x = v.nodeName && v.nodeName.toLowerCase()),
          x === "select" || (x === "input" && v.type === "file"))
        )
          var C = ip;
        else if (qs(v))
          if (Ku) C = up;
          else {
            C = sp;
            var _ = op;
          }
        else
          (x = v.nodeName) &&
            x.toLowerCase() === "input" &&
            (v.type === "checkbox" || v.type === "radio") &&
            (C = ap);
        if (C && (C = C(e, c))) {
          Qu(f, C, n, m);
          break e;
        }
        _ && _(e, v, c),
          e === "focusout" &&
            (_ = v._wrapperState) &&
            _.controlled &&
            v.type === "number" &&
            Di(v, "number", v.value);
      }
      switch (((_ = c ? en(c) : window), e)) {
        case "focusin":
          (qs(_) || _.contentEditable === "true") &&
            ((Zt = _), (Xi = c), (Kn = null));
          break;
        case "focusout":
          Kn = Xi = Zt = null;
          break;
        case "mousedown":
          Yi = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          (Yi = !1), ta(f, n, m);
          break;
        case "selectionchange":
          if (fp) break;
        case "keydown":
        case "keyup":
          ta(f, n, m);
      }
      var R;
      if (Go)
        e: {
          switch (e) {
            case "compositionstart":
              var N = "onCompositionStart";
              break e;
            case "compositionend":
              N = "onCompositionEnd";
              break e;
            case "compositionupdate":
              N = "onCompositionUpdate";
              break e;
          }
          N = void 0;
        }
      else
        Jt
          ? Vu(e, n) && (N = "onCompositionEnd")
          : e === "keydown" && n.keyCode === 229 && (N = "onCompositionStart");
      N &&
        (Wu &&
          n.locale !== "ko" &&
          (Jt || N !== "onCompositionStart"
            ? N === "onCompositionEnd" && Jt && (R = Uu())
            : ((dt = m),
              (Ho = "value" in dt ? dt.value : dt.textContent),
              (Jt = !0))),
        (_ = al(c, N)),
        0 < _.length &&
          ((N = new Ks(N, e, null, n, m)),
          f.push({ event: N, listeners: _ }),
          R ? (N.data = R) : ((R = Hu(n)), R !== null && (N.data = R)))),
        (R = ep ? tp(e, n) : np(e, n)) &&
          ((c = al(c, "onBeforeInput")),
          0 < c.length &&
            ((m = new Ks("onBeforeInput", "beforeinput", null, n, m)),
            f.push({ event: m, listeners: c }),
            (m.data = R)));
    }
    nc(f, t);
  });
}
function or(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function al(e, t) {
  for (var n = t + "Capture", r = []; e !== null; ) {
    var l = e,
      i = l.stateNode;
    l.tag === 5 &&
      i !== null &&
      ((l = i),
      (i = bn(e, n)),
      i != null && r.unshift(or(e, i, l)),
      (i = bn(e, t)),
      i != null && r.push(or(e, i, l))),
      (e = e.return);
  }
  return r;
}
function Gt(e) {
  if (e === null) return null;
  do e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function la(e, t, n, r, l) {
  for (var i = t._reactName, s = []; n !== null && n !== r; ) {
    var a = n,
      u = a.alternate,
      c = a.stateNode;
    if (u !== null && u === r) break;
    a.tag === 5 &&
      c !== null &&
      ((a = c),
      l
        ? ((u = bn(n, i)), u != null && s.unshift(or(n, u, a)))
        : l || ((u = bn(n, i)), u != null && s.push(or(n, u, a)))),
      (n = n.return);
  }
  s.length !== 0 && e.push({ event: t, listeners: s });
}
var vp = /\r\n?/g,
  gp = /\u0000|\uFFFD/g;
function ia(e) {
  return (typeof e == "string" ? e : "" + e)
    .replace(
      vp,
      `
`
    )
    .replace(gp, "");
}
function Fr(e, t, n) {
  if (((t = ia(t)), ia(e) !== t && n)) throw Error(S(425));
}
function ul() {}
var qi = null,
  Ji = null;
function Zi(e, t) {
  return (
    e === "textarea" ||
    e === "noscript" ||
    typeof t.children == "string" ||
    typeof t.children == "number" ||
    (typeof t.dangerouslySetInnerHTML == "object" &&
      t.dangerouslySetInnerHTML !== null &&
      t.dangerouslySetInnerHTML.__html != null)
  );
}
var bi = typeof setTimeout == "function" ? setTimeout : void 0,
  yp = typeof clearTimeout == "function" ? clearTimeout : void 0,
  oa = typeof Promise == "function" ? Promise : void 0,
  xp =
    typeof queueMicrotask == "function"
      ? queueMicrotask
      : typeof oa < "u"
      ? function (e) {
          return oa.resolve(null).then(e).catch(wp);
        }
      : bi;
function wp(e) {
  setTimeout(function () {
    throw e;
  });
}
function hi(e, t) {
  var n = t,
    r = 0;
  do {
    var l = n.nextSibling;
    if ((e.removeChild(n), l && l.nodeType === 8))
      if (((n = l.data), n === "/$")) {
        if (r === 0) {
          e.removeChild(l), nr(t);
          return;
        }
        r--;
      } else (n !== "$" && n !== "$?" && n !== "$!") || r++;
    n = l;
  } while (n);
  nr(t);
}
function gt(e) {
  for (; e != null; e = e.nextSibling) {
    var t = e.nodeType;
    if (t === 1 || t === 3) break;
    if (t === 8) {
      if (((t = e.data), t === "$" || t === "$!" || t === "$?")) break;
      if (t === "/$") return null;
    }
  }
  return e;
}
function sa(e) {
  e = e.previousSibling;
  for (var t = 0; e; ) {
    if (e.nodeType === 8) {
      var n = e.data;
      if (n === "$" || n === "$!" || n === "$?") {
        if (t === 0) return e;
        t--;
      } else n === "/$" && t++;
    }
    e = e.previousSibling;
  }
  return null;
}
var Nn = Math.random().toString(36).slice(2),
  Qe = "__reactFiber$" + Nn,
  sr = "__reactProps$" + Nn,
  tt = "__reactContainer$" + Nn,
  eo = "__reactEvents$" + Nn,
  jp = "__reactListeners$" + Nn,
  kp = "__reactHandles$" + Nn;
function Tt(e) {
  var t = e[Qe];
  if (t) return t;
  for (var n = e.parentNode; n; ) {
    if ((t = n[tt] || n[Qe])) {
      if (
        ((n = t.alternate),
        t.child !== null || (n !== null && n.child !== null))
      )
        for (e = sa(e); e !== null; ) {
          if ((n = e[Qe])) return n;
          e = sa(e);
        }
      return t;
    }
    (e = n), (n = e.parentNode);
  }
  return null;
}
function xr(e) {
  return (
    (e = e[Qe] || e[tt]),
    !e || (e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3) ? null : e
  );
}
function en(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(S(33));
}
function Tl(e) {
  return e[sr] || null;
}
var to = [],
  tn = -1;
function Et(e) {
  return { current: e };
}
function U(e) {
  0 > tn || ((e.current = to[tn]), (to[tn] = null), tn--);
}
function B(e, t) {
  tn++, (to[tn] = e.current), (e.current = t);
}
var Ct = {},
  ue = Et(Ct),
  ve = Et(!1),
  Bt = Ct;
function mn(e, t) {
  var n = e.type.contextTypes;
  if (!n) return Ct;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t)
    return r.__reactInternalMemoizedMaskedChildContext;
  var l = {},
    i;
  for (i in n) l[i] = t[i];
  return (
    r &&
      ((e = e.stateNode),
      (e.__reactInternalMemoizedUnmaskedChildContext = t),
      (e.__reactInternalMemoizedMaskedChildContext = l)),
    l
  );
}
function ge(e) {
  return (e = e.childContextTypes), e != null;
}
function cl() {
  U(ve), U(ue);
}
function aa(e, t, n) {
  if (ue.current !== Ct) throw Error(S(168));
  B(ue, t), B(ve, n);
}
function lc(e, t, n) {
  var r = e.stateNode;
  if (((t = t.childContextTypes), typeof r.getChildContext != "function"))
    return n;
  r = r.getChildContext();
  for (var l in r) if (!(l in t)) throw Error(S(108, of(e) || "Unknown", l));
  return K({}, n, r);
}
function dl(e) {
  return (
    (e =
      ((e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext) || Ct),
    (Bt = ue.current),
    B(ue, e),
    B(ve, ve.current),
    !0
  );
}
function ua(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(S(169));
  n
    ? ((e = lc(e, t, Bt)),
      (r.__reactInternalMemoizedMergedChildContext = e),
      U(ve),
      U(ue),
      B(ue, e))
    : U(ve),
    B(ve, n);
}
var qe = null,
  Fl = !1,
  mi = !1;
function ic(e) {
  qe === null ? (qe = [e]) : qe.push(e);
}
function Sp(e) {
  (Fl = !0), ic(e);
}
function Pt() {
  if (!mi && qe !== null) {
    mi = !0;
    var e = 0,
      t = A;
    try {
      var n = qe;
      for (A = 1; e < n.length; e++) {
        var r = n[e];
        do r = r(!0);
        while (r !== null);
      }
      (qe = null), (Fl = !1);
    } catch (l) {
      throw (qe !== null && (qe = qe.slice(e + 1)), Ru($o, Pt), l);
    } finally {
      (A = t), (mi = !1);
    }
  }
  return null;
}
var nn = [],
  rn = 0,
  fl = null,
  pl = 0,
  Le = [],
  Re = 0,
  $t = null,
  Je = 1,
  Ze = "";
function Mt(e, t) {
  (nn[rn++] = pl), (nn[rn++] = fl), (fl = e), (pl = t);
}
function oc(e, t, n) {
  (Le[Re++] = Je), (Le[Re++] = Ze), (Le[Re++] = $t), ($t = e);
  var r = Je;
  e = Ze;
  var l = 32 - Be(r) - 1;
  (r &= ~(1 << l)), (n += 1);
  var i = 32 - Be(t) + l;
  if (30 < i) {
    var s = l - (l % 5);
    (i = (r & ((1 << s) - 1)).toString(32)),
      (r >>= s),
      (l -= s),
      (Je = (1 << (32 - Be(t) + l)) | (n << l) | r),
      (Ze = i + e);
  } else (Je = (1 << i) | (n << l) | r), (Ze = e);
}
function Yo(e) {
  e.return !== null && (Mt(e, 1), oc(e, 1, 0));
}
function qo(e) {
  for (; e === fl; )
    (fl = nn[--rn]), (nn[rn] = null), (pl = nn[--rn]), (nn[rn] = null);
  for (; e === $t; )
    ($t = Le[--Re]),
      (Le[Re] = null),
      (Ze = Le[--Re]),
      (Le[Re] = null),
      (Je = Le[--Re]),
      (Le[Re] = null);
}
var Ce = null,
  ke = null,
  V = !1,
  Ae = null;
function sc(e, t) {
  var n = Me(5, null, null, 0);
  (n.elementType = "DELETED"),
    (n.stateNode = t),
    (n.return = e),
    (t = e.deletions),
    t === null ? ((e.deletions = [n]), (e.flags |= 16)) : t.push(n);
}
function ca(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return (
        (t =
          t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase()
            ? null
            : t),
        t !== null
          ? ((e.stateNode = t), (Ce = e), (ke = gt(t.firstChild)), !0)
          : !1
      );
    case 6:
      return (
        (t = e.pendingProps === "" || t.nodeType !== 3 ? null : t),
        t !== null ? ((e.stateNode = t), (Ce = e), (ke = null), !0) : !1
      );
    case 13:
      return (
        (t = t.nodeType !== 8 ? null : t),
        t !== null
          ? ((n = $t !== null ? { id: Je, overflow: Ze } : null),
            (e.memoizedState = {
              dehydrated: t,
              treeContext: n,
              retryLane: 1073741824,
            }),
            (n = Me(18, null, null, 0)),
            (n.stateNode = t),
            (n.return = e),
            (e.child = n),
            (Ce = e),
            (ke = null),
            !0)
          : !1
      );
    default:
      return !1;
  }
}
function no(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function ro(e) {
  if (V) {
    var t = ke;
    if (t) {
      var n = t;
      if (!ca(e, t)) {
        if (no(e)) throw Error(S(418));
        t = gt(n.nextSibling);
        var r = Ce;
        t && ca(e, t)
          ? sc(r, n)
          : ((e.flags = (e.flags & -4097) | 2), (V = !1), (Ce = e));
      }
    } else {
      if (no(e)) throw Error(S(418));
      (e.flags = (e.flags & -4097) | 2), (V = !1), (Ce = e);
    }
  }
}
function da(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; )
    e = e.return;
  Ce = e;
}
function Or(e) {
  if (e !== Ce) return !1;
  if (!V) return da(e), (V = !0), !1;
  var t;
  if (
    ((t = e.tag !== 3) &&
      !(t = e.tag !== 5) &&
      ((t = e.type),
      (t = t !== "head" && t !== "body" && !Zi(e.type, e.memoizedProps))),
    t && (t = ke))
  ) {
    if (no(e)) throw (ac(), Error(S(418)));
    for (; t; ) sc(e, t), (t = gt(t.nextSibling));
  }
  if ((da(e), e.tag === 13)) {
    if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
      throw Error(S(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              ke = gt(e.nextSibling);
              break e;
            }
            t--;
          } else (n !== "$" && n !== "$!" && n !== "$?") || t++;
        }
        e = e.nextSibling;
      }
      ke = null;
    }
  } else ke = Ce ? gt(e.stateNode.nextSibling) : null;
  return !0;
}
function ac() {
  for (var e = ke; e; ) e = gt(e.nextSibling);
}
function vn() {
  (ke = Ce = null), (V = !1);
}
function Jo(e) {
  Ae === null ? (Ae = [e]) : Ae.push(e);
}
var Cp = lt.ReactCurrentBatchConfig;
function Fn(e, t, n) {
  if (
    ((e = n.ref), e !== null && typeof e != "function" && typeof e != "object")
  ) {
    if (n._owner) {
      if (((n = n._owner), n)) {
        if (n.tag !== 1) throw Error(S(309));
        var r = n.stateNode;
      }
      if (!r) throw Error(S(147, e));
      var l = r,
        i = "" + e;
      return t !== null &&
        t.ref !== null &&
        typeof t.ref == "function" &&
        t.ref._stringRef === i
        ? t.ref
        : ((t = function (s) {
            var a = l.refs;
            s === null ? delete a[i] : (a[i] = s);
          }),
          (t._stringRef = i),
          t);
    }
    if (typeof e != "string") throw Error(S(284));
    if (!n._owner) throw Error(S(290, e));
  }
  return e;
}
function Dr(e, t) {
  throw (
    ((e = Object.prototype.toString.call(t)),
    Error(
      S(
        31,
        e === "[object Object]"
          ? "object with keys {" + Object.keys(t).join(", ") + "}"
          : e
      )
    ))
  );
}
function fa(e) {
  var t = e._init;
  return t(e._payload);
}
function uc(e) {
  function t(p, d) {
    if (e) {
      var h = p.deletions;
      h === null ? ((p.deletions = [d]), (p.flags |= 16)) : h.push(d);
    }
  }
  function n(p, d) {
    if (!e) return null;
    for (; d !== null; ) t(p, d), (d = d.sibling);
    return null;
  }
  function r(p, d) {
    for (p = new Map(); d !== null; )
      d.key !== null ? p.set(d.key, d) : p.set(d.index, d), (d = d.sibling);
    return p;
  }
  function l(p, d) {
    return (p = jt(p, d)), (p.index = 0), (p.sibling = null), p;
  }
  function i(p, d, h) {
    return (
      (p.index = h),
      e
        ? ((h = p.alternate),
          h !== null
            ? ((h = h.index), h < d ? ((p.flags |= 2), d) : h)
            : ((p.flags |= 2), d))
        : ((p.flags |= 1048576), d)
    );
  }
  function s(p) {
    return e && p.alternate === null && (p.flags |= 2), p;
  }
  function a(p, d, h, g) {
    return d === null || d.tag !== 6
      ? ((d = ki(h, p.mode, g)), (d.return = p), d)
      : ((d = l(d, h)), (d.return = p), d);
  }
  function u(p, d, h, g) {
    var C = h.type;
    return C === qt
      ? m(p, d, h.props.children, g, h.key)
      : d !== null &&
        (d.elementType === C ||
          (typeof C == "object" &&
            C !== null &&
            C.$$typeof === st &&
            fa(C) === d.type))
      ? ((g = l(d, h.props)), (g.ref = Fn(p, d, h)), (g.return = p), g)
      : ((g = br(h.type, h.key, h.props, null, p.mode, g)),
        (g.ref = Fn(p, d, h)),
        (g.return = p),
        g);
  }
  function c(p, d, h, g) {
    return d === null ||
      d.tag !== 4 ||
      d.stateNode.containerInfo !== h.containerInfo ||
      d.stateNode.implementation !== h.implementation
      ? ((d = Si(h, p.mode, g)), (d.return = p), d)
      : ((d = l(d, h.children || [])), (d.return = p), d);
  }
  function m(p, d, h, g, C) {
    return d === null || d.tag !== 7
      ? ((d = It(h, p.mode, g, C)), (d.return = p), d)
      : ((d = l(d, h)), (d.return = p), d);
  }
  function f(p, d, h) {
    if ((typeof d == "string" && d !== "") || typeof d == "number")
      return (d = ki("" + d, p.mode, h)), (d.return = p), d;
    if (typeof d == "object" && d !== null) {
      switch (d.$$typeof) {
        case Nr:
          return (
            (h = br(d.type, d.key, d.props, null, p.mode, h)),
            (h.ref = Fn(p, null, d)),
            (h.return = p),
            h
          );
        case Yt:
          return (d = Si(d, p.mode, h)), (d.return = p), d;
        case st:
          var g = d._init;
          return f(p, g(d._payload), h);
      }
      if (Bn(d) || Ln(d))
        return (d = It(d, p.mode, h, null)), (d.return = p), d;
      Dr(p, d);
    }
    return null;
  }
  function v(p, d, h, g) {
    var C = d !== null ? d.key : null;
    if ((typeof h == "string" && h !== "") || typeof h == "number")
      return C !== null ? null : a(p, d, "" + h, g);
    if (typeof h == "object" && h !== null) {
      switch (h.$$typeof) {
        case Nr:
          return h.key === C ? u(p, d, h, g) : null;
        case Yt:
          return h.key === C ? c(p, d, h, g) : null;
        case st:
          return (C = h._init), v(p, d, C(h._payload), g);
      }
      if (Bn(h) || Ln(h)) return C !== null ? null : m(p, d, h, g, null);
      Dr(p, h);
    }
    return null;
  }
  function x(p, d, h, g, C) {
    if ((typeof g == "string" && g !== "") || typeof g == "number")
      return (p = p.get(h) || null), a(d, p, "" + g, C);
    if (typeof g == "object" && g !== null) {
      switch (g.$$typeof) {
        case Nr:
          return (p = p.get(g.key === null ? h : g.key) || null), u(d, p, g, C);
        case Yt:
          return (p = p.get(g.key === null ? h : g.key) || null), c(d, p, g, C);
        case st:
          var _ = g._init;
          return x(p, d, h, _(g._payload), C);
      }
      if (Bn(g) || Ln(g)) return (p = p.get(h) || null), m(d, p, g, C, null);
      Dr(d, g);
    }
    return null;
  }
  function y(p, d, h, g) {
    for (
      var C = null, _ = null, R = d, N = (d = 0), M = null;
      R !== null && N < h.length;
      N++
    ) {
      R.index > N ? ((M = R), (R = null)) : (M = R.sibling);
      var E = v(p, R, h[N], g);
      if (E === null) {
        R === null && (R = M);
        break;
      }
      e && R && E.alternate === null && t(p, R),
        (d = i(E, d, N)),
        _ === null ? (C = E) : (_.sibling = E),
        (_ = E),
        (R = M);
    }
    if (N === h.length) return n(p, R), V && Mt(p, N), C;
    if (R === null) {
      for (; N < h.length; N++)
        (R = f(p, h[N], g)),
          R !== null &&
            ((d = i(R, d, N)), _ === null ? (C = R) : (_.sibling = R), (_ = R));
      return V && Mt(p, N), C;
    }
    for (R = r(p, R); N < h.length; N++)
      (M = x(R, p, N, h[N], g)),
        M !== null &&
          (e && M.alternate !== null && R.delete(M.key === null ? N : M.key),
          (d = i(M, d, N)),
          _ === null ? (C = M) : (_.sibling = M),
          (_ = M));
    return (
      e &&
        R.forEach(function (z) {
          return t(p, z);
        }),
      V && Mt(p, N),
      C
    );
  }
  function k(p, d, h, g) {
    var C = Ln(h);
    if (typeof C != "function") throw Error(S(150));
    if (((h = C.call(h)), h == null)) throw Error(S(151));
    for (
      var _ = (C = null), R = d, N = (d = 0), M = null, E = h.next();
      R !== null && !E.done;
      N++, E = h.next()
    ) {
      R.index > N ? ((M = R), (R = null)) : (M = R.sibling);
      var z = v(p, R, E.value, g);
      if (z === null) {
        R === null && (R = M);
        break;
      }
      e && R && z.alternate === null && t(p, R),
        (d = i(z, d, N)),
        _ === null ? (C = z) : (_.sibling = z),
        (_ = z),
        (R = M);
    }
    if (E.done) return n(p, R), V && Mt(p, N), C;
    if (R === null) {
      for (; !E.done; N++, E = h.next())
        (E = f(p, E.value, g)),
          E !== null &&
            ((d = i(E, d, N)), _ === null ? (C = E) : (_.sibling = E), (_ = E));
      return V && Mt(p, N), C;
    }
    for (R = r(p, R); !E.done; N++, E = h.next())
      (E = x(R, p, N, E.value, g)),
        E !== null &&
          (e && E.alternate !== null && R.delete(E.key === null ? N : E.key),
          (d = i(E, d, N)),
          _ === null ? (C = E) : (_.sibling = E),
          (_ = E));
    return (
      e &&
        R.forEach(function (We) {
          return t(p, We);
        }),
      V && Mt(p, N),
      C
    );
  }
  function j(p, d, h, g) {
    if (
      (typeof h == "object" &&
        h !== null &&
        h.type === qt &&
        h.key === null &&
        (h = h.props.children),
      typeof h == "object" && h !== null)
    ) {
      switch (h.$$typeof) {
        case Nr:
          e: {
            for (var C = h.key, _ = d; _ !== null; ) {
              if (_.key === C) {
                if (((C = h.type), C === qt)) {
                  if (_.tag === 7) {
                    n(p, _.sibling),
                      (d = l(_, h.props.children)),
                      (d.return = p),
                      (p = d);
                    break e;
                  }
                } else if (
                  _.elementType === C ||
                  (typeof C == "object" &&
                    C !== null &&
                    C.$$typeof === st &&
                    fa(C) === _.type)
                ) {
                  n(p, _.sibling),
                    (d = l(_, h.props)),
                    (d.ref = Fn(p, _, h)),
                    (d.return = p),
                    (p = d);
                  break e;
                }
                n(p, _);
                break;
              } else t(p, _);
              _ = _.sibling;
            }
            h.type === qt
              ? ((d = It(h.props.children, p.mode, g, h.key)),
                (d.return = p),
                (p = d))
              : ((g = br(h.type, h.key, h.props, null, p.mode, g)),
                (g.ref = Fn(p, d, h)),
                (g.return = p),
                (p = g));
          }
          return s(p);
        case Yt:
          e: {
            for (_ = h.key; d !== null; ) {
              if (d.key === _)
                if (
                  d.tag === 4 &&
                  d.stateNode.containerInfo === h.containerInfo &&
                  d.stateNode.implementation === h.implementation
                ) {
                  n(p, d.sibling),
                    (d = l(d, h.children || [])),
                    (d.return = p),
                    (p = d);
                  break e;
                } else {
                  n(p, d);
                  break;
                }
              else t(p, d);
              d = d.sibling;
            }
            (d = Si(h, p.mode, g)), (d.return = p), (p = d);
          }
          return s(p);
        case st:
          return (_ = h._init), j(p, d, _(h._payload), g);
      }
      if (Bn(h)) return y(p, d, h, g);
      if (Ln(h)) return k(p, d, h, g);
      Dr(p, h);
    }
    return (typeof h == "string" && h !== "") || typeof h == "number"
      ? ((h = "" + h),
        d !== null && d.tag === 6
          ? (n(p, d.sibling), (d = l(d, h)), (d.return = p), (p = d))
          : (n(p, d), (d = ki(h, p.mode, g)), (d.return = p), (p = d)),
        s(p))
      : n(p, d);
  }
  return j;
}
var gn = uc(!0),
  cc = uc(!1),
  hl = Et(null),
  ml = null,
  ln = null,
  Zo = null;
function bo() {
  Zo = ln = ml = null;
}
function es(e) {
  var t = hl.current;
  U(hl), (e._currentValue = t);
}
function lo(e, t, n) {
  for (; e !== null; ) {
    var r = e.alternate;
    if (
      ((e.childLanes & t) !== t
        ? ((e.childLanes |= t), r !== null && (r.childLanes |= t))
        : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t),
      e === n)
    )
      break;
    e = e.return;
  }
}
function fn(e, t) {
  (ml = e),
    (Zo = ln = null),
    (e = e.dependencies),
    e !== null &&
      e.firstContext !== null &&
      (e.lanes & t && (me = !0), (e.firstContext = null));
}
function Te(e) {
  var t = e._currentValue;
  if (Zo !== e)
    if (((e = { context: e, memoizedValue: t, next: null }), ln === null)) {
      if (ml === null) throw Error(S(308));
      (ln = e), (ml.dependencies = { lanes: 0, firstContext: e });
    } else ln = ln.next = e;
  return t;
}
var Ft = null;
function ts(e) {
  Ft === null ? (Ft = [e]) : Ft.push(e);
}
function dc(e, t, n, r) {
  var l = t.interleaved;
  return (
    l === null ? ((n.next = n), ts(t)) : ((n.next = l.next), (l.next = n)),
    (t.interleaved = n),
    nt(e, r)
  );
}
function nt(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; )
    (e.childLanes |= t),
      (n = e.alternate),
      n !== null && (n.childLanes |= t),
      (n = e),
      (e = e.return);
  return n.tag === 3 ? n.stateNode : null;
}
var at = !1;
function ns(e) {
  e.updateQueue = {
    baseState: e.memoizedState,
    firstBaseUpdate: null,
    lastBaseUpdate: null,
    shared: { pending: null, interleaved: null, lanes: 0 },
    effects: null,
  };
}
function fc(e, t) {
  (e = e.updateQueue),
    t.updateQueue === e &&
      (t.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        effects: e.effects,
      });
}
function be(e, t) {
  return {
    eventTime: e,
    lane: t,
    tag: 0,
    payload: null,
    callback: null,
    next: null,
  };
}
function yt(e, t, n) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (((r = r.shared), I & 2)) {
    var l = r.pending;
    return (
      l === null ? (t.next = t) : ((t.next = l.next), (l.next = t)),
      (r.pending = t),
      nt(e, n)
    );
  }
  return (
    (l = r.interleaved),
    l === null ? ((t.next = t), ts(r)) : ((t.next = l.next), (l.next = t)),
    (r.interleaved = t),
    nt(e, n)
  );
}
function Gr(e, t, n) {
  if (
    ((t = t.updateQueue), t !== null && ((t = t.shared), (n & 4194240) !== 0))
  ) {
    var r = t.lanes;
    (r &= e.pendingLanes), (n |= r), (t.lanes = n), Uo(e, n);
  }
}
function pa(e, t) {
  var n = e.updateQueue,
    r = e.alternate;
  if (r !== null && ((r = r.updateQueue), n === r)) {
    var l = null,
      i = null;
    if (((n = n.firstBaseUpdate), n !== null)) {
      do {
        var s = {
          eventTime: n.eventTime,
          lane: n.lane,
          tag: n.tag,
          payload: n.payload,
          callback: n.callback,
          next: null,
        };
        i === null ? (l = i = s) : (i = i.next = s), (n = n.next);
      } while (n !== null);
      i === null ? (l = i = t) : (i = i.next = t);
    } else l = i = t;
    (n = {
      baseState: r.baseState,
      firstBaseUpdate: l,
      lastBaseUpdate: i,
      shared: r.shared,
      effects: r.effects,
    }),
      (e.updateQueue = n);
    return;
  }
  (e = n.lastBaseUpdate),
    e === null ? (n.firstBaseUpdate = t) : (e.next = t),
    (n.lastBaseUpdate = t);
}
function vl(e, t, n, r) {
  var l = e.updateQueue;
  at = !1;
  var i = l.firstBaseUpdate,
    s = l.lastBaseUpdate,
    a = l.shared.pending;
  if (a !== null) {
    l.shared.pending = null;
    var u = a,
      c = u.next;
    (u.next = null), s === null ? (i = c) : (s.next = c), (s = u);
    var m = e.alternate;
    m !== null &&
      ((m = m.updateQueue),
      (a = m.lastBaseUpdate),
      a !== s &&
        (a === null ? (m.firstBaseUpdate = c) : (a.next = c),
        (m.lastBaseUpdate = u)));
  }
  if (i !== null) {
    var f = l.baseState;
    (s = 0), (m = c = u = null), (a = i);
    do {
      var v = a.lane,
        x = a.eventTime;
      if ((r & v) === v) {
        m !== null &&
          (m = m.next =
            {
              eventTime: x,
              lane: 0,
              tag: a.tag,
              payload: a.payload,
              callback: a.callback,
              next: null,
            });
        e: {
          var y = e,
            k = a;
          switch (((v = t), (x = n), k.tag)) {
            case 1:
              if (((y = k.payload), typeof y == "function")) {
                f = y.call(x, f, v);
                break e;
              }
              f = y;
              break e;
            case 3:
              y.flags = (y.flags & -65537) | 128;
            case 0:
              if (
                ((y = k.payload),
                (v = typeof y == "function" ? y.call(x, f, v) : y),
                v == null)
              )
                break e;
              f = K({}, f, v);
              break e;
            case 2:
              at = !0;
          }
        }
        a.callback !== null &&
          a.lane !== 0 &&
          ((e.flags |= 64),
          (v = l.effects),
          v === null ? (l.effects = [a]) : v.push(a));
      } else
        (x = {
          eventTime: x,
          lane: v,
          tag: a.tag,
          payload: a.payload,
          callback: a.callback,
          next: null,
        }),
          m === null ? ((c = m = x), (u = f)) : (m = m.next = x),
          (s |= v);
      if (((a = a.next), a === null)) {
        if (((a = l.shared.pending), a === null)) break;
        (v = a),
          (a = v.next),
          (v.next = null),
          (l.lastBaseUpdate = v),
          (l.shared.pending = null);
      }
    } while (!0);
    if (
      (m === null && (u = f),
      (l.baseState = u),
      (l.firstBaseUpdate = c),
      (l.lastBaseUpdate = m),
      (t = l.shared.interleaved),
      t !== null)
    ) {
      l = t;
      do (s |= l.lane), (l = l.next);
      while (l !== t);
    } else i === null && (l.shared.lanes = 0);
    (Wt |= s), (e.lanes = s), (e.memoizedState = f);
  }
}
function ha(e, t, n) {
  if (((e = t.effects), (t.effects = null), e !== null))
    for (t = 0; t < e.length; t++) {
      var r = e[t],
        l = r.callback;
      if (l !== null) {
        if (((r.callback = null), (r = n), typeof l != "function"))
          throw Error(S(191, l));
        l.call(r);
      }
    }
}
var wr = {},
  Ge = Et(wr),
  ar = Et(wr),
  ur = Et(wr);
function Ot(e) {
  if (e === wr) throw Error(S(174));
  return e;
}
function rs(e, t) {
  switch ((B(ur, t), B(ar, e), B(Ge, wr), (e = t.nodeType), e)) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : Ai(null, "");
      break;
    default:
      (e = e === 8 ? t.parentNode : t),
        (t = e.namespaceURI || null),
        (e = e.tagName),
        (t = Ai(t, e));
  }
  U(Ge), B(Ge, t);
}
function yn() {
  U(Ge), U(ar), U(ur);
}
function pc(e) {
  Ot(ur.current);
  var t = Ot(Ge.current),
    n = Ai(t, e.type);
  t !== n && (B(ar, e), B(Ge, n));
}
function ls(e) {
  ar.current === e && (U(Ge), U(ar));
}
var H = Et(0);
function gl(e) {
  for (var t = e; t !== null; ) {
    if (t.tag === 13) {
      var n = t.memoizedState;
      if (
        n !== null &&
        ((n = n.dehydrated), n === null || n.data === "$?" || n.data === "$!")
      )
        return t;
    } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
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
var vi = [];
function is() {
  for (var e = 0; e < vi.length; e++)
    vi[e]._workInProgressVersionPrimary = null;
  vi.length = 0;
}
var Xr = lt.ReactCurrentDispatcher,
  gi = lt.ReactCurrentBatchConfig,
  Ut = 0,
  Q = null,
  Z = null,
  te = null,
  yl = !1,
  Gn = !1,
  cr = 0,
  Np = 0;
function oe() {
  throw Error(S(321));
}
function os(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++)
    if (!Ue(e[n], t[n])) return !1;
  return !0;
}
function ss(e, t, n, r, l, i) {
  if (
    ((Ut = i),
    (Q = t),
    (t.memoizedState = null),
    (t.updateQueue = null),
    (t.lanes = 0),
    (Xr.current = e === null || e.memoizedState === null ? Lp : Rp),
    (e = n(r, l)),
    Gn)
  ) {
    i = 0;
    do {
      if (((Gn = !1), (cr = 0), 25 <= i)) throw Error(S(301));
      (i += 1),
        (te = Z = null),
        (t.updateQueue = null),
        (Xr.current = Mp),
        (e = n(r, l));
    } while (Gn);
  }
  if (
    ((Xr.current = xl),
    (t = Z !== null && Z.next !== null),
    (Ut = 0),
    (te = Z = Q = null),
    (yl = !1),
    t)
  )
    throw Error(S(300));
  return e;
}
function as() {
  var e = cr !== 0;
  return (cr = 0), e;
}
function He() {
  var e = {
    memoizedState: null,
    baseState: null,
    baseQueue: null,
    queue: null,
    next: null,
  };
  return te === null ? (Q.memoizedState = te = e) : (te = te.next = e), te;
}
function Fe() {
  if (Z === null) {
    var e = Q.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = Z.next;
  var t = te === null ? Q.memoizedState : te.next;
  if (t !== null) (te = t), (Z = e);
  else {
    if (e === null) throw Error(S(310));
    (Z = e),
      (e = {
        memoizedState: Z.memoizedState,
        baseState: Z.baseState,
        baseQueue: Z.baseQueue,
        queue: Z.queue,
        next: null,
      }),
      te === null ? (Q.memoizedState = te = e) : (te = te.next = e);
  }
  return te;
}
function dr(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function yi(e) {
  var t = Fe(),
    n = t.queue;
  if (n === null) throw Error(S(311));
  n.lastRenderedReducer = e;
  var r = Z,
    l = r.baseQueue,
    i = n.pending;
  if (i !== null) {
    if (l !== null) {
      var s = l.next;
      (l.next = i.next), (i.next = s);
    }
    (r.baseQueue = l = i), (n.pending = null);
  }
  if (l !== null) {
    (i = l.next), (r = r.baseState);
    var a = (s = null),
      u = null,
      c = i;
    do {
      var m = c.lane;
      if ((Ut & m) === m)
        u !== null &&
          (u = u.next =
            {
              lane: 0,
              action: c.action,
              hasEagerState: c.hasEagerState,
              eagerState: c.eagerState,
              next: null,
            }),
          (r = c.hasEagerState ? c.eagerState : e(r, c.action));
      else {
        var f = {
          lane: m,
          action: c.action,
          hasEagerState: c.hasEagerState,
          eagerState: c.eagerState,
          next: null,
        };
        u === null ? ((a = u = f), (s = r)) : (u = u.next = f),
          (Q.lanes |= m),
          (Wt |= m);
      }
      c = c.next;
    } while (c !== null && c !== i);
    u === null ? (s = r) : (u.next = a),
      Ue(r, t.memoizedState) || (me = !0),
      (t.memoizedState = r),
      (t.baseState = s),
      (t.baseQueue = u),
      (n.lastRenderedState = r);
  }
  if (((e = n.interleaved), e !== null)) {
    l = e;
    do (i = l.lane), (Q.lanes |= i), (Wt |= i), (l = l.next);
    while (l !== e);
  } else l === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function xi(e) {
  var t = Fe(),
    n = t.queue;
  if (n === null) throw Error(S(311));
  n.lastRenderedReducer = e;
  var r = n.dispatch,
    l = n.pending,
    i = t.memoizedState;
  if (l !== null) {
    n.pending = null;
    var s = (l = l.next);
    do (i = e(i, s.action)), (s = s.next);
    while (s !== l);
    Ue(i, t.memoizedState) || (me = !0),
      (t.memoizedState = i),
      t.baseQueue === null && (t.baseState = i),
      (n.lastRenderedState = i);
  }
  return [i, r];
}
function hc() {}
function mc(e, t) {
  var n = Q,
    r = Fe(),
    l = t(),
    i = !Ue(r.memoizedState, l);
  if (
    (i && ((r.memoizedState = l), (me = !0)),
    (r = r.queue),
    us(yc.bind(null, n, r, e), [e]),
    r.getSnapshot !== t || i || (te !== null && te.memoizedState.tag & 1))
  ) {
    if (
      ((n.flags |= 2048),
      fr(9, gc.bind(null, n, r, l, t), void 0, null),
      ne === null)
    )
      throw Error(S(349));
    Ut & 30 || vc(n, t, l);
  }
  return l;
}
function vc(e, t, n) {
  (e.flags |= 16384),
    (e = { getSnapshot: t, value: n }),
    (t = Q.updateQueue),
    t === null
      ? ((t = { lastEffect: null, stores: null }),
        (Q.updateQueue = t),
        (t.stores = [e]))
      : ((n = t.stores), n === null ? (t.stores = [e]) : n.push(e));
}
function gc(e, t, n, r) {
  (t.value = n), (t.getSnapshot = r), xc(t) && wc(e);
}
function yc(e, t, n) {
  return n(function () {
    xc(t) && wc(e);
  });
}
function xc(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !Ue(e, n);
  } catch {
    return !0;
  }
}
function wc(e) {
  var t = nt(e, 1);
  t !== null && $e(t, e, 1, -1);
}
function ma(e) {
  var t = He();
  return (
    typeof e == "function" && (e = e()),
    (t.memoizedState = t.baseState = e),
    (e = {
      pending: null,
      interleaved: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: dr,
      lastRenderedState: e,
    }),
    (t.queue = e),
    (e = e.dispatch = _p.bind(null, Q, e)),
    [t.memoizedState, e]
  );
}
function fr(e, t, n, r) {
  return (
    (e = { tag: e, create: t, destroy: n, deps: r, next: null }),
    (t = Q.updateQueue),
    t === null
      ? ((t = { lastEffect: null, stores: null }),
        (Q.updateQueue = t),
        (t.lastEffect = e.next = e))
      : ((n = t.lastEffect),
        n === null
          ? (t.lastEffect = e.next = e)
          : ((r = n.next), (n.next = e), (e.next = r), (t.lastEffect = e))),
    e
  );
}
function jc() {
  return Fe().memoizedState;
}
function Yr(e, t, n, r) {
  var l = He();
  (Q.flags |= e),
    (l.memoizedState = fr(1 | t, n, void 0, r === void 0 ? null : r));
}
function Ol(e, t, n, r) {
  var l = Fe();
  r = r === void 0 ? null : r;
  var i = void 0;
  if (Z !== null) {
    var s = Z.memoizedState;
    if (((i = s.destroy), r !== null && os(r, s.deps))) {
      l.memoizedState = fr(t, n, i, r);
      return;
    }
  }
  (Q.flags |= e), (l.memoizedState = fr(1 | t, n, i, r));
}
function va(e, t) {
  return Yr(8390656, 8, e, t);
}
function us(e, t) {
  return Ol(2048, 8, e, t);
}
function kc(e, t) {
  return Ol(4, 2, e, t);
}
function Sc(e, t) {
  return Ol(4, 4, e, t);
}
function Cc(e, t) {
  if (typeof t == "function")
    return (
      (e = e()),
      t(e),
      function () {
        t(null);
      }
    );
  if (t != null)
    return (
      (e = e()),
      (t.current = e),
      function () {
        t.current = null;
      }
    );
}
function Nc(e, t, n) {
  return (
    (n = n != null ? n.concat([e]) : null), Ol(4, 4, Cc.bind(null, t, e), n)
  );
}
function cs() {}
function Ec(e, t) {
  var n = Fe();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && os(t, r[1])
    ? r[0]
    : ((n.memoizedState = [e, t]), e);
}
function Pc(e, t) {
  var n = Fe();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && os(t, r[1])
    ? r[0]
    : ((e = e()), (n.memoizedState = [e, t]), e);
}
function _c(e, t, n) {
  return Ut & 21
    ? (Ue(n, t) || ((n = Tu()), (Q.lanes |= n), (Wt |= n), (e.baseState = !0)),
      t)
    : (e.baseState && ((e.baseState = !1), (me = !0)), (e.memoizedState = n));
}
function Ep(e, t) {
  var n = A;
  (A = n !== 0 && 4 > n ? n : 4), e(!0);
  var r = gi.transition;
  gi.transition = {};
  try {
    e(!1), t();
  } finally {
    (A = n), (gi.transition = r);
  }
}
function Lc() {
  return Fe().memoizedState;
}
function Pp(e, t, n) {
  var r = wt(e);
  if (
    ((n = {
      lane: r,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
    Rc(e))
  )
    Mc(t, n);
  else if (((n = dc(e, t, n, r)), n !== null)) {
    var l = de();
    $e(n, e, r, l), zc(n, t, r);
  }
}
function _p(e, t, n) {
  var r = wt(e),
    l = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (Rc(e)) Mc(t, l);
  else {
    var i = e.alternate;
    if (
      e.lanes === 0 &&
      (i === null || i.lanes === 0) &&
      ((i = t.lastRenderedReducer), i !== null)
    )
      try {
        var s = t.lastRenderedState,
          a = i(s, n);
        if (((l.hasEagerState = !0), (l.eagerState = a), Ue(a, s))) {
          var u = t.interleaved;
          u === null
            ? ((l.next = l), ts(t))
            : ((l.next = u.next), (u.next = l)),
            (t.interleaved = l);
          return;
        }
      } catch {
      } finally {
      }
    (n = dc(e, t, l, r)),
      n !== null && ((l = de()), $e(n, e, r, l), zc(n, t, r));
  }
}
function Rc(e) {
  var t = e.alternate;
  return e === Q || (t !== null && t === Q);
}
function Mc(e, t) {
  Gn = yl = !0;
  var n = e.pending;
  n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
    (e.pending = t);
}
function zc(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    (r &= e.pendingLanes), (n |= r), (t.lanes = n), Uo(e, n);
  }
}
var xl = {
    readContext: Te,
    useCallback: oe,
    useContext: oe,
    useEffect: oe,
    useImperativeHandle: oe,
    useInsertionEffect: oe,
    useLayoutEffect: oe,
    useMemo: oe,
    useReducer: oe,
    useRef: oe,
    useState: oe,
    useDebugValue: oe,
    useDeferredValue: oe,
    useTransition: oe,
    useMutableSource: oe,
    useSyncExternalStore: oe,
    useId: oe,
    unstable_isNewReconciler: !1,
  },
  Lp = {
    readContext: Te,
    useCallback: function (e, t) {
      return (He().memoizedState = [e, t === void 0 ? null : t]), e;
    },
    useContext: Te,
    useEffect: va,
    useImperativeHandle: function (e, t, n) {
      return (
        (n = n != null ? n.concat([e]) : null),
        Yr(4194308, 4, Cc.bind(null, t, e), n)
      );
    },
    useLayoutEffect: function (e, t) {
      return Yr(4194308, 4, e, t);
    },
    useInsertionEffect: function (e, t) {
      return Yr(4, 2, e, t);
    },
    useMemo: function (e, t) {
      var n = He();
      return (
        (t = t === void 0 ? null : t), (e = e()), (n.memoizedState = [e, t]), e
      );
    },
    useReducer: function (e, t, n) {
      var r = He();
      return (
        (t = n !== void 0 ? n(t) : t),
        (r.memoizedState = r.baseState = t),
        (e = {
          pending: null,
          interleaved: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: e,
          lastRenderedState: t,
        }),
        (r.queue = e),
        (e = e.dispatch = Pp.bind(null, Q, e)),
        [r.memoizedState, e]
      );
    },
    useRef: function (e) {
      var t = He();
      return (e = { current: e }), (t.memoizedState = e);
    },
    useState: ma,
    useDebugValue: cs,
    useDeferredValue: function (e) {
      return (He().memoizedState = e);
    },
    useTransition: function () {
      var e = ma(!1),
        t = e[0];
      return (e = Ep.bind(null, e[1])), (He().memoizedState = e), [t, e];
    },
    useMutableSource: function () {},
    useSyncExternalStore: function (e, t, n) {
      var r = Q,
        l = He();
      if (V) {
        if (n === void 0) throw Error(S(407));
        n = n();
      } else {
        if (((n = t()), ne === null)) throw Error(S(349));
        Ut & 30 || vc(r, t, n);
      }
      l.memoizedState = n;
      var i = { value: n, getSnapshot: t };
      return (
        (l.queue = i),
        va(yc.bind(null, r, i, e), [e]),
        (r.flags |= 2048),
        fr(9, gc.bind(null, r, i, n, t), void 0, null),
        n
      );
    },
    useId: function () {
      var e = He(),
        t = ne.identifierPrefix;
      if (V) {
        var n = Ze,
          r = Je;
        (n = (r & ~(1 << (32 - Be(r) - 1))).toString(32) + n),
          (t = ":" + t + "R" + n),
          (n = cr++),
          0 < n && (t += "H" + n.toString(32)),
          (t += ":");
      } else (n = Np++), (t = ":" + t + "r" + n.toString(32) + ":");
      return (e.memoizedState = t);
    },
    unstable_isNewReconciler: !1,
  },
  Rp = {
    readContext: Te,
    useCallback: Ec,
    useContext: Te,
    useEffect: us,
    useImperativeHandle: Nc,
    useInsertionEffect: kc,
    useLayoutEffect: Sc,
    useMemo: Pc,
    useReducer: yi,
    useRef: jc,
    useState: function () {
      return yi(dr);
    },
    useDebugValue: cs,
    useDeferredValue: function (e) {
      var t = Fe();
      return _c(t, Z.memoizedState, e);
    },
    useTransition: function () {
      var e = yi(dr)[0],
        t = Fe().memoizedState;
      return [e, t];
    },
    useMutableSource: hc,
    useSyncExternalStore: mc,
    useId: Lc,
    unstable_isNewReconciler: !1,
  },
  Mp = {
    readContext: Te,
    useCallback: Ec,
    useContext: Te,
    useEffect: us,
    useImperativeHandle: Nc,
    useInsertionEffect: kc,
    useLayoutEffect: Sc,
    useMemo: Pc,
    useReducer: xi,
    useRef: jc,
    useState: function () {
      return xi(dr);
    },
    useDebugValue: cs,
    useDeferredValue: function (e) {
      var t = Fe();
      return Z === null ? (t.memoizedState = e) : _c(t, Z.memoizedState, e);
    },
    useTransition: function () {
      var e = xi(dr)[0],
        t = Fe().memoizedState;
      return [e, t];
    },
    useMutableSource: hc,
    useSyncExternalStore: mc,
    useId: Lc,
    unstable_isNewReconciler: !1,
  };
function De(e, t) {
  if (e && e.defaultProps) {
    (t = K({}, t)), (e = e.defaultProps);
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function io(e, t, n, r) {
  (t = e.memoizedState),
    (n = n(r, t)),
    (n = n == null ? t : K({}, t, n)),
    (e.memoizedState = n),
    e.lanes === 0 && (e.updateQueue.baseState = n);
}
var Dl = {
  isMounted: function (e) {
    return (e = e._reactInternals) ? Qt(e) === e : !1;
  },
  enqueueSetState: function (e, t, n) {
    e = e._reactInternals;
    var r = de(),
      l = wt(e),
      i = be(r, l);
    (i.payload = t),
      n != null && (i.callback = n),
      (t = yt(e, i, l)),
      t !== null && ($e(t, e, l, r), Gr(t, e, l));
  },
  enqueueReplaceState: function (e, t, n) {
    e = e._reactInternals;
    var r = de(),
      l = wt(e),
      i = be(r, l);
    (i.tag = 1),
      (i.payload = t),
      n != null && (i.callback = n),
      (t = yt(e, i, l)),
      t !== null && ($e(t, e, l, r), Gr(t, e, l));
  },
  enqueueForceUpdate: function (e, t) {
    e = e._reactInternals;
    var n = de(),
      r = wt(e),
      l = be(n, r);
    (l.tag = 2),
      t != null && (l.callback = t),
      (t = yt(e, l, r)),
      t !== null && ($e(t, e, r, n), Gr(t, e, r));
  },
};
function ga(e, t, n, r, l, i, s) {
  return (
    (e = e.stateNode),
    typeof e.shouldComponentUpdate == "function"
      ? e.shouldComponentUpdate(r, i, s)
      : t.prototype && t.prototype.isPureReactComponent
      ? !lr(n, r) || !lr(l, i)
      : !0
  );
}
function Tc(e, t, n) {
  var r = !1,
    l = Ct,
    i = t.contextType;
  return (
    typeof i == "object" && i !== null
      ? (i = Te(i))
      : ((l = ge(t) ? Bt : ue.current),
        (r = t.contextTypes),
        (i = (r = r != null) ? mn(e, l) : Ct)),
    (t = new t(n, i)),
    (e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null),
    (t.updater = Dl),
    (e.stateNode = t),
    (t._reactInternals = e),
    r &&
      ((e = e.stateNode),
      (e.__reactInternalMemoizedUnmaskedChildContext = l),
      (e.__reactInternalMemoizedMaskedChildContext = i)),
    t
  );
}
function ya(e, t, n, r) {
  (e = t.state),
    typeof t.componentWillReceiveProps == "function" &&
      t.componentWillReceiveProps(n, r),
    typeof t.UNSAFE_componentWillReceiveProps == "function" &&
      t.UNSAFE_componentWillReceiveProps(n, r),
    t.state !== e && Dl.enqueueReplaceState(t, t.state, null);
}
function oo(e, t, n, r) {
  var l = e.stateNode;
  (l.props = n), (l.state = e.memoizedState), (l.refs = {}), ns(e);
  var i = t.contextType;
  typeof i == "object" && i !== null
    ? (l.context = Te(i))
    : ((i = ge(t) ? Bt : ue.current), (l.context = mn(e, i))),
    (l.state = e.memoizedState),
    (i = t.getDerivedStateFromProps),
    typeof i == "function" && (io(e, t, i, n), (l.state = e.memoizedState)),
    typeof t.getDerivedStateFromProps == "function" ||
      typeof l.getSnapshotBeforeUpdate == "function" ||
      (typeof l.UNSAFE_componentWillMount != "function" &&
        typeof l.componentWillMount != "function") ||
      ((t = l.state),
      typeof l.componentWillMount == "function" && l.componentWillMount(),
      typeof l.UNSAFE_componentWillMount == "function" &&
        l.UNSAFE_componentWillMount(),
      t !== l.state && Dl.enqueueReplaceState(l, l.state, null),
      vl(e, n, l, r),
      (l.state = e.memoizedState)),
    typeof l.componentDidMount == "function" && (e.flags |= 4194308);
}
function xn(e, t) {
  try {
    var n = "",
      r = t;
    do (n += lf(r)), (r = r.return);
    while (r);
    var l = n;
  } catch (i) {
    l =
      `
Error generating stack: ` +
      i.message +
      `
` +
      i.stack;
  }
  return { value: e, source: t, stack: l, digest: null };
}
function wi(e, t, n) {
  return { value: e, source: null, stack: n ?? null, digest: t ?? null };
}
function so(e, t) {
  try {
    console.error(t.value);
  } catch (n) {
    setTimeout(function () {
      throw n;
    });
  }
}
var zp = typeof WeakMap == "function" ? WeakMap : Map;
function Fc(e, t, n) {
  (n = be(-1, n)), (n.tag = 3), (n.payload = { element: null });
  var r = t.value;
  return (
    (n.callback = function () {
      jl || ((jl = !0), (yo = r)), so(e, t);
    }),
    n
  );
}
function Oc(e, t, n) {
  (n = be(-1, n)), (n.tag = 3);
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var l = t.value;
    (n.payload = function () {
      return r(l);
    }),
      (n.callback = function () {
        so(e, t);
      });
  }
  var i = e.stateNode;
  return (
    i !== null &&
      typeof i.componentDidCatch == "function" &&
      (n.callback = function () {
        so(e, t),
          typeof r != "function" &&
            (xt === null ? (xt = new Set([this])) : xt.add(this));
        var s = t.stack;
        this.componentDidCatch(t.value, {
          componentStack: s !== null ? s : "",
        });
      }),
    n
  );
}
function xa(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new zp();
    var l = new Set();
    r.set(t, l);
  } else (l = r.get(t)), l === void 0 && ((l = new Set()), r.set(t, l));
  l.has(n) || (l.add(n), (e = Kp.bind(null, e, t, n)), t.then(e, e));
}
function wa(e) {
  do {
    var t;
    if (
      ((t = e.tag === 13) &&
        ((t = e.memoizedState), (t = t !== null ? t.dehydrated !== null : !0)),
      t)
    )
      return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function ja(e, t, n, r, l) {
  return e.mode & 1
    ? ((e.flags |= 65536), (e.lanes = l), e)
    : (e === t
        ? (e.flags |= 65536)
        : ((e.flags |= 128),
          (n.flags |= 131072),
          (n.flags &= -52805),
          n.tag === 1 &&
            (n.alternate === null
              ? (n.tag = 17)
              : ((t = be(-1, 1)), (t.tag = 2), yt(n, t, 1))),
          (n.lanes |= 1)),
      e);
}
var Tp = lt.ReactCurrentOwner,
  me = !1;
function ce(e, t, n, r) {
  t.child = e === null ? cc(t, null, n, r) : gn(t, e.child, n, r);
}
function ka(e, t, n, r, l) {
  n = n.render;
  var i = t.ref;
  return (
    fn(t, l),
    (r = ss(e, t, n, r, i, l)),
    (n = as()),
    e !== null && !me
      ? ((t.updateQueue = e.updateQueue),
        (t.flags &= -2053),
        (e.lanes &= ~l),
        rt(e, t, l))
      : (V && n && Yo(t), (t.flags |= 1), ce(e, t, r, l), t.child)
  );
}
function Sa(e, t, n, r, l) {
  if (e === null) {
    var i = n.type;
    return typeof i == "function" &&
      !ys(i) &&
      i.defaultProps === void 0 &&
      n.compare === null &&
      n.defaultProps === void 0
      ? ((t.tag = 15), (t.type = i), Dc(e, t, i, r, l))
      : ((e = br(n.type, null, r, t, t.mode, l)),
        (e.ref = t.ref),
        (e.return = t),
        (t.child = e));
  }
  if (((i = e.child), !(e.lanes & l))) {
    var s = i.memoizedProps;
    if (
      ((n = n.compare), (n = n !== null ? n : lr), n(s, r) && e.ref === t.ref)
    )
      return rt(e, t, l);
  }
  return (
    (t.flags |= 1),
    (e = jt(i, r)),
    (e.ref = t.ref),
    (e.return = t),
    (t.child = e)
  );
}
function Dc(e, t, n, r, l) {
  if (e !== null) {
    var i = e.memoizedProps;
    if (lr(i, r) && e.ref === t.ref)
      if (((me = !1), (t.pendingProps = r = i), (e.lanes & l) !== 0))
        e.flags & 131072 && (me = !0);
      else return (t.lanes = e.lanes), rt(e, t, l);
  }
  return ao(e, t, n, r, l);
}
function Ic(e, t, n) {
  var r = t.pendingProps,
    l = r.children,
    i = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden")
    if (!(t.mode & 1))
      (t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }),
        B(sn, je),
        (je |= n);
    else {
      if (!(n & 1073741824))
        return (
          (e = i !== null ? i.baseLanes | n : n),
          (t.lanes = t.childLanes = 1073741824),
          (t.memoizedState = {
            baseLanes: e,
            cachePool: null,
            transitions: null,
          }),
          (t.updateQueue = null),
          B(sn, je),
          (je |= e),
          null
        );
      (t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }),
        (r = i !== null ? i.baseLanes : n),
        B(sn, je),
        (je |= r);
    }
  else
    i !== null ? ((r = i.baseLanes | n), (t.memoizedState = null)) : (r = n),
      B(sn, je),
      (je |= r);
  return ce(e, t, l, n), t.child;
}
function Ac(e, t) {
  var n = t.ref;
  ((e === null && n !== null) || (e !== null && e.ref !== n)) &&
    ((t.flags |= 512), (t.flags |= 2097152));
}
function ao(e, t, n, r, l) {
  var i = ge(n) ? Bt : ue.current;
  return (
    (i = mn(t, i)),
    fn(t, l),
    (n = ss(e, t, n, r, i, l)),
    (r = as()),
    e !== null && !me
      ? ((t.updateQueue = e.updateQueue),
        (t.flags &= -2053),
        (e.lanes &= ~l),
        rt(e, t, l))
      : (V && r && Yo(t), (t.flags |= 1), ce(e, t, n, l), t.child)
  );
}
function Ca(e, t, n, r, l) {
  if (ge(n)) {
    var i = !0;
    dl(t);
  } else i = !1;
  if ((fn(t, l), t.stateNode === null))
    qr(e, t), Tc(t, n, r), oo(t, n, r, l), (r = !0);
  else if (e === null) {
    var s = t.stateNode,
      a = t.memoizedProps;
    s.props = a;
    var u = s.context,
      c = n.contextType;
    typeof c == "object" && c !== null
      ? (c = Te(c))
      : ((c = ge(n) ? Bt : ue.current), (c = mn(t, c)));
    var m = n.getDerivedStateFromProps,
      f =
        typeof m == "function" ||
        typeof s.getSnapshotBeforeUpdate == "function";
    f ||
      (typeof s.UNSAFE_componentWillReceiveProps != "function" &&
        typeof s.componentWillReceiveProps != "function") ||
      ((a !== r || u !== c) && ya(t, s, r, c)),
      (at = !1);
    var v = t.memoizedState;
    (s.state = v),
      vl(t, r, s, l),
      (u = t.memoizedState),
      a !== r || v !== u || ve.current || at
        ? (typeof m == "function" && (io(t, n, m, r), (u = t.memoizedState)),
          (a = at || ga(t, n, a, r, v, u, c))
            ? (f ||
                (typeof s.UNSAFE_componentWillMount != "function" &&
                  typeof s.componentWillMount != "function") ||
                (typeof s.componentWillMount == "function" &&
                  s.componentWillMount(),
                typeof s.UNSAFE_componentWillMount == "function" &&
                  s.UNSAFE_componentWillMount()),
              typeof s.componentDidMount == "function" && (t.flags |= 4194308))
            : (typeof s.componentDidMount == "function" && (t.flags |= 4194308),
              (t.memoizedProps = r),
              (t.memoizedState = u)),
          (s.props = r),
          (s.state = u),
          (s.context = c),
          (r = a))
        : (typeof s.componentDidMount == "function" && (t.flags |= 4194308),
          (r = !1));
  } else {
    (s = t.stateNode),
      fc(e, t),
      (a = t.memoizedProps),
      (c = t.type === t.elementType ? a : De(t.type, a)),
      (s.props = c),
      (f = t.pendingProps),
      (v = s.context),
      (u = n.contextType),
      typeof u == "object" && u !== null
        ? (u = Te(u))
        : ((u = ge(n) ? Bt : ue.current), (u = mn(t, u)));
    var x = n.getDerivedStateFromProps;
    (m =
      typeof x == "function" ||
      typeof s.getSnapshotBeforeUpdate == "function") ||
      (typeof s.UNSAFE_componentWillReceiveProps != "function" &&
        typeof s.componentWillReceiveProps != "function") ||
      ((a !== f || v !== u) && ya(t, s, r, u)),
      (at = !1),
      (v = t.memoizedState),
      (s.state = v),
      vl(t, r, s, l);
    var y = t.memoizedState;
    a !== f || v !== y || ve.current || at
      ? (typeof x == "function" && (io(t, n, x, r), (y = t.memoizedState)),
        (c = at || ga(t, n, c, r, v, y, u) || !1)
          ? (m ||
              (typeof s.UNSAFE_componentWillUpdate != "function" &&
                typeof s.componentWillUpdate != "function") ||
              (typeof s.componentWillUpdate == "function" &&
                s.componentWillUpdate(r, y, u),
              typeof s.UNSAFE_componentWillUpdate == "function" &&
                s.UNSAFE_componentWillUpdate(r, y, u)),
            typeof s.componentDidUpdate == "function" && (t.flags |= 4),
            typeof s.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024))
          : (typeof s.componentDidUpdate != "function" ||
              (a === e.memoizedProps && v === e.memoizedState) ||
              (t.flags |= 4),
            typeof s.getSnapshotBeforeUpdate != "function" ||
              (a === e.memoizedProps && v === e.memoizedState) ||
              (t.flags |= 1024),
            (t.memoizedProps = r),
            (t.memoizedState = y)),
        (s.props = r),
        (s.state = y),
        (s.context = u),
        (r = c))
      : (typeof s.componentDidUpdate != "function" ||
          (a === e.memoizedProps && v === e.memoizedState) ||
          (t.flags |= 4),
        typeof s.getSnapshotBeforeUpdate != "function" ||
          (a === e.memoizedProps && v === e.memoizedState) ||
          (t.flags |= 1024),
        (r = !1));
  }
  return uo(e, t, n, r, i, l);
}
function uo(e, t, n, r, l, i) {
  Ac(e, t);
  var s = (t.flags & 128) !== 0;
  if (!r && !s) return l && ua(t, n, !1), rt(e, t, i);
  (r = t.stateNode), (Tp.current = t);
  var a =
    s && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return (
    (t.flags |= 1),
    e !== null && s
      ? ((t.child = gn(t, e.child, null, i)), (t.child = gn(t, null, a, i)))
      : ce(e, t, a, i),
    (t.memoizedState = r.state),
    l && ua(t, n, !0),
    t.child
  );
}
function Bc(e) {
  var t = e.stateNode;
  t.pendingContext
    ? aa(e, t.pendingContext, t.pendingContext !== t.context)
    : t.context && aa(e, t.context, !1),
    rs(e, t.containerInfo);
}
function Na(e, t, n, r, l) {
  return vn(), Jo(l), (t.flags |= 256), ce(e, t, n, r), t.child;
}
var co = { dehydrated: null, treeContext: null, retryLane: 0 };
function fo(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function $c(e, t, n) {
  var r = t.pendingProps,
    l = H.current,
    i = !1,
    s = (t.flags & 128) !== 0,
    a;
  if (
    ((a = s) ||
      (a = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0),
    a
      ? ((i = !0), (t.flags &= -129))
      : (e === null || e.memoizedState !== null) && (l |= 1),
    B(H, l & 1),
    e === null)
  )
    return (
      ro(t),
      (e = t.memoizedState),
      e !== null && ((e = e.dehydrated), e !== null)
        ? (t.mode & 1
            ? e.data === "$!"
              ? (t.lanes = 8)
              : (t.lanes = 1073741824)
            : (t.lanes = 1),
          null)
        : ((s = r.children),
          (e = r.fallback),
          i
            ? ((r = t.mode),
              (i = t.child),
              (s = { mode: "hidden", children: s }),
              !(r & 1) && i !== null
                ? ((i.childLanes = 0), (i.pendingProps = s))
                : (i = Bl(s, r, 0, null)),
              (e = It(e, r, n, null)),
              (i.return = t),
              (e.return = t),
              (i.sibling = e),
              (t.child = i),
              (t.child.memoizedState = fo(n)),
              (t.memoizedState = co),
              e)
            : ds(t, s))
    );
  if (((l = e.memoizedState), l !== null && ((a = l.dehydrated), a !== null)))
    return Fp(e, t, s, r, a, l, n);
  if (i) {
    (i = r.fallback), (s = t.mode), (l = e.child), (a = l.sibling);
    var u = { mode: "hidden", children: r.children };
    return (
      !(s & 1) && t.child !== l
        ? ((r = t.child),
          (r.childLanes = 0),
          (r.pendingProps = u),
          (t.deletions = null))
        : ((r = jt(l, u)), (r.subtreeFlags = l.subtreeFlags & 14680064)),
      a !== null ? (i = jt(a, i)) : ((i = It(i, s, n, null)), (i.flags |= 2)),
      (i.return = t),
      (r.return = t),
      (r.sibling = i),
      (t.child = r),
      (r = i),
      (i = t.child),
      (s = e.child.memoizedState),
      (s =
        s === null
          ? fo(n)
          : {
              baseLanes: s.baseLanes | n,
              cachePool: null,
              transitions: s.transitions,
            }),
      (i.memoizedState = s),
      (i.childLanes = e.childLanes & ~n),
      (t.memoizedState = co),
      r
    );
  }
  return (
    (i = e.child),
    (e = i.sibling),
    (r = jt(i, { mode: "visible", children: r.children })),
    !(t.mode & 1) && (r.lanes = n),
    (r.return = t),
    (r.sibling = null),
    e !== null &&
      ((n = t.deletions),
      n === null ? ((t.deletions = [e]), (t.flags |= 16)) : n.push(e)),
    (t.child = r),
    (t.memoizedState = null),
    r
  );
}
function ds(e, t) {
  return (
    (t = Bl({ mode: "visible", children: t }, e.mode, 0, null)),
    (t.return = e),
    (e.child = t)
  );
}
function Ir(e, t, n, r) {
  return (
    r !== null && Jo(r),
    gn(t, e.child, null, n),
    (e = ds(t, t.pendingProps.children)),
    (e.flags |= 2),
    (t.memoizedState = null),
    e
  );
}
function Fp(e, t, n, r, l, i, s) {
  if (n)
    return t.flags & 256
      ? ((t.flags &= -257), (r = wi(Error(S(422)))), Ir(e, t, s, r))
      : t.memoizedState !== null
      ? ((t.child = e.child), (t.flags |= 128), null)
      : ((i = r.fallback),
        (l = t.mode),
        (r = Bl({ mode: "visible", children: r.children }, l, 0, null)),
        (i = It(i, l, s, null)),
        (i.flags |= 2),
        (r.return = t),
        (i.return = t),
        (r.sibling = i),
        (t.child = r),
        t.mode & 1 && gn(t, e.child, null, s),
        (t.child.memoizedState = fo(s)),
        (t.memoizedState = co),
        i);
  if (!(t.mode & 1)) return Ir(e, t, s, null);
  if (l.data === "$!") {
    if (((r = l.nextSibling && l.nextSibling.dataset), r)) var a = r.dgst;
    return (r = a), (i = Error(S(419))), (r = wi(i, r, void 0)), Ir(e, t, s, r);
  }
  if (((a = (s & e.childLanes) !== 0), me || a)) {
    if (((r = ne), r !== null)) {
      switch (s & -s) {
        case 4:
          l = 2;
          break;
        case 16:
          l = 8;
          break;
        case 64:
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
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
          l = 32;
          break;
        case 536870912:
          l = 268435456;
          break;
        default:
          l = 0;
      }
      (l = l & (r.suspendedLanes | s) ? 0 : l),
        l !== 0 &&
          l !== i.retryLane &&
          ((i.retryLane = l), nt(e, l), $e(r, e, l, -1));
    }
    return gs(), (r = wi(Error(S(421)))), Ir(e, t, s, r);
  }
  return l.data === "$?"
    ? ((t.flags |= 128),
      (t.child = e.child),
      (t = Gp.bind(null, e)),
      (l._reactRetry = t),
      null)
    : ((e = i.treeContext),
      (ke = gt(l.nextSibling)),
      (Ce = t),
      (V = !0),
      (Ae = null),
      e !== null &&
        ((Le[Re++] = Je),
        (Le[Re++] = Ze),
        (Le[Re++] = $t),
        (Je = e.id),
        (Ze = e.overflow),
        ($t = t)),
      (t = ds(t, r.children)),
      (t.flags |= 4096),
      t);
}
function Ea(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  r !== null && (r.lanes |= t), lo(e.return, t, n);
}
function ji(e, t, n, r, l) {
  var i = e.memoizedState;
  i === null
    ? (e.memoizedState = {
        isBackwards: t,
        rendering: null,
        renderingStartTime: 0,
        last: r,
        tail: n,
        tailMode: l,
      })
    : ((i.isBackwards = t),
      (i.rendering = null),
      (i.renderingStartTime = 0),
      (i.last = r),
      (i.tail = n),
      (i.tailMode = l));
}
function Uc(e, t, n) {
  var r = t.pendingProps,
    l = r.revealOrder,
    i = r.tail;
  if ((ce(e, t, r.children, n), (r = H.current), r & 2))
    (r = (r & 1) | 2), (t.flags |= 128);
  else {
    if (e !== null && e.flags & 128)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && Ea(e, n, t);
        else if (e.tag === 19) Ea(e, n, t);
        else if (e.child !== null) {
          (e.child.return = e), (e = e.child);
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        (e.sibling.return = e.return), (e = e.sibling);
      }
    r &= 1;
  }
  if ((B(H, r), !(t.mode & 1))) t.memoizedState = null;
  else
    switch (l) {
      case "forwards":
        for (n = t.child, l = null; n !== null; )
          (e = n.alternate),
            e !== null && gl(e) === null && (l = n),
            (n = n.sibling);
        (n = l),
          n === null
            ? ((l = t.child), (t.child = null))
            : ((l = n.sibling), (n.sibling = null)),
          ji(t, !1, l, n, i);
        break;
      case "backwards":
        for (n = null, l = t.child, t.child = null; l !== null; ) {
          if (((e = l.alternate), e !== null && gl(e) === null)) {
            t.child = l;
            break;
          }
          (e = l.sibling), (l.sibling = n), (n = l), (l = e);
        }
        ji(t, !0, n, null, i);
        break;
      case "together":
        ji(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
  return t.child;
}
function qr(e, t) {
  !(t.mode & 1) &&
    e !== null &&
    ((e.alternate = null), (t.alternate = null), (t.flags |= 2));
}
function rt(e, t, n) {
  if (
    (e !== null && (t.dependencies = e.dependencies),
    (Wt |= t.lanes),
    !(n & t.childLanes))
  )
    return null;
  if (e !== null && t.child !== e.child) throw Error(S(153));
  if (t.child !== null) {
    for (
      e = t.child, n = jt(e, e.pendingProps), t.child = n, n.return = t;
      e.sibling !== null;

    )
      (e = e.sibling), (n = n.sibling = jt(e, e.pendingProps)), (n.return = t);
    n.sibling = null;
  }
  return t.child;
}
function Op(e, t, n) {
  switch (t.tag) {
    case 3:
      Bc(t), vn();
      break;
    case 5:
      pc(t);
      break;
    case 1:
      ge(t.type) && dl(t);
      break;
    case 4:
      rs(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context,
        l = t.memoizedProps.value;
      B(hl, r._currentValue), (r._currentValue = l);
      break;
    case 13:
      if (((r = t.memoizedState), r !== null))
        return r.dehydrated !== null
          ? (B(H, H.current & 1), (t.flags |= 128), null)
          : n & t.child.childLanes
          ? $c(e, t, n)
          : (B(H, H.current & 1),
            (e = rt(e, t, n)),
            e !== null ? e.sibling : null);
      B(H, H.current & 1);
      break;
    case 19:
      if (((r = (n & t.childLanes) !== 0), e.flags & 128)) {
        if (r) return Uc(e, t, n);
        t.flags |= 128;
      }
      if (
        ((l = t.memoizedState),
        l !== null &&
          ((l.rendering = null), (l.tail = null), (l.lastEffect = null)),
        B(H, H.current),
        r)
      )
        break;
      return null;
    case 22:
    case 23:
      return (t.lanes = 0), Ic(e, t, n);
  }
  return rt(e, t, n);
}
var Wc, po, Vc, Hc;
Wc = function (e, t) {
  for (var n = t.child; n !== null; ) {
    if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
    else if (n.tag !== 4 && n.child !== null) {
      (n.child.return = n), (n = n.child);
      continue;
    }
    if (n === t) break;
    for (; n.sibling === null; ) {
      if (n.return === null || n.return === t) return;
      n = n.return;
    }
    (n.sibling.return = n.return), (n = n.sibling);
  }
};
po = function () {};
Vc = function (e, t, n, r) {
  var l = e.memoizedProps;
  if (l !== r) {
    (e = t.stateNode), Ot(Ge.current);
    var i = null;
    switch (n) {
      case "input":
        (l = Fi(e, l)), (r = Fi(e, r)), (i = []);
        break;
      case "select":
        (l = K({}, l, { value: void 0 })),
          (r = K({}, r, { value: void 0 })),
          (i = []);
        break;
      case "textarea":
        (l = Ii(e, l)), (r = Ii(e, r)), (i = []);
        break;
      default:
        typeof l.onClick != "function" &&
          typeof r.onClick == "function" &&
          (e.onclick = ul);
    }
    Bi(n, r);
    var s;
    n = null;
    for (c in l)
      if (!r.hasOwnProperty(c) && l.hasOwnProperty(c) && l[c] != null)
        if (c === "style") {
          var a = l[c];
          for (s in a) a.hasOwnProperty(s) && (n || (n = {}), (n[s] = ""));
        } else
          c !== "dangerouslySetInnerHTML" &&
            c !== "children" &&
            c !== "suppressContentEditableWarning" &&
            c !== "suppressHydrationWarning" &&
            c !== "autoFocus" &&
            (Jn.hasOwnProperty(c)
              ? i || (i = [])
              : (i = i || []).push(c, null));
    for (c in r) {
      var u = r[c];
      if (
        ((a = l != null ? l[c] : void 0),
        r.hasOwnProperty(c) && u !== a && (u != null || a != null))
      )
        if (c === "style")
          if (a) {
            for (s in a)
              !a.hasOwnProperty(s) ||
                (u && u.hasOwnProperty(s)) ||
                (n || (n = {}), (n[s] = ""));
            for (s in u)
              u.hasOwnProperty(s) &&
                a[s] !== u[s] &&
                (n || (n = {}), (n[s] = u[s]));
          } else n || (i || (i = []), i.push(c, n)), (n = u);
        else
          c === "dangerouslySetInnerHTML"
            ? ((u = u ? u.__html : void 0),
              (a = a ? a.__html : void 0),
              u != null && a !== u && (i = i || []).push(c, u))
            : c === "children"
            ? (typeof u != "string" && typeof u != "number") ||
              (i = i || []).push(c, "" + u)
            : c !== "suppressContentEditableWarning" &&
              c !== "suppressHydrationWarning" &&
              (Jn.hasOwnProperty(c)
                ? (u != null && c === "onScroll" && $("scroll", e),
                  i || a === u || (i = []))
                : (i = i || []).push(c, u));
    }
    n && (i = i || []).push("style", n);
    var c = i;
    (t.updateQueue = c) && (t.flags |= 4);
  }
};
Hc = function (e, t, n, r) {
  n !== r && (t.flags |= 4);
};
function On(e, t) {
  if (!V)
    switch (e.tailMode) {
      case "hidden":
        t = e.tail;
        for (var n = null; t !== null; )
          t.alternate !== null && (n = t), (t = t.sibling);
        n === null ? (e.tail = null) : (n.sibling = null);
        break;
      case "collapsed":
        n = e.tail;
        for (var r = null; n !== null; )
          n.alternate !== null && (r = n), (n = n.sibling);
        r === null
          ? t || e.tail === null
            ? (e.tail = null)
            : (e.tail.sibling = null)
          : (r.sibling = null);
    }
}
function se(e) {
  var t = e.alternate !== null && e.alternate.child === e.child,
    n = 0,
    r = 0;
  if (t)
    for (var l = e.child; l !== null; )
      (n |= l.lanes | l.childLanes),
        (r |= l.subtreeFlags & 14680064),
        (r |= l.flags & 14680064),
        (l.return = e),
        (l = l.sibling);
  else
    for (l = e.child; l !== null; )
      (n |= l.lanes | l.childLanes),
        (r |= l.subtreeFlags),
        (r |= l.flags),
        (l.return = e),
        (l = l.sibling);
  return (e.subtreeFlags |= r), (e.childLanes = n), t;
}
function Dp(e, t, n) {
  var r = t.pendingProps;
  switch ((qo(t), t.tag)) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
      return se(t), null;
    case 1:
      return ge(t.type) && cl(), se(t), null;
    case 3:
      return (
        (r = t.stateNode),
        yn(),
        U(ve),
        U(ue),
        is(),
        r.pendingContext &&
          ((r.context = r.pendingContext), (r.pendingContext = null)),
        (e === null || e.child === null) &&
          (Or(t)
            ? (t.flags |= 4)
            : e === null ||
              (e.memoizedState.isDehydrated && !(t.flags & 256)) ||
              ((t.flags |= 1024), Ae !== null && (jo(Ae), (Ae = null)))),
        po(e, t),
        se(t),
        null
      );
    case 5:
      ls(t);
      var l = Ot(ur.current);
      if (((n = t.type), e !== null && t.stateNode != null))
        Vc(e, t, n, r, l),
          e.ref !== t.ref && ((t.flags |= 512), (t.flags |= 2097152));
      else {
        if (!r) {
          if (t.stateNode === null) throw Error(S(166));
          return se(t), null;
        }
        if (((e = Ot(Ge.current)), Or(t))) {
          (r = t.stateNode), (n = t.type);
          var i = t.memoizedProps;
          switch (((r[Qe] = t), (r[sr] = i), (e = (t.mode & 1) !== 0), n)) {
            case "dialog":
              $("cancel", r), $("close", r);
              break;
            case "iframe":
            case "object":
            case "embed":
              $("load", r);
              break;
            case "video":
            case "audio":
              for (l = 0; l < Un.length; l++) $(Un[l], r);
              break;
            case "source":
              $("error", r);
              break;
            case "img":
            case "image":
            case "link":
              $("error", r), $("load", r);
              break;
            case "details":
              $("toggle", r);
              break;
            case "input":
              Os(r, i), $("invalid", r);
              break;
            case "select":
              (r._wrapperState = { wasMultiple: !!i.multiple }),
                $("invalid", r);
              break;
            case "textarea":
              Is(r, i), $("invalid", r);
          }
          Bi(n, i), (l = null);
          for (var s in i)
            if (i.hasOwnProperty(s)) {
              var a = i[s];
              s === "children"
                ? typeof a == "string"
                  ? r.textContent !== a &&
                    (i.suppressHydrationWarning !== !0 &&
                      Fr(r.textContent, a, e),
                    (l = ["children", a]))
                  : typeof a == "number" &&
                    r.textContent !== "" + a &&
                    (i.suppressHydrationWarning !== !0 &&
                      Fr(r.textContent, a, e),
                    (l = ["children", "" + a]))
                : Jn.hasOwnProperty(s) &&
                  a != null &&
                  s === "onScroll" &&
                  $("scroll", r);
            }
          switch (n) {
            case "input":
              Er(r), Ds(r, i, !0);
              break;
            case "textarea":
              Er(r), As(r);
              break;
            case "select":
            case "option":
              break;
            default:
              typeof i.onClick == "function" && (r.onclick = ul);
          }
          (r = l), (t.updateQueue = r), r !== null && (t.flags |= 4);
        } else {
          (s = l.nodeType === 9 ? l : l.ownerDocument),
            e === "http://www.w3.org/1999/xhtml" && (e = yu(n)),
            e === "http://www.w3.org/1999/xhtml"
              ? n === "script"
                ? ((e = s.createElement("div")),
                  (e.innerHTML = "<script></script>"),
                  (e = e.removeChild(e.firstChild)))
                : typeof r.is == "string"
                ? (e = s.createElement(n, { is: r.is }))
                : ((e = s.createElement(n)),
                  n === "select" &&
                    ((s = e),
                    r.multiple
                      ? (s.multiple = !0)
                      : r.size && (s.size = r.size)))
              : (e = s.createElementNS(e, n)),
            (e[Qe] = t),
            (e[sr] = r),
            Wc(e, t, !1, !1),
            (t.stateNode = e);
          e: {
            switch (((s = $i(n, r)), n)) {
              case "dialog":
                $("cancel", e), $("close", e), (l = r);
                break;
              case "iframe":
              case "object":
              case "embed":
                $("load", e), (l = r);
                break;
              case "video":
              case "audio":
                for (l = 0; l < Un.length; l++) $(Un[l], e);
                l = r;
                break;
              case "source":
                $("error", e), (l = r);
                break;
              case "img":
              case "image":
              case "link":
                $("error", e), $("load", e), (l = r);
                break;
              case "details":
                $("toggle", e), (l = r);
                break;
              case "input":
                Os(e, r), (l = Fi(e, r)), $("invalid", e);
                break;
              case "option":
                l = r;
                break;
              case "select":
                (e._wrapperState = { wasMultiple: !!r.multiple }),
                  (l = K({}, r, { value: void 0 })),
                  $("invalid", e);
                break;
              case "textarea":
                Is(e, r), (l = Ii(e, r)), $("invalid", e);
                break;
              default:
                l = r;
            }
            Bi(n, l), (a = l);
            for (i in a)
              if (a.hasOwnProperty(i)) {
                var u = a[i];
                i === "style"
                  ? ju(e, u)
                  : i === "dangerouslySetInnerHTML"
                  ? ((u = u ? u.__html : void 0), u != null && xu(e, u))
                  : i === "children"
                  ? typeof u == "string"
                    ? (n !== "textarea" || u !== "") && Zn(e, u)
                    : typeof u == "number" && Zn(e, "" + u)
                  : i !== "suppressContentEditableWarning" &&
                    i !== "suppressHydrationWarning" &&
                    i !== "autoFocus" &&
                    (Jn.hasOwnProperty(i)
                      ? u != null && i === "onScroll" && $("scroll", e)
                      : u != null && Oo(e, i, u, s));
              }
            switch (n) {
              case "input":
                Er(e), Ds(e, r, !1);
                break;
              case "textarea":
                Er(e), As(e);
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + St(r.value));
                break;
              case "select":
                (e.multiple = !!r.multiple),
                  (i = r.value),
                  i != null
                    ? an(e, !!r.multiple, i, !1)
                    : r.defaultValue != null &&
                      an(e, !!r.multiple, r.defaultValue, !0);
                break;
              default:
                typeof l.onClick == "function" && (e.onclick = ul);
            }
            switch (n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                r = !!r.autoFocus;
                break e;
              case "img":
                r = !0;
                break e;
              default:
                r = !1;
            }
          }
          r && (t.flags |= 4);
        }
        t.ref !== null && ((t.flags |= 512), (t.flags |= 2097152));
      }
      return se(t), null;
    case 6:
      if (e && t.stateNode != null) Hc(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null) throw Error(S(166));
        if (((n = Ot(ur.current)), Ot(Ge.current), Or(t))) {
          if (
            ((r = t.stateNode),
            (n = t.memoizedProps),
            (r[Qe] = t),
            (i = r.nodeValue !== n) && ((e = Ce), e !== null))
          )
            switch (e.tag) {
              case 3:
                Fr(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 &&
                  Fr(r.nodeValue, n, (e.mode & 1) !== 0);
            }
          i && (t.flags |= 4);
        } else
          (r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r)),
            (r[Qe] = t),
            (t.stateNode = r);
      }
      return se(t), null;
    case 13:
      if (
        (U(H),
        (r = t.memoizedState),
        e === null ||
          (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
      ) {
        if (V && ke !== null && t.mode & 1 && !(t.flags & 128))
          ac(), vn(), (t.flags |= 98560), (i = !1);
        else if (((i = Or(t)), r !== null && r.dehydrated !== null)) {
          if (e === null) {
            if (!i) throw Error(S(318));
            if (
              ((i = t.memoizedState),
              (i = i !== null ? i.dehydrated : null),
              !i)
            )
              throw Error(S(317));
            i[Qe] = t;
          } else
            vn(), !(t.flags & 128) && (t.memoizedState = null), (t.flags |= 4);
          se(t), (i = !1);
        } else Ae !== null && (jo(Ae), (Ae = null)), (i = !0);
        if (!i) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128
        ? ((t.lanes = n), t)
        : ((r = r !== null),
          r !== (e !== null && e.memoizedState !== null) &&
            r &&
            ((t.child.flags |= 8192),
            t.mode & 1 &&
              (e === null || H.current & 1 ? b === 0 && (b = 3) : gs())),
          t.updateQueue !== null && (t.flags |= 4),
          se(t),
          null);
    case 4:
      return (
        yn(), po(e, t), e === null && ir(t.stateNode.containerInfo), se(t), null
      );
    case 10:
      return es(t.type._context), se(t), null;
    case 17:
      return ge(t.type) && cl(), se(t), null;
    case 19:
      if ((U(H), (i = t.memoizedState), i === null)) return se(t), null;
      if (((r = (t.flags & 128) !== 0), (s = i.rendering), s === null))
        if (r) On(i, !1);
        else {
          if (b !== 0 || (e !== null && e.flags & 128))
            for (e = t.child; e !== null; ) {
              if (((s = gl(e)), s !== null)) {
                for (
                  t.flags |= 128,
                    On(i, !1),
                    r = s.updateQueue,
                    r !== null && ((t.updateQueue = r), (t.flags |= 4)),
                    t.subtreeFlags = 0,
                    r = n,
                    n = t.child;
                  n !== null;

                )
                  (i = n),
                    (e = r),
                    (i.flags &= 14680066),
                    (s = i.alternate),
                    s === null
                      ? ((i.childLanes = 0),
                        (i.lanes = e),
                        (i.child = null),
                        (i.subtreeFlags = 0),
                        (i.memoizedProps = null),
                        (i.memoizedState = null),
                        (i.updateQueue = null),
                        (i.dependencies = null),
                        (i.stateNode = null))
                      : ((i.childLanes = s.childLanes),
                        (i.lanes = s.lanes),
                        (i.child = s.child),
                        (i.subtreeFlags = 0),
                        (i.deletions = null),
                        (i.memoizedProps = s.memoizedProps),
                        (i.memoizedState = s.memoizedState),
                        (i.updateQueue = s.updateQueue),
                        (i.type = s.type),
                        (e = s.dependencies),
                        (i.dependencies =
                          e === null
                            ? null
                            : {
                                lanes: e.lanes,
                                firstContext: e.firstContext,
                              })),
                    (n = n.sibling);
                return B(H, (H.current & 1) | 2), t.child;
              }
              e = e.sibling;
            }
          i.tail !== null &&
            q() > wn &&
            ((t.flags |= 128), (r = !0), On(i, !1), (t.lanes = 4194304));
        }
      else {
        if (!r)
          if (((e = gl(s)), e !== null)) {
            if (
              ((t.flags |= 128),
              (r = !0),
              (n = e.updateQueue),
              n !== null && ((t.updateQueue = n), (t.flags |= 4)),
              On(i, !0),
              i.tail === null && i.tailMode === "hidden" && !s.alternate && !V)
            )
              return se(t), null;
          } else
            2 * q() - i.renderingStartTime > wn &&
              n !== 1073741824 &&
              ((t.flags |= 128), (r = !0), On(i, !1), (t.lanes = 4194304));
        i.isBackwards
          ? ((s.sibling = t.child), (t.child = s))
          : ((n = i.last),
            n !== null ? (n.sibling = s) : (t.child = s),
            (i.last = s));
      }
      return i.tail !== null
        ? ((t = i.tail),
          (i.rendering = t),
          (i.tail = t.sibling),
          (i.renderingStartTime = q()),
          (t.sibling = null),
          (n = H.current),
          B(H, r ? (n & 1) | 2 : n & 1),
          t)
        : (se(t), null);
    case 22:
    case 23:
      return (
        vs(),
        (r = t.memoizedState !== null),
        e !== null && (e.memoizedState !== null) !== r && (t.flags |= 8192),
        r && t.mode & 1
          ? je & 1073741824 && (se(t), t.subtreeFlags & 6 && (t.flags |= 8192))
          : se(t),
        null
      );
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(S(156, t.tag));
}
function Ip(e, t) {
  switch ((qo(t), t.tag)) {
    case 1:
      return (
        ge(t.type) && cl(),
        (e = t.flags),
        e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 3:
      return (
        yn(),
        U(ve),
        U(ue),
        is(),
        (e = t.flags),
        e & 65536 && !(e & 128) ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 5:
      return ls(t), null;
    case 13:
      if ((U(H), (e = t.memoizedState), e !== null && e.dehydrated !== null)) {
        if (t.alternate === null) throw Error(S(340));
        vn();
      }
      return (
        (e = t.flags), e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 19:
      return U(H), null;
    case 4:
      return yn(), null;
    case 10:
      return es(t.type._context), null;
    case 22:
    case 23:
      return vs(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var Ar = !1,
  ae = !1,
  Ap = typeof WeakSet == "function" ? WeakSet : Set,
  P = null;
function on(e, t) {
  var n = e.ref;
  if (n !== null)
    if (typeof n == "function")
      try {
        n(null);
      } catch (r) {
        G(e, t, r);
      }
    else n.current = null;
}
function ho(e, t, n) {
  try {
    n();
  } catch (r) {
    G(e, t, r);
  }
}
var Pa = !1;
function Bp(e, t) {
  if (((qi = ol), (e = Yu()), Xo(e))) {
    if ("selectionStart" in e)
      var n = { start: e.selectionStart, end: e.selectionEnd };
    else
      e: {
        n = ((n = e.ownerDocument) && n.defaultView) || window;
        var r = n.getSelection && n.getSelection();
        if (r && r.rangeCount !== 0) {
          n = r.anchorNode;
          var l = r.anchorOffset,
            i = r.focusNode;
          r = r.focusOffset;
          try {
            n.nodeType, i.nodeType;
          } catch {
            n = null;
            break e;
          }
          var s = 0,
            a = -1,
            u = -1,
            c = 0,
            m = 0,
            f = e,
            v = null;
          t: for (;;) {
            for (
              var x;
              f !== n || (l !== 0 && f.nodeType !== 3) || (a = s + l),
                f !== i || (r !== 0 && f.nodeType !== 3) || (u = s + r),
                f.nodeType === 3 && (s += f.nodeValue.length),
                (x = f.firstChild) !== null;

            )
              (v = f), (f = x);
            for (;;) {
              if (f === e) break t;
              if (
                (v === n && ++c === l && (a = s),
                v === i && ++m === r && (u = s),
                (x = f.nextSibling) !== null)
              )
                break;
              (f = v), (v = f.parentNode);
            }
            f = x;
          }
          n = a === -1 || u === -1 ? null : { start: a, end: u };
        } else n = null;
      }
    n = n || { start: 0, end: 0 };
  } else n = null;
  for (Ji = { focusedElem: e, selectionRange: n }, ol = !1, P = t; P !== null; )
    if (((t = P), (e = t.child), (t.subtreeFlags & 1028) !== 0 && e !== null))
      (e.return = t), (P = e);
    else
      for (; P !== null; ) {
        t = P;
        try {
          var y = t.alternate;
          if (t.flags & 1024)
            switch (t.tag) {
              case 0:
              case 11:
              case 15:
                break;
              case 1:
                if (y !== null) {
                  var k = y.memoizedProps,
                    j = y.memoizedState,
                    p = t.stateNode,
                    d = p.getSnapshotBeforeUpdate(
                      t.elementType === t.type ? k : De(t.type, k),
                      j
                    );
                  p.__reactInternalSnapshotBeforeUpdate = d;
                }
                break;
              case 3:
                var h = t.stateNode.containerInfo;
                h.nodeType === 1
                  ? (h.textContent = "")
                  : h.nodeType === 9 &&
                    h.documentElement &&
                    h.removeChild(h.documentElement);
                break;
              case 5:
              case 6:
              case 4:
              case 17:
                break;
              default:
                throw Error(S(163));
            }
        } catch (g) {
          G(t, t.return, g);
        }
        if (((e = t.sibling), e !== null)) {
          (e.return = t.return), (P = e);
          break;
        }
        P = t.return;
      }
  return (y = Pa), (Pa = !1), y;
}
function Xn(e, t, n) {
  var r = t.updateQueue;
  if (((r = r !== null ? r.lastEffect : null), r !== null)) {
    var l = (r = r.next);
    do {
      if ((l.tag & e) === e) {
        var i = l.destroy;
        (l.destroy = void 0), i !== void 0 && ho(t, n, i);
      }
      l = l.next;
    } while (l !== r);
  }
}
function Il(e, t) {
  if (
    ((t = t.updateQueue), (t = t !== null ? t.lastEffect : null), t !== null)
  ) {
    var n = (t = t.next);
    do {
      if ((n.tag & e) === e) {
        var r = n.create;
        n.destroy = r();
      }
      n = n.next;
    } while (n !== t);
  }
}
function mo(e) {
  var t = e.ref;
  if (t !== null) {
    var n = e.stateNode;
    switch (e.tag) {
      case 5:
        e = n;
        break;
      default:
        e = n;
    }
    typeof t == "function" ? t(e) : (t.current = e);
  }
}
function Qc(e) {
  var t = e.alternate;
  t !== null && ((e.alternate = null), Qc(t)),
    (e.child = null),
    (e.deletions = null),
    (e.sibling = null),
    e.tag === 5 &&
      ((t = e.stateNode),
      t !== null &&
        (delete t[Qe], delete t[sr], delete t[eo], delete t[jp], delete t[kp])),
    (e.stateNode = null),
    (e.return = null),
    (e.dependencies = null),
    (e.memoizedProps = null),
    (e.memoizedState = null),
    (e.pendingProps = null),
    (e.stateNode = null),
    (e.updateQueue = null);
}
function Kc(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function _a(e) {
  e: for (;;) {
    for (; e.sibling === null; ) {
      if (e.return === null || Kc(e.return)) return null;
      e = e.return;
    }
    for (
      e.sibling.return = e.return, e = e.sibling;
      e.tag !== 5 && e.tag !== 6 && e.tag !== 18;

    ) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      (e.child.return = e), (e = e.child);
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function vo(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6)
    (e = e.stateNode),
      t
        ? n.nodeType === 8
          ? n.parentNode.insertBefore(e, t)
          : n.insertBefore(e, t)
        : (n.nodeType === 8
            ? ((t = n.parentNode), t.insertBefore(e, n))
            : ((t = n), t.appendChild(e)),
          (n = n._reactRootContainer),
          n != null || t.onclick !== null || (t.onclick = ul));
  else if (r !== 4 && ((e = e.child), e !== null))
    for (vo(e, t, n), e = e.sibling; e !== null; ) vo(e, t, n), (e = e.sibling);
}
function go(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6)
    (e = e.stateNode), t ? n.insertBefore(e, t) : n.appendChild(e);
  else if (r !== 4 && ((e = e.child), e !== null))
    for (go(e, t, n), e = e.sibling; e !== null; ) go(e, t, n), (e = e.sibling);
}
var re = null,
  Ie = !1;
function ot(e, t, n) {
  for (n = n.child; n !== null; ) Gc(e, t, n), (n = n.sibling);
}
function Gc(e, t, n) {
  if (Ke && typeof Ke.onCommitFiberUnmount == "function")
    try {
      Ke.onCommitFiberUnmount(Ll, n);
    } catch {}
  switch (n.tag) {
    case 5:
      ae || on(n, t);
    case 6:
      var r = re,
        l = Ie;
      (re = null),
        ot(e, t, n),
        (re = r),
        (Ie = l),
        re !== null &&
          (Ie
            ? ((e = re),
              (n = n.stateNode),
              e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n))
            : re.removeChild(n.stateNode));
      break;
    case 18:
      re !== null &&
        (Ie
          ? ((e = re),
            (n = n.stateNode),
            e.nodeType === 8
              ? hi(e.parentNode, n)
              : e.nodeType === 1 && hi(e, n),
            nr(e))
          : hi(re, n.stateNode));
      break;
    case 4:
      (r = re),
        (l = Ie),
        (re = n.stateNode.containerInfo),
        (Ie = !0),
        ot(e, t, n),
        (re = r),
        (Ie = l);
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (
        !ae &&
        ((r = n.updateQueue), r !== null && ((r = r.lastEffect), r !== null))
      ) {
        l = r = r.next;
        do {
          var i = l,
            s = i.destroy;
          (i = i.tag),
            s !== void 0 && (i & 2 || i & 4) && ho(n, t, s),
            (l = l.next);
        } while (l !== r);
      }
      ot(e, t, n);
      break;
    case 1:
      if (
        !ae &&
        (on(n, t),
        (r = n.stateNode),
        typeof r.componentWillUnmount == "function")
      )
        try {
          (r.props = n.memoizedProps),
            (r.state = n.memoizedState),
            r.componentWillUnmount();
        } catch (a) {
          G(n, t, a);
        }
      ot(e, t, n);
      break;
    case 21:
      ot(e, t, n);
      break;
    case 22:
      n.mode & 1
        ? ((ae = (r = ae) || n.memoizedState !== null), ot(e, t, n), (ae = r))
        : ot(e, t, n);
      break;
    default:
      ot(e, t, n);
  }
}
function La(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    n === null && (n = e.stateNode = new Ap()),
      t.forEach(function (r) {
        var l = Xp.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(l, l));
      });
  }
}
function Oe(e, t) {
  var n = t.deletions;
  if (n !== null)
    for (var r = 0; r < n.length; r++) {
      var l = n[r];
      try {
        var i = e,
          s = t,
          a = s;
        e: for (; a !== null; ) {
          switch (a.tag) {
            case 5:
              (re = a.stateNode), (Ie = !1);
              break e;
            case 3:
              (re = a.stateNode.containerInfo), (Ie = !0);
              break e;
            case 4:
              (re = a.stateNode.containerInfo), (Ie = !0);
              break e;
          }
          a = a.return;
        }
        if (re === null) throw Error(S(160));
        Gc(i, s, l), (re = null), (Ie = !1);
        var u = l.alternate;
        u !== null && (u.return = null), (l.return = null);
      } catch (c) {
        G(l, t, c);
      }
    }
  if (t.subtreeFlags & 12854)
    for (t = t.child; t !== null; ) Xc(t, e), (t = t.sibling);
}
function Xc(e, t) {
  var n = e.alternate,
    r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if ((Oe(t, e), Ve(e), r & 4)) {
        try {
          Xn(3, e, e.return), Il(3, e);
        } catch (k) {
          G(e, e.return, k);
        }
        try {
          Xn(5, e, e.return);
        } catch (k) {
          G(e, e.return, k);
        }
      }
      break;
    case 1:
      Oe(t, e), Ve(e), r & 512 && n !== null && on(n, n.return);
      break;
    case 5:
      if (
        (Oe(t, e),
        Ve(e),
        r & 512 && n !== null && on(n, n.return),
        e.flags & 32)
      ) {
        var l = e.stateNode;
        try {
          Zn(l, "");
        } catch (k) {
          G(e, e.return, k);
        }
      }
      if (r & 4 && ((l = e.stateNode), l != null)) {
        var i = e.memoizedProps,
          s = n !== null ? n.memoizedProps : i,
          a = e.type,
          u = e.updateQueue;
        if (((e.updateQueue = null), u !== null))
          try {
            a === "input" && i.type === "radio" && i.name != null && vu(l, i),
              $i(a, s);
            var c = $i(a, i);
            for (s = 0; s < u.length; s += 2) {
              var m = u[s],
                f = u[s + 1];
              m === "style"
                ? ju(l, f)
                : m === "dangerouslySetInnerHTML"
                ? xu(l, f)
                : m === "children"
                ? Zn(l, f)
                : Oo(l, m, f, c);
            }
            switch (a) {
              case "input":
                Oi(l, i);
                break;
              case "textarea":
                gu(l, i);
                break;
              case "select":
                var v = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!i.multiple;
                var x = i.value;
                x != null
                  ? an(l, !!i.multiple, x, !1)
                  : v !== !!i.multiple &&
                    (i.defaultValue != null
                      ? an(l, !!i.multiple, i.defaultValue, !0)
                      : an(l, !!i.multiple, i.multiple ? [] : "", !1));
            }
            l[sr] = i;
          } catch (k) {
            G(e, e.return, k);
          }
      }
      break;
    case 6:
      if ((Oe(t, e), Ve(e), r & 4)) {
        if (e.stateNode === null) throw Error(S(162));
        (l = e.stateNode), (i = e.memoizedProps);
        try {
          l.nodeValue = i;
        } catch (k) {
          G(e, e.return, k);
        }
      }
      break;
    case 3:
      if (
        (Oe(t, e), Ve(e), r & 4 && n !== null && n.memoizedState.isDehydrated)
      )
        try {
          nr(t.containerInfo);
        } catch (k) {
          G(e, e.return, k);
        }
      break;
    case 4:
      Oe(t, e), Ve(e);
      break;
    case 13:
      Oe(t, e),
        Ve(e),
        (l = e.child),
        l.flags & 8192 &&
          ((i = l.memoizedState !== null),
          (l.stateNode.isHidden = i),
          !i ||
            (l.alternate !== null && l.alternate.memoizedState !== null) ||
            (hs = q())),
        r & 4 && La(e);
      break;
    case 22:
      if (
        ((m = n !== null && n.memoizedState !== null),
        e.mode & 1 ? ((ae = (c = ae) || m), Oe(t, e), (ae = c)) : Oe(t, e),
        Ve(e),
        r & 8192)
      ) {
        if (
          ((c = e.memoizedState !== null),
          (e.stateNode.isHidden = c) && !m && e.mode & 1)
        )
          for (P = e, m = e.child; m !== null; ) {
            for (f = P = m; P !== null; ) {
              switch (((v = P), (x = v.child), v.tag)) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Xn(4, v, v.return);
                  break;
                case 1:
                  on(v, v.return);
                  var y = v.stateNode;
                  if (typeof y.componentWillUnmount == "function") {
                    (r = v), (n = v.return);
                    try {
                      (t = r),
                        (y.props = t.memoizedProps),
                        (y.state = t.memoizedState),
                        y.componentWillUnmount();
                    } catch (k) {
                      G(r, n, k);
                    }
                  }
                  break;
                case 5:
                  on(v, v.return);
                  break;
                case 22:
                  if (v.memoizedState !== null) {
                    Ma(f);
                    continue;
                  }
              }
              x !== null ? ((x.return = v), (P = x)) : Ma(f);
            }
            m = m.sibling;
          }
        e: for (m = null, f = e; ; ) {
          if (f.tag === 5) {
            if (m === null) {
              m = f;
              try {
                (l = f.stateNode),
                  c
                    ? ((i = l.style),
                      typeof i.setProperty == "function"
                        ? i.setProperty("display", "none", "important")
                        : (i.display = "none"))
                    : ((a = f.stateNode),
                      (u = f.memoizedProps.style),
                      (s =
                        u != null && u.hasOwnProperty("display")
                          ? u.display
                          : null),
                      (a.style.display = wu("display", s)));
              } catch (k) {
                G(e, e.return, k);
              }
            }
          } else if (f.tag === 6) {
            if (m === null)
              try {
                f.stateNode.nodeValue = c ? "" : f.memoizedProps;
              } catch (k) {
                G(e, e.return, k);
              }
          } else if (
            ((f.tag !== 22 && f.tag !== 23) ||
              f.memoizedState === null ||
              f === e) &&
            f.child !== null
          ) {
            (f.child.return = f), (f = f.child);
            continue;
          }
          if (f === e) break e;
          for (; f.sibling === null; ) {
            if (f.return === null || f.return === e) break e;
            m === f && (m = null), (f = f.return);
          }
          m === f && (m = null), (f.sibling.return = f.return), (f = f.sibling);
        }
      }
      break;
    case 19:
      Oe(t, e), Ve(e), r & 4 && La(e);
      break;
    case 21:
      break;
    default:
      Oe(t, e), Ve(e);
  }
}
function Ve(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null; ) {
          if (Kc(n)) {
            var r = n;
            break e;
          }
          n = n.return;
        }
        throw Error(S(160));
      }
      switch (r.tag) {
        case 5:
          var l = r.stateNode;
          r.flags & 32 && (Zn(l, ""), (r.flags &= -33));
          var i = _a(e);
          go(e, i, l);
          break;
        case 3:
        case 4:
          var s = r.stateNode.containerInfo,
            a = _a(e);
          vo(e, a, s);
          break;
        default:
          throw Error(S(161));
      }
    } catch (u) {
      G(e, e.return, u);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function $p(e, t, n) {
  (P = e), Yc(e);
}
function Yc(e, t, n) {
  for (var r = (e.mode & 1) !== 0; P !== null; ) {
    var l = P,
      i = l.child;
    if (l.tag === 22 && r) {
      var s = l.memoizedState !== null || Ar;
      if (!s) {
        var a = l.alternate,
          u = (a !== null && a.memoizedState !== null) || ae;
        a = Ar;
        var c = ae;
        if (((Ar = s), (ae = u) && !c))
          for (P = l; P !== null; )
            (s = P),
              (u = s.child),
              s.tag === 22 && s.memoizedState !== null
                ? za(l)
                : u !== null
                ? ((u.return = s), (P = u))
                : za(l);
        for (; i !== null; ) (P = i), Yc(i), (i = i.sibling);
        (P = l), (Ar = a), (ae = c);
      }
      Ra(e);
    } else
      l.subtreeFlags & 8772 && i !== null ? ((i.return = l), (P = i)) : Ra(e);
  }
}
function Ra(e) {
  for (; P !== null; ) {
    var t = P;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772)
          switch (t.tag) {
            case 0:
            case 11:
            case 15:
              ae || Il(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !ae)
                if (n === null) r.componentDidMount();
                else {
                  var l =
                    t.elementType === t.type
                      ? n.memoizedProps
                      : De(t.type, n.memoizedProps);
                  r.componentDidUpdate(
                    l,
                    n.memoizedState,
                    r.__reactInternalSnapshotBeforeUpdate
                  );
                }
              var i = t.updateQueue;
              i !== null && ha(t, i, r);
              break;
            case 3:
              var s = t.updateQueue;
              if (s !== null) {
                if (((n = null), t.child !== null))
                  switch (t.child.tag) {
                    case 5:
                      n = t.child.stateNode;
                      break;
                    case 1:
                      n = t.child.stateNode;
                  }
                ha(t, s, n);
              }
              break;
            case 5:
              var a = t.stateNode;
              if (n === null && t.flags & 4) {
                n = a;
                var u = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    u.autoFocus && n.focus();
                    break;
                  case "img":
                    u.src && (n.src = u.src);
                }
              }
              break;
            case 6:
              break;
            case 4:
              break;
            case 12:
              break;
            case 13:
              if (t.memoizedState === null) {
                var c = t.alternate;
                if (c !== null) {
                  var m = c.memoizedState;
                  if (m !== null) {
                    var f = m.dehydrated;
                    f !== null && nr(f);
                  }
                }
              }
              break;
            case 19:
            case 17:
            case 21:
            case 22:
            case 23:
            case 25:
              break;
            default:
              throw Error(S(163));
          }
        ae || (t.flags & 512 && mo(t));
      } catch (v) {
        G(t, t.return, v);
      }
    }
    if (t === e) {
      P = null;
      break;
    }
    if (((n = t.sibling), n !== null)) {
      (n.return = t.return), (P = n);
      break;
    }
    P = t.return;
  }
}
function Ma(e) {
  for (; P !== null; ) {
    var t = P;
    if (t === e) {
      P = null;
      break;
    }
    var n = t.sibling;
    if (n !== null) {
      (n.return = t.return), (P = n);
      break;
    }
    P = t.return;
  }
}
function za(e) {
  for (; P !== null; ) {
    var t = P;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            Il(4, t);
          } catch (u) {
            G(t, n, u);
          }
          break;
        case 1:
          var r = t.stateNode;
          if (typeof r.componentDidMount == "function") {
            var l = t.return;
            try {
              r.componentDidMount();
            } catch (u) {
              G(t, l, u);
            }
          }
          var i = t.return;
          try {
            mo(t);
          } catch (u) {
            G(t, i, u);
          }
          break;
        case 5:
          var s = t.return;
          try {
            mo(t);
          } catch (u) {
            G(t, s, u);
          }
      }
    } catch (u) {
      G(t, t.return, u);
    }
    if (t === e) {
      P = null;
      break;
    }
    var a = t.sibling;
    if (a !== null) {
      (a.return = t.return), (P = a);
      break;
    }
    P = t.return;
  }
}
var Up = Math.ceil,
  wl = lt.ReactCurrentDispatcher,
  fs = lt.ReactCurrentOwner,
  ze = lt.ReactCurrentBatchConfig,
  I = 0,
  ne = null,
  J = null,
  le = 0,
  je = 0,
  sn = Et(0),
  b = 0,
  pr = null,
  Wt = 0,
  Al = 0,
  ps = 0,
  Yn = null,
  he = null,
  hs = 0,
  wn = 1 / 0,
  Ye = null,
  jl = !1,
  yo = null,
  xt = null,
  Br = !1,
  ft = null,
  kl = 0,
  qn = 0,
  xo = null,
  Jr = -1,
  Zr = 0;
function de() {
  return I & 6 ? q() : Jr !== -1 ? Jr : (Jr = q());
}
function wt(e) {
  return e.mode & 1
    ? I & 2 && le !== 0
      ? le & -le
      : Cp.transition !== null
      ? (Zr === 0 && (Zr = Tu()), Zr)
      : ((e = A),
        e !== 0 || ((e = window.event), (e = e === void 0 ? 16 : $u(e.type))),
        e)
    : 1;
}
function $e(e, t, n, r) {
  if (50 < qn) throw ((qn = 0), (xo = null), Error(S(185)));
  gr(e, n, r),
    (!(I & 2) || e !== ne) &&
      (e === ne && (!(I & 2) && (Al |= n), b === 4 && ct(e, le)),
      ye(e, r),
      n === 1 && I === 0 && !(t.mode & 1) && ((wn = q() + 500), Fl && Pt()));
}
function ye(e, t) {
  var n = e.callbackNode;
  Cf(e, t);
  var r = il(e, e === ne ? le : 0);
  if (r === 0)
    n !== null && Us(n), (e.callbackNode = null), (e.callbackPriority = 0);
  else if (((t = r & -r), e.callbackPriority !== t)) {
    if ((n != null && Us(n), t === 1))
      e.tag === 0 ? Sp(Ta.bind(null, e)) : ic(Ta.bind(null, e)),
        xp(function () {
          !(I & 6) && Pt();
        }),
        (n = null);
    else {
      switch (Fu(r)) {
        case 1:
          n = $o;
          break;
        case 4:
          n = Mu;
          break;
        case 16:
          n = ll;
          break;
        case 536870912:
          n = zu;
          break;
        default:
          n = ll;
      }
      n = rd(n, qc.bind(null, e));
    }
    (e.callbackPriority = t), (e.callbackNode = n);
  }
}
function qc(e, t) {
  if (((Jr = -1), (Zr = 0), I & 6)) throw Error(S(327));
  var n = e.callbackNode;
  if (pn() && e.callbackNode !== n) return null;
  var r = il(e, e === ne ? le : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || t) t = Sl(e, r);
  else {
    t = r;
    var l = I;
    I |= 2;
    var i = Zc();
    (ne !== e || le !== t) && ((Ye = null), (wn = q() + 500), Dt(e, t));
    do
      try {
        Hp();
        break;
      } catch (a) {
        Jc(e, a);
      }
    while (!0);
    bo(),
      (wl.current = i),
      (I = l),
      J !== null ? (t = 0) : ((ne = null), (le = 0), (t = b));
  }
  if (t !== 0) {
    if (
      (t === 2 && ((l = Qi(e)), l !== 0 && ((r = l), (t = wo(e, l)))), t === 1)
    )
      throw ((n = pr), Dt(e, 0), ct(e, r), ye(e, q()), n);
    if (t === 6) ct(e, r);
    else {
      if (
        ((l = e.current.alternate),
        !(r & 30) &&
          !Wp(l) &&
          ((t = Sl(e, r)),
          t === 2 && ((i = Qi(e)), i !== 0 && ((r = i), (t = wo(e, i)))),
          t === 1))
      )
        throw ((n = pr), Dt(e, 0), ct(e, r), ye(e, q()), n);
      switch (((e.finishedWork = l), (e.finishedLanes = r), t)) {
        case 0:
        case 1:
          throw Error(S(345));
        case 2:
          zt(e, he, Ye);
          break;
        case 3:
          if (
            (ct(e, r), (r & 130023424) === r && ((t = hs + 500 - q()), 10 < t))
          ) {
            if (il(e, 0) !== 0) break;
            if (((l = e.suspendedLanes), (l & r) !== r)) {
              de(), (e.pingedLanes |= e.suspendedLanes & l);
              break;
            }
            e.timeoutHandle = bi(zt.bind(null, e, he, Ye), t);
            break;
          }
          zt(e, he, Ye);
          break;
        case 4:
          if ((ct(e, r), (r & 4194240) === r)) break;
          for (t = e.eventTimes, l = -1; 0 < r; ) {
            var s = 31 - Be(r);
            (i = 1 << s), (s = t[s]), s > l && (l = s), (r &= ~i);
          }
          if (
            ((r = l),
            (r = q() - r),
            (r =
              (120 > r
                ? 120
                : 480 > r
                ? 480
                : 1080 > r
                ? 1080
                : 1920 > r
                ? 1920
                : 3e3 > r
                ? 3e3
                : 4320 > r
                ? 4320
                : 1960 * Up(r / 1960)) - r),
            10 < r)
          ) {
            e.timeoutHandle = bi(zt.bind(null, e, he, Ye), r);
            break;
          }
          zt(e, he, Ye);
          break;
        case 5:
          zt(e, he, Ye);
          break;
        default:
          throw Error(S(329));
      }
    }
  }
  return ye(e, q()), e.callbackNode === n ? qc.bind(null, e) : null;
}
function wo(e, t) {
  var n = Yn;
  return (
    e.current.memoizedState.isDehydrated && (Dt(e, t).flags |= 256),
    (e = Sl(e, t)),
    e !== 2 && ((t = he), (he = n), t !== null && jo(t)),
    e
  );
}
function jo(e) {
  he === null ? (he = e) : he.push.apply(he, e);
}
function Wp(e) {
  for (var t = e; ; ) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && ((n = n.stores), n !== null))
        for (var r = 0; r < n.length; r++) {
          var l = n[r],
            i = l.getSnapshot;
          l = l.value;
          try {
            if (!Ue(i(), l)) return !1;
          } catch {
            return !1;
          }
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
function ct(e, t) {
  for (
    t &= ~ps,
      t &= ~Al,
      e.suspendedLanes |= t,
      e.pingedLanes &= ~t,
      e = e.expirationTimes;
    0 < t;

  ) {
    var n = 31 - Be(t),
      r = 1 << n;
    (e[n] = -1), (t &= ~r);
  }
}
function Ta(e) {
  if (I & 6) throw Error(S(327));
  pn();
  var t = il(e, 0);
  if (!(t & 1)) return ye(e, q()), null;
  var n = Sl(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = Qi(e);
    r !== 0 && ((t = r), (n = wo(e, r)));
  }
  if (n === 1) throw ((n = pr), Dt(e, 0), ct(e, t), ye(e, q()), n);
  if (n === 6) throw Error(S(345));
  return (
    (e.finishedWork = e.current.alternate),
    (e.finishedLanes = t),
    zt(e, he, Ye),
    ye(e, q()),
    null
  );
}
function ms(e, t) {
  var n = I;
  I |= 1;
  try {
    return e(t);
  } finally {
    (I = n), I === 0 && ((wn = q() + 500), Fl && Pt());
  }
}
function Vt(e) {
  ft !== null && ft.tag === 0 && !(I & 6) && pn();
  var t = I;
  I |= 1;
  var n = ze.transition,
    r = A;
  try {
    if (((ze.transition = null), (A = 1), e)) return e();
  } finally {
    (A = r), (ze.transition = n), (I = t), !(I & 6) && Pt();
  }
}
function vs() {
  (je = sn.current), U(sn);
}
function Dt(e, t) {
  (e.finishedWork = null), (e.finishedLanes = 0);
  var n = e.timeoutHandle;
  if ((n !== -1 && ((e.timeoutHandle = -1), yp(n)), J !== null))
    for (n = J.return; n !== null; ) {
      var r = n;
      switch ((qo(r), r.tag)) {
        case 1:
          (r = r.type.childContextTypes), r != null && cl();
          break;
        case 3:
          yn(), U(ve), U(ue), is();
          break;
        case 5:
          ls(r);
          break;
        case 4:
          yn();
          break;
        case 13:
          U(H);
          break;
        case 19:
          U(H);
          break;
        case 10:
          es(r.type._context);
          break;
        case 22:
        case 23:
          vs();
      }
      n = n.return;
    }
  if (
    ((ne = e),
    (J = e = jt(e.current, null)),
    (le = je = t),
    (b = 0),
    (pr = null),
    (ps = Al = Wt = 0),
    (he = Yn = null),
    Ft !== null)
  ) {
    for (t = 0; t < Ft.length; t++)
      if (((n = Ft[t]), (r = n.interleaved), r !== null)) {
        n.interleaved = null;
        var l = r.next,
          i = n.pending;
        if (i !== null) {
          var s = i.next;
          (i.next = l), (r.next = s);
        }
        n.pending = r;
      }
    Ft = null;
  }
  return e;
}
function Jc(e, t) {
  do {
    var n = J;
    try {
      if ((bo(), (Xr.current = xl), yl)) {
        for (var r = Q.memoizedState; r !== null; ) {
          var l = r.queue;
          l !== null && (l.pending = null), (r = r.next);
        }
        yl = !1;
      }
      if (
        ((Ut = 0),
        (te = Z = Q = null),
        (Gn = !1),
        (cr = 0),
        (fs.current = null),
        n === null || n.return === null)
      ) {
        (b = 1), (pr = t), (J = null);
        break;
      }
      e: {
        var i = e,
          s = n.return,
          a = n,
          u = t;
        if (
          ((t = le),
          (a.flags |= 32768),
          u !== null && typeof u == "object" && typeof u.then == "function")
        ) {
          var c = u,
            m = a,
            f = m.tag;
          if (!(m.mode & 1) && (f === 0 || f === 11 || f === 15)) {
            var v = m.alternate;
            v
              ? ((m.updateQueue = v.updateQueue),
                (m.memoizedState = v.memoizedState),
                (m.lanes = v.lanes))
              : ((m.updateQueue = null), (m.memoizedState = null));
          }
          var x = wa(s);
          if (x !== null) {
            (x.flags &= -257),
              ja(x, s, a, i, t),
              x.mode & 1 && xa(i, c, t),
              (t = x),
              (u = c);
            var y = t.updateQueue;
            if (y === null) {
              var k = new Set();
              k.add(u), (t.updateQueue = k);
            } else y.add(u);
            break e;
          } else {
            if (!(t & 1)) {
              xa(i, c, t), gs();
              break e;
            }
            u = Error(S(426));
          }
        } else if (V && a.mode & 1) {
          var j = wa(s);
          if (j !== null) {
            !(j.flags & 65536) && (j.flags |= 256),
              ja(j, s, a, i, t),
              Jo(xn(u, a));
            break e;
          }
        }
        (i = u = xn(u, a)),
          b !== 4 && (b = 2),
          Yn === null ? (Yn = [i]) : Yn.push(i),
          (i = s);
        do {
          switch (i.tag) {
            case 3:
              (i.flags |= 65536), (t &= -t), (i.lanes |= t);
              var p = Fc(i, u, t);
              pa(i, p);
              break e;
            case 1:
              a = u;
              var d = i.type,
                h = i.stateNode;
              if (
                !(i.flags & 128) &&
                (typeof d.getDerivedStateFromError == "function" ||
                  (h !== null &&
                    typeof h.componentDidCatch == "function" &&
                    (xt === null || !xt.has(h))))
              ) {
                (i.flags |= 65536), (t &= -t), (i.lanes |= t);
                var g = Oc(i, a, t);
                pa(i, g);
                break e;
              }
          }
          i = i.return;
        } while (i !== null);
      }
      ed(n);
    } catch (C) {
      (t = C), J === n && n !== null && (J = n = n.return);
      continue;
    }
    break;
  } while (!0);
}
function Zc() {
  var e = wl.current;
  return (wl.current = xl), e === null ? xl : e;
}
function gs() {
  (b === 0 || b === 3 || b === 2) && (b = 4),
    ne === null || (!(Wt & 268435455) && !(Al & 268435455)) || ct(ne, le);
}
function Sl(e, t) {
  var n = I;
  I |= 2;
  var r = Zc();
  (ne !== e || le !== t) && ((Ye = null), Dt(e, t));
  do
    try {
      Vp();
      break;
    } catch (l) {
      Jc(e, l);
    }
  while (!0);
  if ((bo(), (I = n), (wl.current = r), J !== null)) throw Error(S(261));
  return (ne = null), (le = 0), b;
}
function Vp() {
  for (; J !== null; ) bc(J);
}
function Hp() {
  for (; J !== null && !mf(); ) bc(J);
}
function bc(e) {
  var t = nd(e.alternate, e, je);
  (e.memoizedProps = e.pendingProps),
    t === null ? ed(e) : (J = t),
    (fs.current = null);
}
function ed(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (((e = t.return), t.flags & 32768)) {
      if (((n = Ip(n, t)), n !== null)) {
        (n.flags &= 32767), (J = n);
        return;
      }
      if (e !== null)
        (e.flags |= 32768), (e.subtreeFlags = 0), (e.deletions = null);
      else {
        (b = 6), (J = null);
        return;
      }
    } else if (((n = Dp(n, t, je)), n !== null)) {
      J = n;
      return;
    }
    if (((t = t.sibling), t !== null)) {
      J = t;
      return;
    }
    J = t = e;
  } while (t !== null);
  b === 0 && (b = 5);
}
function zt(e, t, n) {
  var r = A,
    l = ze.transition;
  try {
    (ze.transition = null), (A = 1), Qp(e, t, n, r);
  } finally {
    (ze.transition = l), (A = r);
  }
  return null;
}
function Qp(e, t, n, r) {
  do pn();
  while (ft !== null);
  if (I & 6) throw Error(S(327));
  n = e.finishedWork;
  var l = e.finishedLanes;
  if (n === null) return null;
  if (((e.finishedWork = null), (e.finishedLanes = 0), n === e.current))
    throw Error(S(177));
  (e.callbackNode = null), (e.callbackPriority = 0);
  var i = n.lanes | n.childLanes;
  if (
    (Nf(e, i),
    e === ne && ((J = ne = null), (le = 0)),
    (!(n.subtreeFlags & 2064) && !(n.flags & 2064)) ||
      Br ||
      ((Br = !0),
      rd(ll, function () {
        return pn(), null;
      })),
    (i = (n.flags & 15990) !== 0),
    n.subtreeFlags & 15990 || i)
  ) {
    (i = ze.transition), (ze.transition = null);
    var s = A;
    A = 1;
    var a = I;
    (I |= 4),
      (fs.current = null),
      Bp(e, n),
      Xc(n, e),
      dp(Ji),
      (ol = !!qi),
      (Ji = qi = null),
      (e.current = n),
      $p(n),
      vf(),
      (I = a),
      (A = s),
      (ze.transition = i);
  } else e.current = n;
  if (
    (Br && ((Br = !1), (ft = e), (kl = l)),
    (i = e.pendingLanes),
    i === 0 && (xt = null),
    xf(n.stateNode),
    ye(e, q()),
    t !== null)
  )
    for (r = e.onRecoverableError, n = 0; n < t.length; n++)
      (l = t[n]), r(l.value, { componentStack: l.stack, digest: l.digest });
  if (jl) throw ((jl = !1), (e = yo), (yo = null), e);
  return (
    kl & 1 && e.tag !== 0 && pn(),
    (i = e.pendingLanes),
    i & 1 ? (e === xo ? qn++ : ((qn = 0), (xo = e))) : (qn = 0),
    Pt(),
    null
  );
}
function pn() {
  if (ft !== null) {
    var e = Fu(kl),
      t = ze.transition,
      n = A;
    try {
      if (((ze.transition = null), (A = 16 > e ? 16 : e), ft === null))
        var r = !1;
      else {
        if (((e = ft), (ft = null), (kl = 0), I & 6)) throw Error(S(331));
        var l = I;
        for (I |= 4, P = e.current; P !== null; ) {
          var i = P,
            s = i.child;
          if (P.flags & 16) {
            var a = i.deletions;
            if (a !== null) {
              for (var u = 0; u < a.length; u++) {
                var c = a[u];
                for (P = c; P !== null; ) {
                  var m = P;
                  switch (m.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Xn(8, m, i);
                  }
                  var f = m.child;
                  if (f !== null) (f.return = m), (P = f);
                  else
                    for (; P !== null; ) {
                      m = P;
                      var v = m.sibling,
                        x = m.return;
                      if ((Qc(m), m === c)) {
                        P = null;
                        break;
                      }
                      if (v !== null) {
                        (v.return = x), (P = v);
                        break;
                      }
                      P = x;
                    }
                }
              }
              var y = i.alternate;
              if (y !== null) {
                var k = y.child;
                if (k !== null) {
                  y.child = null;
                  do {
                    var j = k.sibling;
                    (k.sibling = null), (k = j);
                  } while (k !== null);
                }
              }
              P = i;
            }
          }
          if (i.subtreeFlags & 2064 && s !== null) (s.return = i), (P = s);
          else
            e: for (; P !== null; ) {
              if (((i = P), i.flags & 2048))
                switch (i.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Xn(9, i, i.return);
                }
              var p = i.sibling;
              if (p !== null) {
                (p.return = i.return), (P = p);
                break e;
              }
              P = i.return;
            }
        }
        var d = e.current;
        for (P = d; P !== null; ) {
          s = P;
          var h = s.child;
          if (s.subtreeFlags & 2064 && h !== null) (h.return = s), (P = h);
          else
            e: for (s = d; P !== null; ) {
              if (((a = P), a.flags & 2048))
                try {
                  switch (a.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Il(9, a);
                  }
                } catch (C) {
                  G(a, a.return, C);
                }
              if (a === s) {
                P = null;
                break e;
              }
              var g = a.sibling;
              if (g !== null) {
                (g.return = a.return), (P = g);
                break e;
              }
              P = a.return;
            }
        }
        if (
          ((I = l), Pt(), Ke && typeof Ke.onPostCommitFiberRoot == "function")
        )
          try {
            Ke.onPostCommitFiberRoot(Ll, e);
          } catch {}
        r = !0;
      }
      return r;
    } finally {
      (A = n), (ze.transition = t);
    }
  }
  return !1;
}
function Fa(e, t, n) {
  (t = xn(n, t)),
    (t = Fc(e, t, 1)),
    (e = yt(e, t, 1)),
    (t = de()),
    e !== null && (gr(e, 1, t), ye(e, t));
}
function G(e, t, n) {
  if (e.tag === 3) Fa(e, e, n);
  else
    for (; t !== null; ) {
      if (t.tag === 3) {
        Fa(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (
          typeof t.type.getDerivedStateFromError == "function" ||
          (typeof r.componentDidCatch == "function" &&
            (xt === null || !xt.has(r)))
        ) {
          (e = xn(n, e)),
            (e = Oc(t, e, 1)),
            (t = yt(t, e, 1)),
            (e = de()),
            t !== null && (gr(t, 1, e), ye(t, e));
          break;
        }
      }
      t = t.return;
    }
}
function Kp(e, t, n) {
  var r = e.pingCache;
  r !== null && r.delete(t),
    (t = de()),
    (e.pingedLanes |= e.suspendedLanes & n),
    ne === e &&
      (le & n) === n &&
      (b === 4 || (b === 3 && (le & 130023424) === le && 500 > q() - hs)
        ? Dt(e, 0)
        : (ps |= n)),
    ye(e, t);
}
function td(e, t) {
  t === 0 &&
    (e.mode & 1
      ? ((t = Lr), (Lr <<= 1), !(Lr & 130023424) && (Lr = 4194304))
      : (t = 1));
  var n = de();
  (e = nt(e, t)), e !== null && (gr(e, t, n), ye(e, n));
}
function Gp(e) {
  var t = e.memoizedState,
    n = 0;
  t !== null && (n = t.retryLane), td(e, n);
}
function Xp(e, t) {
  var n = 0;
  switch (e.tag) {
    case 13:
      var r = e.stateNode,
        l = e.memoizedState;
      l !== null && (n = l.retryLane);
      break;
    case 19:
      r = e.stateNode;
      break;
    default:
      throw Error(S(314));
  }
  r !== null && r.delete(t), td(e, n);
}
var nd;
nd = function (e, t, n) {
  if (e !== null)
    if (e.memoizedProps !== t.pendingProps || ve.current) me = !0;
    else {
      if (!(e.lanes & n) && !(t.flags & 128)) return (me = !1), Op(e, t, n);
      me = !!(e.flags & 131072);
    }
  else (me = !1), V && t.flags & 1048576 && oc(t, pl, t.index);
  switch (((t.lanes = 0), t.tag)) {
    case 2:
      var r = t.type;
      qr(e, t), (e = t.pendingProps);
      var l = mn(t, ue.current);
      fn(t, n), (l = ss(null, t, r, e, l, n));
      var i = as();
      return (
        (t.flags |= 1),
        typeof l == "object" &&
        l !== null &&
        typeof l.render == "function" &&
        l.$$typeof === void 0
          ? ((t.tag = 1),
            (t.memoizedState = null),
            (t.updateQueue = null),
            ge(r) ? ((i = !0), dl(t)) : (i = !1),
            (t.memoizedState =
              l.state !== null && l.state !== void 0 ? l.state : null),
            ns(t),
            (l.updater = Dl),
            (t.stateNode = l),
            (l._reactInternals = t),
            oo(t, r, e, n),
            (t = uo(null, t, r, !0, i, n)))
          : ((t.tag = 0), V && i && Yo(t), ce(null, t, l, n), (t = t.child)),
        t
      );
    case 16:
      r = t.elementType;
      e: {
        switch (
          (qr(e, t),
          (e = t.pendingProps),
          (l = r._init),
          (r = l(r._payload)),
          (t.type = r),
          (l = t.tag = qp(r)),
          (e = De(r, e)),
          l)
        ) {
          case 0:
            t = ao(null, t, r, e, n);
            break e;
          case 1:
            t = Ca(null, t, r, e, n);
            break e;
          case 11:
            t = ka(null, t, r, e, n);
            break e;
          case 14:
            t = Sa(null, t, r, De(r.type, e), n);
            break e;
        }
        throw Error(S(306, r, ""));
      }
      return t;
    case 0:
      return (
        (r = t.type),
        (l = t.pendingProps),
        (l = t.elementType === r ? l : De(r, l)),
        ao(e, t, r, l, n)
      );
    case 1:
      return (
        (r = t.type),
        (l = t.pendingProps),
        (l = t.elementType === r ? l : De(r, l)),
        Ca(e, t, r, l, n)
      );
    case 3:
      e: {
        if ((Bc(t), e === null)) throw Error(S(387));
        (r = t.pendingProps),
          (i = t.memoizedState),
          (l = i.element),
          fc(e, t),
          vl(t, r, null, n);
        var s = t.memoizedState;
        if (((r = s.element), i.isDehydrated))
          if (
            ((i = {
              element: r,
              isDehydrated: !1,
              cache: s.cache,
              pendingSuspenseBoundaries: s.pendingSuspenseBoundaries,
              transitions: s.transitions,
            }),
            (t.updateQueue.baseState = i),
            (t.memoizedState = i),
            t.flags & 256)
          ) {
            (l = xn(Error(S(423)), t)), (t = Na(e, t, r, n, l));
            break e;
          } else if (r !== l) {
            (l = xn(Error(S(424)), t)), (t = Na(e, t, r, n, l));
            break e;
          } else
            for (
              ke = gt(t.stateNode.containerInfo.firstChild),
                Ce = t,
                V = !0,
                Ae = null,
                n = cc(t, null, r, n),
                t.child = n;
              n;

            )
              (n.flags = (n.flags & -3) | 4096), (n = n.sibling);
        else {
          if ((vn(), r === l)) {
            t = rt(e, t, n);
            break e;
          }
          ce(e, t, r, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return (
        pc(t),
        e === null && ro(t),
        (r = t.type),
        (l = t.pendingProps),
        (i = e !== null ? e.memoizedProps : null),
        (s = l.children),
        Zi(r, l) ? (s = null) : i !== null && Zi(r, i) && (t.flags |= 32),
        Ac(e, t),
        ce(e, t, s, n),
        t.child
      );
    case 6:
      return e === null && ro(t), null;
    case 13:
      return $c(e, t, n);
    case 4:
      return (
        rs(t, t.stateNode.containerInfo),
        (r = t.pendingProps),
        e === null ? (t.child = gn(t, null, r, n)) : ce(e, t, r, n),
        t.child
      );
    case 11:
      return (
        (r = t.type),
        (l = t.pendingProps),
        (l = t.elementType === r ? l : De(r, l)),
        ka(e, t, r, l, n)
      );
    case 7:
      return ce(e, t, t.pendingProps, n), t.child;
    case 8:
      return ce(e, t, t.pendingProps.children, n), t.child;
    case 12:
      return ce(e, t, t.pendingProps.children, n), t.child;
    case 10:
      e: {
        if (
          ((r = t.type._context),
          (l = t.pendingProps),
          (i = t.memoizedProps),
          (s = l.value),
          B(hl, r._currentValue),
          (r._currentValue = s),
          i !== null)
        )
          if (Ue(i.value, s)) {
            if (i.children === l.children && !ve.current) {
              t = rt(e, t, n);
              break e;
            }
          } else
            for (i = t.child, i !== null && (i.return = t); i !== null; ) {
              var a = i.dependencies;
              if (a !== null) {
                s = i.child;
                for (var u = a.firstContext; u !== null; ) {
                  if (u.context === r) {
                    if (i.tag === 1) {
                      (u = be(-1, n & -n)), (u.tag = 2);
                      var c = i.updateQueue;
                      if (c !== null) {
                        c = c.shared;
                        var m = c.pending;
                        m === null
                          ? (u.next = u)
                          : ((u.next = m.next), (m.next = u)),
                          (c.pending = u);
                      }
                    }
                    (i.lanes |= n),
                      (u = i.alternate),
                      u !== null && (u.lanes |= n),
                      lo(i.return, n, t),
                      (a.lanes |= n);
                    break;
                  }
                  u = u.next;
                }
              } else if (i.tag === 10) s = i.type === t.type ? null : i.child;
              else if (i.tag === 18) {
                if (((s = i.return), s === null)) throw Error(S(341));
                (s.lanes |= n),
                  (a = s.alternate),
                  a !== null && (a.lanes |= n),
                  lo(s, n, t),
                  (s = i.sibling);
              } else s = i.child;
              if (s !== null) s.return = i;
              else
                for (s = i; s !== null; ) {
                  if (s === t) {
                    s = null;
                    break;
                  }
                  if (((i = s.sibling), i !== null)) {
                    (i.return = s.return), (s = i);
                    break;
                  }
                  s = s.return;
                }
              i = s;
            }
        ce(e, t, l.children, n), (t = t.child);
      }
      return t;
    case 9:
      return (
        (l = t.type),
        (r = t.pendingProps.children),
        fn(t, n),
        (l = Te(l)),
        (r = r(l)),
        (t.flags |= 1),
        ce(e, t, r, n),
        t.child
      );
    case 14:
      return (
        (r = t.type),
        (l = De(r, t.pendingProps)),
        (l = De(r.type, l)),
        Sa(e, t, r, l, n)
      );
    case 15:
      return Dc(e, t, t.type, t.pendingProps, n);
    case 17:
      return (
        (r = t.type),
        (l = t.pendingProps),
        (l = t.elementType === r ? l : De(r, l)),
        qr(e, t),
        (t.tag = 1),
        ge(r) ? ((e = !0), dl(t)) : (e = !1),
        fn(t, n),
        Tc(t, r, l),
        oo(t, r, l, n),
        uo(null, t, r, !0, e, n)
      );
    case 19:
      return Uc(e, t, n);
    case 22:
      return Ic(e, t, n);
  }
  throw Error(S(156, t.tag));
};
function rd(e, t) {
  return Ru(e, t);
}
function Yp(e, t, n, r) {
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
    (this.ref = null),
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
function Me(e, t, n, r) {
  return new Yp(e, t, n, r);
}
function ys(e) {
  return (e = e.prototype), !(!e || !e.isReactComponent);
}
function qp(e) {
  if (typeof e == "function") return ys(e) ? 1 : 0;
  if (e != null) {
    if (((e = e.$$typeof), e === Io)) return 11;
    if (e === Ao) return 14;
  }
  return 2;
}
function jt(e, t) {
  var n = e.alternate;
  return (
    n === null
      ? ((n = Me(e.tag, t, e.key, e.mode)),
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
    (n.flags = e.flags & 14680064),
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
    n
  );
}
function br(e, t, n, r, l, i) {
  var s = 2;
  if (((r = e), typeof e == "function")) ys(e) && (s = 1);
  else if (typeof e == "string") s = 5;
  else
    e: switch (e) {
      case qt:
        return It(n.children, l, i, t);
      case Do:
        (s = 8), (l |= 8);
        break;
      case Ri:
        return (
          (e = Me(12, n, t, l | 2)), (e.elementType = Ri), (e.lanes = i), e
        );
      case Mi:
        return (e = Me(13, n, t, l)), (e.elementType = Mi), (e.lanes = i), e;
      case zi:
        return (e = Me(19, n, t, l)), (e.elementType = zi), (e.lanes = i), e;
      case pu:
        return Bl(n, l, i, t);
      default:
        if (typeof e == "object" && e !== null)
          switch (e.$$typeof) {
            case du:
              s = 10;
              break e;
            case fu:
              s = 9;
              break e;
            case Io:
              s = 11;
              break e;
            case Ao:
              s = 14;
              break e;
            case st:
              (s = 16), (r = null);
              break e;
          }
        throw Error(S(130, e == null ? e : typeof e, ""));
    }
  return (
    (t = Me(s, n, t, l)), (t.elementType = e), (t.type = r), (t.lanes = i), t
  );
}
function It(e, t, n, r) {
  return (e = Me(7, e, r, t)), (e.lanes = n), e;
}
function Bl(e, t, n, r) {
  return (
    (e = Me(22, e, r, t)),
    (e.elementType = pu),
    (e.lanes = n),
    (e.stateNode = { isHidden: !1 }),
    e
  );
}
function ki(e, t, n) {
  return (e = Me(6, e, null, t)), (e.lanes = n), e;
}
function Si(e, t, n) {
  return (
    (t = Me(4, e.children !== null ? e.children : [], e.key, t)),
    (t.lanes = n),
    (t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation,
    }),
    t
  );
}
function Jp(e, t, n, r, l) {
  (this.tag = t),
    (this.containerInfo = e),
    (this.finishedWork =
      this.pingCache =
      this.current =
      this.pendingChildren =
        null),
    (this.timeoutHandle = -1),
    (this.callbackNode = this.pendingContext = this.context = null),
    (this.callbackPriority = 0),
    (this.eventTimes = ri(0)),
    (this.expirationTimes = ri(-1)),
    (this.entangledLanes =
      this.finishedLanes =
      this.mutableReadLanes =
      this.expiredLanes =
      this.pingedLanes =
      this.suspendedLanes =
      this.pendingLanes =
        0),
    (this.entanglements = ri(0)),
    (this.identifierPrefix = r),
    (this.onRecoverableError = l),
    (this.mutableSourceEagerHydrationData = null);
}
function xs(e, t, n, r, l, i, s, a, u) {
  return (
    (e = new Jp(e, t, n, a, u)),
    t === 1 ? ((t = 1), i === !0 && (t |= 8)) : (t = 0),
    (i = Me(3, null, null, t)),
    (e.current = i),
    (i.stateNode = e),
    (i.memoizedState = {
      element: r,
      isDehydrated: n,
      cache: null,
      transitions: null,
      pendingSuspenseBoundaries: null,
    }),
    ns(i),
    e
  );
}
function Zp(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return {
    $$typeof: Yt,
    key: r == null ? null : "" + r,
    children: e,
    containerInfo: t,
    implementation: n,
  };
}
function ld(e) {
  if (!e) return Ct;
  e = e._reactInternals;
  e: {
    if (Qt(e) !== e || e.tag !== 1) throw Error(S(170));
    var t = e;
    do {
      switch (t.tag) {
        case 3:
          t = t.stateNode.context;
          break e;
        case 1:
          if (ge(t.type)) {
            t = t.stateNode.__reactInternalMemoizedMergedChildContext;
            break e;
          }
      }
      t = t.return;
    } while (t !== null);
    throw Error(S(171));
  }
  if (e.tag === 1) {
    var n = e.type;
    if (ge(n)) return lc(e, n, t);
  }
  return t;
}
function id(e, t, n, r, l, i, s, a, u) {
  return (
    (e = xs(n, r, !0, e, l, i, s, a, u)),
    (e.context = ld(null)),
    (n = e.current),
    (r = de()),
    (l = wt(n)),
    (i = be(r, l)),
    (i.callback = t ?? null),
    yt(n, i, l),
    (e.current.lanes = l),
    gr(e, l, r),
    ye(e, r),
    e
  );
}
function $l(e, t, n, r) {
  var l = t.current,
    i = de(),
    s = wt(l);
  return (
    (n = ld(n)),
    t.context === null ? (t.context = n) : (t.pendingContext = n),
    (t = be(i, s)),
    (t.payload = { element: e }),
    (r = r === void 0 ? null : r),
    r !== null && (t.callback = r),
    (e = yt(l, t, s)),
    e !== null && ($e(e, l, s, i), Gr(e, l, s)),
    s
  );
}
function Cl(e) {
  if (((e = e.current), !e.child)) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function Oa(e, t) {
  if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function ws(e, t) {
  Oa(e, t), (e = e.alternate) && Oa(e, t);
}
function bp() {
  return null;
}
var od =
  typeof reportError == "function"
    ? reportError
    : function (e) {
        console.error(e);
      };
function js(e) {
  this._internalRoot = e;
}
Ul.prototype.render = js.prototype.render = function (e) {
  var t = this._internalRoot;
  if (t === null) throw Error(S(409));
  $l(e, t, null, null);
};
Ul.prototype.unmount = js.prototype.unmount = function () {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    Vt(function () {
      $l(null, e, null, null);
    }),
      (t[tt] = null);
  }
};
function Ul(e) {
  this._internalRoot = e;
}
Ul.prototype.unstable_scheduleHydration = function (e) {
  if (e) {
    var t = Iu();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < ut.length && t !== 0 && t < ut[n].priority; n++);
    ut.splice(n, 0, e), n === 0 && Bu(e);
  }
};
function ks(e) {
  return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
}
function Wl(e) {
  return !(
    !e ||
    (e.nodeType !== 1 &&
      e.nodeType !== 9 &&
      e.nodeType !== 11 &&
      (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
  );
}
function Da() {}
function eh(e, t, n, r, l) {
  if (l) {
    if (typeof r == "function") {
      var i = r;
      r = function () {
        var c = Cl(s);
        i.call(c);
      };
    }
    var s = id(t, r, e, 0, null, !1, !1, "", Da);
    return (
      (e._reactRootContainer = s),
      (e[tt] = s.current),
      ir(e.nodeType === 8 ? e.parentNode : e),
      Vt(),
      s
    );
  }
  for (; (l = e.lastChild); ) e.removeChild(l);
  if (typeof r == "function") {
    var a = r;
    r = function () {
      var c = Cl(u);
      a.call(c);
    };
  }
  var u = xs(e, 0, !1, null, null, !1, !1, "", Da);
  return (
    (e._reactRootContainer = u),
    (e[tt] = u.current),
    ir(e.nodeType === 8 ? e.parentNode : e),
    Vt(function () {
      $l(t, u, n, r);
    }),
    u
  );
}
function Vl(e, t, n, r, l) {
  var i = n._reactRootContainer;
  if (i) {
    var s = i;
    if (typeof l == "function") {
      var a = l;
      l = function () {
        var u = Cl(s);
        a.call(u);
      };
    }
    $l(t, s, e, l);
  } else s = eh(n, t, e, l, r);
  return Cl(s);
}
Ou = function (e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = $n(t.pendingLanes);
        n !== 0 &&
          (Uo(t, n | 1), ye(t, q()), !(I & 6) && ((wn = q() + 500), Pt()));
      }
      break;
    case 13:
      Vt(function () {
        var r = nt(e, 1);
        if (r !== null) {
          var l = de();
          $e(r, e, 1, l);
        }
      }),
        ws(e, 1);
  }
};
Wo = function (e) {
  if (e.tag === 13) {
    var t = nt(e, 134217728);
    if (t !== null) {
      var n = de();
      $e(t, e, 134217728, n);
    }
    ws(e, 134217728);
  }
};
Du = function (e) {
  if (e.tag === 13) {
    var t = wt(e),
      n = nt(e, t);
    if (n !== null) {
      var r = de();
      $e(n, e, t, r);
    }
    ws(e, t);
  }
};
Iu = function () {
  return A;
};
Au = function (e, t) {
  var n = A;
  try {
    return (A = e), t();
  } finally {
    A = n;
  }
};
Wi = function (e, t, n) {
  switch (t) {
    case "input":
      if ((Oi(e, n), (t = n.name), n.type === "radio" && t != null)) {
        for (n = e; n.parentNode; ) n = n.parentNode;
        for (
          n = n.querySelectorAll(
            "input[name=" + JSON.stringify("" + t) + '][type="radio"]'
          ),
            t = 0;
          t < n.length;
          t++
        ) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var l = Tl(r);
            if (!l) throw Error(S(90));
            mu(r), Oi(r, l);
          }
        }
      }
      break;
    case "textarea":
      gu(e, n);
      break;
    case "select":
      (t = n.value), t != null && an(e, !!n.multiple, t, !1);
  }
};
Cu = ms;
Nu = Vt;
var th = { usingClientEntryPoint: !1, Events: [xr, en, Tl, ku, Su, ms] },
  Dn = {
    findFiberByHostInstance: Tt,
    bundleType: 0,
    version: "18.3.1",
    rendererPackageName: "react-dom",
  },
  nh = {
    bundleType: Dn.bundleType,
    version: Dn.version,
    rendererPackageName: Dn.rendererPackageName,
    rendererConfig: Dn.rendererConfig,
    overrideHookState: null,
    overrideHookStateDeletePath: null,
    overrideHookStateRenamePath: null,
    overrideProps: null,
    overridePropsDeletePath: null,
    overridePropsRenamePath: null,
    setErrorHandler: null,
    setSuspenseHandler: null,
    scheduleUpdate: null,
    currentDispatcherRef: lt.ReactCurrentDispatcher,
    findHostInstanceByFiber: function (e) {
      return (e = _u(e)), e === null ? null : e.stateNode;
    },
    findFiberByHostInstance: Dn.findFiberByHostInstance || bp,
    findHostInstancesForRefresh: null,
    scheduleRefresh: null,
    scheduleRoot: null,
    setRefreshHandler: null,
    getCurrentFiber: null,
    reconcilerVersion: "18.3.1-next-f1338f8080-20240426",
  };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var $r = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!$r.isDisabled && $r.supportsFiber)
    try {
      (Ll = $r.inject(nh)), (Ke = $r);
    } catch {}
}
Ee.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = th;
Ee.createPortal = function (e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!ks(t)) throw Error(S(200));
  return Zp(e, t, null, n);
};
Ee.createRoot = function (e, t) {
  if (!ks(e)) throw Error(S(299));
  var n = !1,
    r = "",
    l = od;
  return (
    t != null &&
      (t.unstable_strictMode === !0 && (n = !0),
      t.identifierPrefix !== void 0 && (r = t.identifierPrefix),
      t.onRecoverableError !== void 0 && (l = t.onRecoverableError)),
    (t = xs(e, 1, !1, null, null, n, !1, r, l)),
    (e[tt] = t.current),
    ir(e.nodeType === 8 ? e.parentNode : e),
    new js(t)
  );
};
Ee.findDOMNode = function (e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function"
      ? Error(S(188))
      : ((e = Object.keys(e).join(",")), Error(S(268, e)));
  return (e = _u(t)), (e = e === null ? null : e.stateNode), e;
};
Ee.flushSync = function (e) {
  return Vt(e);
};
Ee.hydrate = function (e, t, n) {
  if (!Wl(t)) throw Error(S(200));
  return Vl(null, e, t, !0, n);
};
Ee.hydrateRoot = function (e, t, n) {
  if (!ks(e)) throw Error(S(405));
  var r = (n != null && n.hydratedSources) || null,
    l = !1,
    i = "",
    s = od;
  if (
    (n != null &&
      (n.unstable_strictMode === !0 && (l = !0),
      n.identifierPrefix !== void 0 && (i = n.identifierPrefix),
      n.onRecoverableError !== void 0 && (s = n.onRecoverableError)),
    (t = id(t, null, e, 1, n ?? null, l, !1, i, s)),
    (e[tt] = t.current),
    ir(e),
    r)
  )
    for (e = 0; e < r.length; e++)
      (n = r[e]),
        (l = n._getVersion),
        (l = l(n._source)),
        t.mutableSourceEagerHydrationData == null
          ? (t.mutableSourceEagerHydrationData = [n, l])
          : t.mutableSourceEagerHydrationData.push(n, l);
  return new Ul(t);
};
Ee.render = function (e, t, n) {
  if (!Wl(t)) throw Error(S(200));
  return Vl(null, e, t, !1, n);
};
Ee.unmountComponentAtNode = function (e) {
  if (!Wl(e)) throw Error(S(40));
  return e._reactRootContainer
    ? (Vt(function () {
        Vl(null, null, e, !1, function () {
          (e._reactRootContainer = null), (e[tt] = null);
        });
      }),
      !0)
    : !1;
};
Ee.unstable_batchedUpdates = ms;
Ee.unstable_renderSubtreeIntoContainer = function (e, t, n, r) {
  if (!Wl(n)) throw Error(S(200));
  if (e == null || e._reactInternals === void 0) throw Error(S(38));
  return Vl(e, t, n, !1, r);
};
Ee.version = "18.3.1-next-f1338f8080-20240426";
function sd() {
  if (
    !(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    )
  )
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(sd);
    } catch (e) {
      console.error(e);
    }
}
sd(), (su.exports = Ee);
var rh = su.exports,
  Ia = rh;
(_i.createRoot = Ia.createRoot), (_i.hydrateRoot = Ia.hydrateRoot);
/**
 * @remix-run/router v1.23.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */ function hr() {
  return (
    (hr = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    hr.apply(null, arguments)
  );
}
var pt;
(function (e) {
  (e.Pop = "POP"), (e.Push = "PUSH"), (e.Replace = "REPLACE");
})(pt || (pt = {}));
const Aa = "popstate";
function lh(e) {
  e === void 0 && (e = {});
  function t(r, l) {
    let { pathname: i, search: s, hash: a } = r.location;
    return ko(
      "",
      { pathname: i, search: s, hash: a },
      (l.state && l.state.usr) || null,
      (l.state && l.state.key) || "default"
    );
  }
  function n(r, l) {
    return typeof l == "string" ? l : Nl(l);
  }
  return oh(t, n, null, e);
}
function X(e, t) {
  if (e === !1 || e === null || typeof e > "u") throw new Error(t);
}
function ad(e, t) {
  if (!e) {
    typeof console < "u" && console.warn(t);
    try {
      throw new Error(t);
    } catch {}
  }
}
function ih() {
  return Math.random().toString(36).substr(2, 8);
}
function Ba(e, t) {
  return { usr: e.state, key: e.key, idx: t };
}
function ko(e, t, n, r) {
  return (
    n === void 0 && (n = null),
    hr(
      { pathname: typeof e == "string" ? e : e.pathname, search: "", hash: "" },
      typeof t == "string" ? En(t) : t,
      { state: n, key: (t && t.key) || r || ih() }
    )
  );
}
function Nl(e) {
  let { pathname: t = "/", search: n = "", hash: r = "" } = e;
  return (
    n && n !== "?" && (t += n.charAt(0) === "?" ? n : "?" + n),
    r && r !== "#" && (t += r.charAt(0) === "#" ? r : "#" + r),
    t
  );
}
function En(e) {
  let t = {};
  if (e) {
    let n = e.indexOf("#");
    n >= 0 && ((t.hash = e.substr(n)), (e = e.substr(0, n)));
    let r = e.indexOf("?");
    r >= 0 && ((t.search = e.substr(r)), (e = e.substr(0, r))),
      e && (t.pathname = e);
  }
  return t;
}
function oh(e, t, n, r) {
  r === void 0 && (r = {});
  let { window: l = document.defaultView, v5Compat: i = !1 } = r,
    s = l.history,
    a = pt.Pop,
    u = null,
    c = m();
  c == null && ((c = 0), s.replaceState(hr({}, s.state, { idx: c }), ""));
  function m() {
    return (s.state || { idx: null }).idx;
  }
  function f() {
    a = pt.Pop;
    let j = m(),
      p = j == null ? null : j - c;
    (c = j), u && u({ action: a, location: k.location, delta: p });
  }
  function v(j, p) {
    a = pt.Push;
    let d = ko(k.location, j, p);
    c = m() + 1;
    let h = Ba(d, c),
      g = k.createHref(d);
    try {
      s.pushState(h, "", g);
    } catch (C) {
      if (C instanceof DOMException && C.name === "DataCloneError") throw C;
      l.location.assign(g);
    }
    i && u && u({ action: a, location: k.location, delta: 1 });
  }
  function x(j, p) {
    a = pt.Replace;
    let d = ko(k.location, j, p);
    c = m();
    let h = Ba(d, c),
      g = k.createHref(d);
    s.replaceState(h, "", g),
      i && u && u({ action: a, location: k.location, delta: 0 });
  }
  function y(j) {
    let p = l.location.origin !== "null" ? l.location.origin : l.location.href,
      d = typeof j == "string" ? j : Nl(j);
    return (
      (d = d.replace(/ $/, "%20")),
      X(
        p,
        "No window.location.(origin|href) available to create URL for href: " +
          d
      ),
      new URL(d, p)
    );
  }
  let k = {
    get action() {
      return a;
    },
    get location() {
      return e(l, s);
    },
    listen(j) {
      if (u) throw new Error("A history only accepts one active listener");
      return (
        l.addEventListener(Aa, f),
        (u = j),
        () => {
          l.removeEventListener(Aa, f), (u = null);
        }
      );
    },
    createHref(j) {
      return t(l, j);
    },
    createURL: y,
    encodeLocation(j) {
      let p = y(j);
      return { pathname: p.pathname, search: p.search, hash: p.hash };
    },
    push: v,
    replace: x,
    go(j) {
      return s.go(j);
    },
  };
  return k;
}
var $a;
(function (e) {
  (e.data = "data"),
    (e.deferred = "deferred"),
    (e.redirect = "redirect"),
    (e.error = "error");
})($a || ($a = {}));
function sh(e, t, n) {
  return n === void 0 && (n = "/"), ah(e, t, n);
}
function ah(e, t, n, r) {
  let l = typeof t == "string" ? En(t) : t,
    i = jn(l.pathname || "/", n);
  if (i == null) return null;
  let s = ud(e);
  uh(s);
  let a = null,
    u = wh(i);
  for (let c = 0; a == null && c < s.length; ++c) a = yh(s[c], u);
  return a;
}
function ud(e, t, n, r) {
  t === void 0 && (t = []), n === void 0 && (n = []), r === void 0 && (r = "");
  let l = (i, s, a) => {
    let u = {
      relativePath: a === void 0 ? i.path || "" : a,
      caseSensitive: i.caseSensitive === !0,
      childrenIndex: s,
      route: i,
    };
    u.relativePath.startsWith("/") &&
      (X(
        u.relativePath.startsWith(r),
        'Absolute route path "' +
          u.relativePath +
          '" nested under path ' +
          ('"' + r + '" is not valid. An absolute child route path ') +
          "must start with the combined path of all its parent routes."
      ),
      (u.relativePath = u.relativePath.slice(r.length)));
    let c = kt([r, u.relativePath]),
      m = n.concat(u);
    i.children &&
      i.children.length > 0 &&
      (X(
        i.index !== !0,
        "Index routes must not have child routes. Please remove " +
          ('all child routes from route path "' + c + '".')
      ),
      ud(i.children, t, m, c)),
      !(i.path == null && !i.index) &&
        t.push({ path: c, score: vh(c, i.index), routesMeta: m });
  };
  return (
    e.forEach((i, s) => {
      var a;
      if (i.path === "" || !((a = i.path) != null && a.includes("?"))) l(i, s);
      else for (let u of cd(i.path)) l(i, s, u);
    }),
    t
  );
}
function cd(e) {
  let t = e.split("/");
  if (t.length === 0) return [];
  let [n, ...r] = t,
    l = n.endsWith("?"),
    i = n.replace(/\?$/, "");
  if (r.length === 0) return l ? [i, ""] : [i];
  let s = cd(r.join("/")),
    a = [];
  return (
    a.push(...s.map((u) => (u === "" ? i : [i, u].join("/")))),
    l && a.push(...s),
    a.map((u) => (e.startsWith("/") && u === "" ? "/" : u))
  );
}
function uh(e) {
  e.sort((t, n) =>
    t.score !== n.score
      ? n.score - t.score
      : gh(
          t.routesMeta.map((r) => r.childrenIndex),
          n.routesMeta.map((r) => r.childrenIndex)
        )
  );
}
const ch = /^:[\w-]+$/,
  dh = 3,
  fh = 2,
  ph = 1,
  hh = 10,
  mh = -2,
  Ua = (e) => e === "*";
function vh(e, t) {
  let n = e.split("/"),
    r = n.length;
  return (
    n.some(Ua) && (r += mh),
    t && (r += fh),
    n
      .filter((l) => !Ua(l))
      .reduce((l, i) => l + (ch.test(i) ? dh : i === "" ? ph : hh), r)
  );
}
function gh(e, t) {
  return e.length === t.length && e.slice(0, -1).every((r, l) => r === t[l])
    ? e[e.length - 1] - t[t.length - 1]
    : 0;
}
function yh(e, t, n) {
  let { routesMeta: r } = e,
    l = {},
    i = "/",
    s = [];
  for (let a = 0; a < r.length; ++a) {
    let u = r[a],
      c = a === r.length - 1,
      m = i === "/" ? t : t.slice(i.length) || "/",
      f = So(
        { path: u.relativePath, caseSensitive: u.caseSensitive, end: c },
        m
      ),
      v = u.route;
    if (!f) return null;
    Object.assign(l, f.params),
      s.push({
        params: l,
        pathname: kt([i, f.pathname]),
        pathnameBase: Sh(kt([i, f.pathnameBase])),
        route: v,
      }),
      f.pathnameBase !== "/" && (i = kt([i, f.pathnameBase]));
  }
  return s;
}
function So(e, t) {
  typeof e == "string" && (e = { path: e, caseSensitive: !1, end: !0 });
  let [n, r] = xh(e.path, e.caseSensitive, e.end),
    l = t.match(n);
  if (!l) return null;
  let i = l[0],
    s = i.replace(/(.)\/+$/, "$1"),
    a = l.slice(1);
  return {
    params: r.reduce((c, m, f) => {
      let { paramName: v, isOptional: x } = m;
      if (v === "*") {
        let k = a[f] || "";
        s = i.slice(0, i.length - k.length).replace(/(.)\/+$/, "$1");
      }
      const y = a[f];
      return (
        x && !y ? (c[v] = void 0) : (c[v] = (y || "").replace(/%2F/g, "/")), c
      );
    }, {}),
    pathname: i,
    pathnameBase: s,
    pattern: e,
  };
}
function xh(e, t, n) {
  t === void 0 && (t = !1),
    n === void 0 && (n = !0),
    ad(
      e === "*" || !e.endsWith("*") || e.endsWith("/*"),
      'Route path "' +
        e +
        '" will be treated as if it were ' +
        ('"' + e.replace(/\*$/, "/*") + '" because the `*` character must ') +
        "always follow a `/` in the pattern. To get rid of this warning, " +
        ('please change the route path to "' + e.replace(/\*$/, "/*") + '".')
    );
  let r = [],
    l =
      "^" +
      e
        .replace(/\/*\*?$/, "")
        .replace(/^\/*/, "/")
        .replace(/[\\.*+^${}|()[\]]/g, "\\$&")
        .replace(
          /\/:([\w-]+)(\?)?/g,
          (s, a, u) => (
            r.push({ paramName: a, isOptional: u != null }),
            u ? "/?([^\\/]+)?" : "/([^\\/]+)"
          )
        );
  return (
    e.endsWith("*")
      ? (r.push({ paramName: "*" }),
        (l += e === "*" || e === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$"))
      : n
      ? (l += "\\/*$")
      : e !== "" && e !== "/" && (l += "(?:(?=\\/|$))"),
    [new RegExp(l, t ? void 0 : "i"), r]
  );
}
function wh(e) {
  try {
    return e
      .split("/")
      .map((t) => decodeURIComponent(t).replace(/\//g, "%2F"))
      .join("/");
  } catch (t) {
    return (
      ad(
        !1,
        'The URL path "' +
          e +
          '" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent ' +
          ("encoding (" + t + ").")
      ),
      e
    );
  }
}
function jn(e, t) {
  if (t === "/") return e;
  if (!e.toLowerCase().startsWith(t.toLowerCase())) return null;
  let n = t.endsWith("/") ? t.length - 1 : t.length,
    r = e.charAt(n);
  return r && r !== "/" ? null : e.slice(n) || "/";
}
function jh(e, t) {
  t === void 0 && (t = "/");
  let {
      pathname: n,
      search: r = "",
      hash: l = "",
    } = typeof e == "string" ? En(e) : e,
    i;
  return (
    n
      ? ((n = pd(n)),
        n.startsWith("/") ? (i = Wa(n.substring(1), "/")) : (i = Wa(n, t)))
      : (i = t),
    { pathname: i, search: Ch(r), hash: Nh(l) }
  );
}
function Wa(e, t) {
  let n = t.replace(/\/+$/, "").split("/");
  return (
    e.split("/").forEach((l) => {
      l === ".." ? n.length > 1 && n.pop() : l !== "." && n.push(l);
    }),
    n.length > 1 ? n.join("/") : "/"
  );
}
function Ci(e, t, n, r) {
  return (
    "Cannot include a '" +
    e +
    "' character in a manually specified " +
    ("`to." +
      t +
      "` field [" +
      JSON.stringify(r) +
      "].  Please separate it out to the ") +
    ("`to." + n + "` field. Alternatively you may provide the full path as ") +
    'a string in <Link to="..."> and the router will parse it for you.'
  );
}
function kh(e) {
  return e.filter(
    (t, n) => n === 0 || (t.route.path && t.route.path.length > 0)
  );
}
function dd(e, t) {
  let n = kh(e);
  return t
    ? n.map((r, l) => (l === n.length - 1 ? r.pathname : r.pathnameBase))
    : n.map((r) => r.pathnameBase);
}
function fd(e, t, n, r) {
  r === void 0 && (r = !1);
  let l;
  typeof e == "string"
    ? (l = En(e))
    : ((l = hr({}, e)),
      X(
        !l.pathname || !l.pathname.includes("?"),
        Ci("?", "pathname", "search", l)
      ),
      X(
        !l.pathname || !l.pathname.includes("#"),
        Ci("#", "pathname", "hash", l)
      ),
      X(!l.search || !l.search.includes("#"), Ci("#", "search", "hash", l)));
  let i = e === "" || l.pathname === "",
    s = i ? "/" : l.pathname,
    a;
  if (s == null) a = n;
  else {
    let f = t.length - 1;
    if (!r && s.startsWith("..")) {
      let v = s.split("/");
      for (; v[0] === ".."; ) v.shift(), (f -= 1);
      l.pathname = v.join("/");
    }
    a = f >= 0 ? t[f] : "/";
  }
  let u = jh(l, a),
    c = s && s !== "/" && s.endsWith("/"),
    m = (i || s === ".") && n.endsWith("/");
  return !u.pathname.endsWith("/") && (c || m) && (u.pathname += "/"), u;
}
const pd = (e) => e.replace(/\/\/+/g, "/"),
  kt = (e) => pd(e.join("/")),
  Sh = (e) => e.replace(/\/+$/, "").replace(/^\/*/, "/"),
  Ch = (e) => (!e || e === "?" ? "" : e.startsWith("?") ? e : "?" + e),
  Nh = (e) => (!e || e === "#" ? "" : e.startsWith("#") ? e : "#" + e);
function Eh(e) {
  return (
    e != null &&
    typeof e.status == "number" &&
    typeof e.statusText == "string" &&
    typeof e.internal == "boolean" &&
    "data" in e
  );
}
const hd = ["post", "put", "patch", "delete"];
new Set(hd);
const Ph = ["get", ...hd];
new Set(Ph);
/**
 * React Router v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */ function mr() {
  return (
    (mr = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    mr.apply(null, arguments)
  );
}
const Hl = w.createContext(null),
  md = w.createContext(null),
  _t = w.createContext(null),
  Ql = w.createContext(null),
  it = w.createContext({ outlet: null, matches: [], isDataRoute: !1 }),
  vd = w.createContext(null);
function _h(e, t) {
  let { relative: n } = t === void 0 ? {} : t;
  jr() || X(!1);
  let { basename: r, navigator: l } = w.useContext(_t),
    { hash: i, pathname: s, search: a } = Gl(e, { relative: n }),
    u = s;
  return (
    r !== "/" && (u = s === "/" ? r : kt([r, s])),
    l.createHref({ pathname: u, search: a, hash: i })
  );
}
function jr() {
  return w.useContext(Ql) != null;
}
function Kt() {
  return jr() || X(!1), w.useContext(Ql).location;
}
function gd(e) {
  w.useContext(_t).static || w.useLayoutEffect(e);
}
function Kl() {
  let { isDataRoute: e } = w.useContext(it);
  return e ? Vh() : Lh();
}
function Lh() {
  jr() || X(!1);
  let e = w.useContext(Hl),
    { basename: t, future: n, navigator: r } = w.useContext(_t),
    { matches: l } = w.useContext(it),
    { pathname: i } = Kt(),
    s = JSON.stringify(dd(l, n.v7_relativeSplatPath)),
    a = w.useRef(!1);
  return (
    gd(() => {
      a.current = !0;
    }),
    w.useCallback(
      function (c, m) {
        if ((m === void 0 && (m = {}), !a.current)) return;
        if (typeof c == "number") {
          r.go(c);
          return;
        }
        let f = fd(c, JSON.parse(s), i, m.relative === "path");
        e == null &&
          t !== "/" &&
          (f.pathname = f.pathname === "/" ? t : kt([t, f.pathname])),
          (m.replace ? r.replace : r.push)(f, m.state, m);
      },
      [t, r, s, i, e]
    )
  );
}
const Rh = w.createContext(null);
function Mh(e) {
  let t = w.useContext(it).outlet;
  return t && w.createElement(Rh.Provider, { value: e }, t);
}
function yd() {
  let { matches: e } = w.useContext(it),
    t = e[e.length - 1];
  return t ? t.params : {};
}
function Gl(e, t) {
  let { relative: n } = t === void 0 ? {} : t,
    { future: r } = w.useContext(_t),
    { matches: l } = w.useContext(it),
    { pathname: i } = Kt(),
    s = JSON.stringify(dd(l, r.v7_relativeSplatPath));
  return w.useMemo(() => fd(e, JSON.parse(s), i, n === "path"), [e, s, i, n]);
}
function zh(e, t) {
  return Th(e, t);
}
function Th(e, t, n, r) {
  jr() || X(!1);
  let { navigator: l } = w.useContext(_t),
    { matches: i } = w.useContext(it),
    s = i[i.length - 1],
    a = s ? s.params : {};
  s && s.pathname;
  let u = s ? s.pathnameBase : "/";
  s && s.route;
  let c = Kt(),
    m;
  if (t) {
    var f;
    let j = typeof t == "string" ? En(t) : t;
    u === "/" || ((f = j.pathname) != null && f.startsWith(u)) || X(!1),
      (m = j);
  } else m = c;
  let v = m.pathname || "/",
    x = v;
  if (u !== "/") {
    let j = u.replace(/^\//, "").split("/");
    x = "/" + v.replace(/^\//, "").split("/").slice(j.length).join("/");
  }
  let y = sh(e, { pathname: x }),
    k = Ah(
      y &&
        y.map((j) =>
          Object.assign({}, j, {
            params: Object.assign({}, a, j.params),
            pathname: kt([
              u,
              l.encodeLocation
                ? l.encodeLocation(j.pathname).pathname
                : j.pathname,
            ]),
            pathnameBase:
              j.pathnameBase === "/"
                ? u
                : kt([
                    u,
                    l.encodeLocation
                      ? l.encodeLocation(j.pathnameBase).pathname
                      : j.pathnameBase,
                  ]),
          })
        ),
      i,
      n,
      r
    );
  return t && k
    ? w.createElement(
        Ql.Provider,
        {
          value: {
            location: mr(
              {
                pathname: "/",
                search: "",
                hash: "",
                state: null,
                key: "default",
              },
              m
            ),
            navigationType: pt.Pop,
          },
        },
        k
      )
    : k;
}
function Fh() {
  let e = Wh(),
    t = Eh(e)
      ? e.status + " " + e.statusText
      : e instanceof Error
      ? e.message
      : JSON.stringify(e),
    n = e instanceof Error ? e.stack : null,
    l = { padding: "0.5rem", backgroundColor: "rgba(200,200,200, 0.5)" };
  return w.createElement(
    w.Fragment,
    null,
    w.createElement("h2", null, "Unexpected Application Error!"),
    w.createElement("h3", { style: { fontStyle: "italic" } }, t),
    n ? w.createElement("pre", { style: l }, n) : null,
    null
  );
}
const Oh = w.createElement(Fh, null);
class Dh extends w.Component {
  constructor(t) {
    super(t),
      (this.state = {
        location: t.location,
        revalidation: t.revalidation,
        error: t.error,
      });
  }
  static getDerivedStateFromError(t) {
    return { error: t };
  }
  static getDerivedStateFromProps(t, n) {
    return n.location !== t.location ||
      (n.revalidation !== "idle" && t.revalidation === "idle")
      ? { error: t.error, location: t.location, revalidation: t.revalidation }
      : {
          error: t.error !== void 0 ? t.error : n.error,
          location: n.location,
          revalidation: t.revalidation || n.revalidation,
        };
  }
  componentDidCatch(t, n) {
    console.error(
      "React Router caught the following error during render",
      t,
      n
    );
  }
  render() {
    return this.state.error !== void 0
      ? w.createElement(
          it.Provider,
          { value: this.props.routeContext },
          w.createElement(vd.Provider, {
            value: this.state.error,
            children: this.props.component,
          })
        )
      : this.props.children;
  }
}
function Ih(e) {
  let { routeContext: t, match: n, children: r } = e,
    l = w.useContext(Hl);
  return (
    l &&
      l.static &&
      l.staticContext &&
      (n.route.errorElement || n.route.ErrorBoundary) &&
      (l.staticContext._deepestRenderedBoundaryId = n.route.id),
    w.createElement(it.Provider, { value: t }, r)
  );
}
function Ah(e, t, n, r) {
  var l;
  if (
    (t === void 0 && (t = []),
    n === void 0 && (n = null),
    r === void 0 && (r = null),
    e == null)
  ) {
    var i;
    if (!n) return null;
    if (n.errors) e = n.matches;
    else if (
      (i = r) != null &&
      i.v7_partialHydration &&
      t.length === 0 &&
      !n.initialized &&
      n.matches.length > 0
    )
      e = n.matches;
    else return null;
  }
  let s = e,
    a = (l = n) == null ? void 0 : l.errors;
  if (a != null) {
    let m = s.findIndex(
      (f) => f.route.id && (a == null ? void 0 : a[f.route.id]) !== void 0
    );
    m >= 0 || X(!1), (s = s.slice(0, Math.min(s.length, m + 1)));
  }
  let u = !1,
    c = -1;
  if (n && r && r.v7_partialHydration)
    for (let m = 0; m < s.length; m++) {
      let f = s[m];
      if (
        ((f.route.HydrateFallback || f.route.hydrateFallbackElement) && (c = m),
        f.route.id)
      ) {
        let { loaderData: v, errors: x } = n,
          y =
            f.route.loader &&
            v[f.route.id] === void 0 &&
            (!x || x[f.route.id] === void 0);
        if (f.route.lazy || y) {
          (u = !0), c >= 0 ? (s = s.slice(0, c + 1)) : (s = [s[0]]);
          break;
        }
      }
    }
  return s.reduceRight((m, f, v) => {
    let x,
      y = !1,
      k = null,
      j = null;
    n &&
      ((x = a && f.route.id ? a[f.route.id] : void 0),
      (k = f.route.errorElement || Oh),
      u &&
        (c < 0 && v === 0
          ? (Hh("route-fallback"), (y = !0), (j = null))
          : c === v &&
            ((y = !0), (j = f.route.hydrateFallbackElement || null))));
    let p = t.concat(s.slice(0, v + 1)),
      d = () => {
        let h;
        return (
          x
            ? (h = k)
            : y
            ? (h = j)
            : f.route.Component
            ? (h = w.createElement(f.route.Component, null))
            : f.route.element
            ? (h = f.route.element)
            : (h = m),
          w.createElement(Ih, {
            match: f,
            routeContext: { outlet: m, matches: p, isDataRoute: n != null },
            children: h,
          })
        );
      };
    return n && (f.route.ErrorBoundary || f.route.errorElement || v === 0)
      ? w.createElement(Dh, {
          location: n.location,
          revalidation: n.revalidation,
          component: k,
          error: x,
          children: d(),
          routeContext: { outlet: null, matches: p, isDataRoute: !0 },
        })
      : d();
  }, null);
}
var xd = (function (e) {
    return (
      (e.UseBlocker = "useBlocker"),
      (e.UseRevalidator = "useRevalidator"),
      (e.UseNavigateStable = "useNavigate"),
      e
    );
  })(xd || {}),
  wd = (function (e) {
    return (
      (e.UseBlocker = "useBlocker"),
      (e.UseLoaderData = "useLoaderData"),
      (e.UseActionData = "useActionData"),
      (e.UseRouteError = "useRouteError"),
      (e.UseNavigation = "useNavigation"),
      (e.UseRouteLoaderData = "useRouteLoaderData"),
      (e.UseMatches = "useMatches"),
      (e.UseRevalidator = "useRevalidator"),
      (e.UseNavigateStable = "useNavigate"),
      (e.UseRouteId = "useRouteId"),
      e
    );
  })(wd || {});
function Bh(e) {
  let t = w.useContext(Hl);
  return t || X(!1), t;
}
function $h(e) {
  let t = w.useContext(md);
  return t || X(!1), t;
}
function Uh(e) {
  let t = w.useContext(it);
  return t || X(!1), t;
}
function jd(e) {
  let t = Uh(),
    n = t.matches[t.matches.length - 1];
  return n.route.id || X(!1), n.route.id;
}
function Wh() {
  var e;
  let t = w.useContext(vd),
    n = $h(),
    r = jd();
  return t !== void 0 ? t : (e = n.errors) == null ? void 0 : e[r];
}
function Vh() {
  let { router: e } = Bh(xd.UseNavigateStable),
    t = jd(wd.UseNavigateStable),
    n = w.useRef(!1);
  return (
    gd(() => {
      n.current = !0;
    }),
    w.useCallback(
      function (l, i) {
        i === void 0 && (i = {}),
          n.current &&
            (typeof l == "number"
              ? e.navigate(l)
              : e.navigate(l, mr({ fromRouteId: t }, i)));
      },
      [e, t]
    )
  );
}
const Va = {};
function Hh(e, t, n) {
  Va[e] || (Va[e] = !0);
}
function Qh(e, t) {
  e == null || e.v7_startTransition, e == null || e.v7_relativeSplatPath;
}
function Kh(e) {
  return Mh(e.context);
}
function we(e) {
  X(!1);
}
function Gh(e) {
  let {
    basename: t = "/",
    children: n = null,
    location: r,
    navigationType: l = pt.Pop,
    navigator: i,
    static: s = !1,
    future: a,
  } = e;
  jr() && X(!1);
  let u = t.replace(/^\/*/, "/"),
    c = w.useMemo(
      () => ({
        basename: u,
        navigator: i,
        static: s,
        future: mr({ v7_relativeSplatPath: !1 }, a),
      }),
      [u, a, i, s]
    );
  typeof r == "string" && (r = En(r));
  let {
      pathname: m = "/",
      search: f = "",
      hash: v = "",
      state: x = null,
      key: y = "default",
    } = r,
    k = w.useMemo(() => {
      let j = jn(m, u);
      return j == null
        ? null
        : {
            location: { pathname: j, search: f, hash: v, state: x, key: y },
            navigationType: l,
          };
    }, [u, m, f, v, x, y, l]);
  return k == null
    ? null
    : w.createElement(
        _t.Provider,
        { value: c },
        w.createElement(Ql.Provider, { children: n, value: k })
      );
}
function Xh(e) {
  let { children: t, location: n } = e;
  return zh(Co(t), n);
}
new Promise(() => {});
function Co(e, t) {
  t === void 0 && (t = []);
  let n = [];
  return (
    w.Children.forEach(e, (r, l) => {
      if (!w.isValidElement(r)) return;
      let i = [...t, l];
      if (r.type === w.Fragment) {
        n.push.apply(n, Co(r.props.children, i));
        return;
      }
      r.type !== we && X(!1), !r.props.index || !r.props.children || X(!1);
      let s = {
        id: r.props.id || i.join("-"),
        caseSensitive: r.props.caseSensitive,
        element: r.props.element,
        Component: r.props.Component,
        index: r.props.index,
        path: r.props.path,
        loader: r.props.loader,
        action: r.props.action,
        errorElement: r.props.errorElement,
        ErrorBoundary: r.props.ErrorBoundary,
        hasErrorBoundary:
          r.props.ErrorBoundary != null || r.props.errorElement != null,
        shouldRevalidate: r.props.shouldRevalidate,
        handle: r.props.handle,
        lazy: r.props.lazy,
      };
      r.props.children && (s.children = Co(r.props.children, i)), n.push(s);
    }),
    n
  );
}
/**
 * React Router DOM v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */ function El() {
  return (
    (El = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    El.apply(null, arguments)
  );
}
function kd(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function Yh(e) {
  return !!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey);
}
function qh(e, t) {
  return e.button === 0 && (!t || t === "_self") && !Yh(e);
}
function No(e) {
  return (
    e === void 0 && (e = ""),
    new URLSearchParams(
      typeof e == "string" || Array.isArray(e) || e instanceof URLSearchParams
        ? e
        : Object.keys(e).reduce((t, n) => {
            let r = e[n];
            return t.concat(Array.isArray(r) ? r.map((l) => [n, l]) : [[n, r]]);
          }, [])
    )
  );
}
function Jh(e, t) {
  let n = No(e);
  return (
    t &&
      t.forEach((r, l) => {
        n.has(l) ||
          t.getAll(l).forEach((i) => {
            n.append(l, i);
          });
      }),
    n
  );
}
const Zh = [
    "onClick",
    "relative",
    "reloadDocument",
    "replace",
    "state",
    "target",
    "to",
    "preventScrollReset",
    "viewTransition",
  ],
  bh = [
    "aria-current",
    "caseSensitive",
    "className",
    "end",
    "style",
    "to",
    "viewTransition",
    "children",
  ],
  em = "6";
try {
  window.__reactRouterVersion = em;
} catch {}
const tm = w.createContext({ isTransitioning: !1 }),
  nm = "startTransition",
  Ha = Qd[nm];
function rm(e) {
  let { basename: t, children: n, future: r, window: l } = e,
    i = w.useRef();
  i.current == null && (i.current = lh({ window: l, v5Compat: !0 }));
  let s = i.current,
    [a, u] = w.useState({ action: s.action, location: s.location }),
    { v7_startTransition: c } = r || {},
    m = w.useCallback(
      (f) => {
        c && Ha ? Ha(() => u(f)) : u(f);
      },
      [u, c]
    );
  return (
    w.useLayoutEffect(() => s.listen(m), [s, m]),
    w.useEffect(() => Qh(r), [r]),
    w.createElement(Gh, {
      basename: t,
      children: n,
      location: a.location,
      navigationType: a.action,
      navigator: s,
      future: r,
    })
  );
}
const lm =
    typeof window < "u" &&
    typeof window.document < "u" &&
    typeof window.document.createElement < "u",
  im = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,
  F = w.forwardRef(function (t, n) {
    let {
        onClick: r,
        relative: l,
        reloadDocument: i,
        replace: s,
        state: a,
        target: u,
        to: c,
        preventScrollReset: m,
        viewTransition: f,
      } = t,
      v = kd(t, Zh),
      { basename: x } = w.useContext(_t),
      y,
      k = !1;
    if (typeof c == "string" && im.test(c) && ((y = c), lm))
      try {
        let h = new URL(window.location.href),
          g = c.startsWith("//") ? new URL(h.protocol + c) : new URL(c),
          C = jn(g.pathname, x);
        g.origin === h.origin && C != null
          ? (c = C + g.search + g.hash)
          : (k = !0);
      } catch {}
    let j = _h(c, { relative: l }),
      p = sm(c, {
        replace: s,
        state: a,
        target: u,
        preventScrollReset: m,
        relative: l,
        viewTransition: f,
      });
    function d(h) {
      r && r(h), h.defaultPrevented || p(h);
    }
    return w.createElement(
      "a",
      El({}, v, { href: y || j, onClick: k || i ? r : d, ref: n, target: u })
    );
  }),
  Ni = w.forwardRef(function (t, n) {
    let {
        "aria-current": r = "page",
        caseSensitive: l = !1,
        className: i = "",
        end: s = !1,
        style: a,
        to: u,
        viewTransition: c,
        children: m,
      } = t,
      f = kd(t, bh),
      v = Gl(u, { relative: f.relative }),
      x = Kt(),
      y = w.useContext(md),
      { navigator: k, basename: j } = w.useContext(_t),
      p = y != null && um(v) && c === !0,
      d = k.encodeLocation ? k.encodeLocation(v).pathname : v.pathname,
      h = x.pathname,
      g =
        y && y.navigation && y.navigation.location
          ? y.navigation.location.pathname
          : null;
    l ||
      ((h = h.toLowerCase()),
      (g = g ? g.toLowerCase() : null),
      (d = d.toLowerCase())),
      g && j && (g = jn(g, j) || g);
    const C = d !== "/" && d.endsWith("/") ? d.length - 1 : d.length;
    let _ = h === d || (!s && h.startsWith(d) && h.charAt(C) === "/"),
      R =
        g != null &&
        (g === d || (!s && g.startsWith(d) && g.charAt(d.length) === "/")),
      N = { isActive: _, isPending: R, isTransitioning: p },
      M = _ ? r : void 0,
      E;
    typeof i == "function"
      ? (E = i(N))
      : (E = [
          i,
          _ ? "active" : null,
          R ? "pending" : null,
          p ? "transitioning" : null,
        ]
          .filter(Boolean)
          .join(" "));
    let z = typeof a == "function" ? a(N) : a;
    return w.createElement(
      F,
      El({}, f, {
        "aria-current": M,
        className: E,
        ref: n,
        style: z,
        to: u,
        viewTransition: c,
      }),
      typeof m == "function" ? m(N) : m
    );
  });
var Eo;
(function (e) {
  (e.UseScrollRestoration = "useScrollRestoration"),
    (e.UseSubmit = "useSubmit"),
    (e.UseSubmitFetcher = "useSubmitFetcher"),
    (e.UseFetcher = "useFetcher"),
    (e.useViewTransitionState = "useViewTransitionState");
})(Eo || (Eo = {}));
var Qa;
(function (e) {
  (e.UseFetcher = "useFetcher"),
    (e.UseFetchers = "useFetchers"),
    (e.UseScrollRestoration = "useScrollRestoration");
})(Qa || (Qa = {}));
function om(e) {
  let t = w.useContext(Hl);
  return t || X(!1), t;
}
function sm(e, t) {
  let {
      target: n,
      replace: r,
      state: l,
      preventScrollReset: i,
      relative: s,
      viewTransition: a,
    } = t === void 0 ? {} : t,
    u = Kl(),
    c = Kt(),
    m = Gl(e, { relative: s });
  return w.useCallback(
    (f) => {
      if (qh(f, n)) {
        f.preventDefault();
        let v = r !== void 0 ? r : Nl(c) === Nl(m);
        u(e, {
          replace: v,
          state: l,
          preventScrollReset: i,
          relative: s,
          viewTransition: a,
        });
      }
    },
    [c, u, m, r, l, n, e, i, s, a]
  );
}
function am(e) {
  let t = w.useRef(No(e)),
    n = w.useRef(!1),
    r = Kt(),
    l = w.useMemo(() => Jh(r.search, n.current ? null : t.current), [r.search]),
    i = Kl(),
    s = w.useCallback(
      (a, u) => {
        const c = No(typeof a == "function" ? a(l) : a);
        (n.current = !0), i("?" + c, u);
      },
      [i, l]
    );
  return [l, s];
}
function um(e, t) {
  t === void 0 && (t = {});
  let n = w.useContext(tm);
  n == null && X(!1);
  let { basename: r } = om(Eo.useViewTransitionState),
    l = Gl(e, { relative: t.relative });
  if (!n.isTransitioning) return !1;
  let i = jn(n.currentLocation.pathname, r) || n.currentLocation.pathname,
    s = jn(n.nextLocation.pathname, r) || n.nextLocation.pathname;
  return So(l.pathname, s) != null || So(l.pathname, i) != null;
}
const Pn = (e) =>
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="#F3F5F8"/><ellipse cx="200" cy="268" rx="132" ry="11" fill="#1A1A2E" opacity="0.07"/>${e}</svg>`
    ),
  cm = Pn(`
  <rect x="112" y="72" width="176" height="176" rx="20" fill="#23272E"/>
  <path d="M112 118a20 20 0 0 1 20-20h136a20 20 0 0 1 20 20v20H112z" fill="#2D323B"/>
  <circle cx="200" cy="190" r="12" fill="#3A404B"/>
  <circle cx="200" cy="190" r="4.5" fill="#FFC107"/>
  <rect x="312" y="92" width="28" height="142" rx="14" fill="#2A2F37"/>
  <circle cx="326" cy="112" r="6" fill="#4A515C"/>
  <rect x="319" y="130" width="14" height="9" rx="4.5" fill="#4A515C"/>
  <rect x="319" y="148" width="14" height="9" rx="4.5" fill="#4A515C"/>
  <rect x="319" y="166" width="14" height="9" rx="4.5" fill="#4A515C"/>
`),
  dm = Pn(`
  <rect x="128" y="46" width="144" height="216" rx="12" fill="#C9CFD7"/>
  <rect x="128" y="46" width="144" height="216" rx="12" fill="none" stroke="#AEB5BF" stroke-width="3"/>
  <line x1="128" y1="148" x2="272" y2="148" stroke="#AEB5BF" stroke-width="4"/>
  <rect x="249" y="68" width="9" height="54" rx="4.5" fill="#98A0AB"/>
  <rect x="142" y="170" width="9" height="54" rx="4.5" fill="#98A0AB"/>
  <rect x="146" y="74" width="20" height="30" rx="4" fill="#8FD6EC" opacity="0.9"/>
  <rect x="146" y="74" width="20" height="30" rx="4" fill="none" stroke="#6FBFD8" stroke-width="2"/>
`),
  fm = Pn(`
  <rect x="128" y="58" width="144" height="204" rx="10" fill="#EFF2F6" stroke="#D3D9E1" stroke-width="3"/>
  <path d="M128 88v-20a10 10 0 0 1 10-10h124a10 10 0 0 1 10 10v20z" fill="#E2E7EE"/>
  <circle cx="149" cy="73" r="4.5" fill="#27AE60"/>
  <circle cx="164" cy="73" r="4.5" fill="#F5C800"/>
  <rect x="204" y="67" width="46" height="12" rx="6" fill="#C9D0DA"/>
  <rect x="142" y="104" width="116" height="140" rx="10" fill="#AEB9C6"/>
  <rect x="152" y="114" width="96" height="120" rx="8" fill="#8E9BAA"/>
  <path d="M152 132a8 8 0 0 1 8-8h80a8 8 0 0 1 8 8v20h-96z" fill="#A5B1C0" opacity="0.65"/>
`),
  pm = Pn(`
  <rect x="118" y="64" width="164" height="192" rx="14" fill="#DEE3E9" stroke="#C3CAD3" stroke-width="3"/>
  <rect x="136" y="84" width="128" height="84" rx="8" fill="#F7F9FC" stroke="#C3CAD3" stroke-width="2"/>
  <line x1="148" y1="94" x2="148" y2="158" stroke="#C3CAD3" stroke-width="3"/>
  <line x1="162" y1="94" x2="162" y2="158" stroke="#C3CAD3" stroke-width="3"/>
  <line x1="176" y1="94" x2="176" y2="158" stroke="#C3CAD3" stroke-width="3"/>
  <line x1="190" y1="94" x2="190" y2="158" stroke="#C3CAD3" stroke-width="3"/>
  <line x1="204" y1="94" x2="204" y2="158" stroke="#C3CAD3" stroke-width="3"/>
  <line x1="218" y1="94" x2="218" y2="158" stroke="#C3CAD3" stroke-width="3"/>
  <line x1="232" y1="94" x2="232" y2="158" stroke="#C3CAD3" stroke-width="3"/>
  <line x1="246" y1="94" x2="246" y2="158" stroke="#C3CAD3" stroke-width="3"/>
  <circle cx="196" cy="206" r="14" fill="#343B45"/>
  <rect x="193" y="196" width="6" height="12" rx="3" fill="#DDE3EA"/>
  <circle cx="228" cy="206" r="5" fill="#E53935"/>
  <rect x="146" y="232" width="108" height="10" rx="5" fill="#C3CAD3"/>
`),
  Sd =
    "M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701",
  Po = Pn(`
  <rect x="148" y="32" width="104" height="236" rx="26" fill="#D93A32"/>
  <rect x="148" y="32" width="104" height="236" rx="26" fill="none" stroke="#B92E27" stroke-width="3"/>
  <rect x="158" y="44" width="13" height="212" rx="6.5" fill="#FFFFFF" opacity="0.16"/>
  <rect x="163" y="46" width="38" height="38" rx="11" fill="#A8241E"/>
  <circle cx="177" cy="59" r="6.5" fill="#1E2025"/>
  <circle cx="177" cy="71" r="6.5" fill="#1E2025"/>
  <circle cx="191" cy="59" r="4" fill="#F7DE7A"/>
  <g transform="translate(183 126) scale(1.4)" fill="#FBE9E7" opacity="0.95">
    <path d="${Sd}"/>
  </g>
`),
  _o = Pn(`
  <rect x="148" y="32" width="104" height="236" rx="26" fill="#E9EBEF"/>
  <rect x="148" y="32" width="104" height="236" rx="26" fill="none" stroke="#CDD2D9" stroke-width="3"/>
  <rect x="158" y="44" width="13" height="212" rx="6.5" fill="#FFFFFF" opacity="0.55"/>
  <rect x="163" y="46" width="38" height="38" rx="11" fill="#D4D8DE"/>
  <circle cx="177" cy="59" r="6.5" fill="#3A3F47"/>
  <circle cx="177" cy="71" r="6.5" fill="#3A3F47"/>
  <circle cx="191" cy="59" r="4" fill="#F2E9C8"/>
  <g transform="translate(183 126) scale(1.4)" fill="#AAB0BA" opacity="0.95">
    <path d="${Sd}"/>
  </g>
`),
  kn = [
    {
      slug: "mobile",
      name: "موبایل",
      image: "cat-phone.jpg",
      color: "#FFC107",
    },
    { slug: "watch", name: "ساعت", image: "cat-watch.jpg", color: "#2196F3" },
    {
      slug: "laptop",
      name: "لپ‌تاپ",
      image: "cat-laptop.jpg",
      color: "#1E88E5",
    },
    {
      slug: "home",
      name: "لوازم خانگی",
      image: "cat-home.jpg",
      color: "#4CAF50",
    },
    { slug: "car", name: "خودرو", image: "cat-car.jpg", color: "#8E24AA" },
    { slug: "tablet", name: "تبلت", image: "cat-tablet.jpg", color: "#FF7043" },
  ],
  W = (e, t, n, r, l, i = null, s = "", a = {}, u = 0) => ({
    id: e,
    name: t,
    price: n,
    oldPrice: i,
    category: r,
    image: l,
    desc: s,
    specs: a,
    hue: u,
  }),
  At = [
    W(
      "iphone-x-128",
      "آیفون X با حافظه ۱۲۸ گیگابایت",
      7e4,
      "mobile",
      "phone-x-black.jpg",
      null,
      "آیفون X با طراحی تمام‌نمایش، اسکنر چهره Face ID و دوربین دوقلو؛ انتخابی مطمئن برای کسانی که به دنبال کیفیت ساخت حرفه‌ای اپل هستند.",
      {
        نمایشگر: "۵/۸ اینچ Super Retina HD",
        حافظه: "۱۲۸ گیگابایت",
        دوربین: "۱۲ مگاپیکسل دواندازه",
        پردازنده: "A11 Bionic",
      }
    ),
    W(
      "iphone-11-128",
      "آیفون 11 با ظرفیت ۱۲۸ گیگابایت",
      1e5,
      "mobile",
      "phone-x-black.jpg",
      null,
      "آیفون 11 با دوربین دومگزی، مقاومت در برابر آب و IP68 و عمر باتری فوق‌العاده؛ بهترین قیمت برای ورود به دنیای پرچمداران اپل.",
      {
        نمایشگر: "۶/۱ اینچ Liquid Retina",
        حافظه: "۱۲۸ گیگابایت",
        دوربین: "۱۲ مگاپیکسل دواندازه",
        پردازنده: "A13 Bionic",
      }
    ),
    W(
      "iphone-xr-red",
      "آیفون XR قرمز ۱۲۸ گیگابایت",
      7e4,
      "mobile",
      Po,
      15e5,
      "آیفون XR در رنگ خاص Product Red با نمایشگر بزرگ ۶/۱ اینچ و پردازنده A12؛ گزینه‌ای عالی برای استفاده روزمره و گیمینگ.",
      {
        نمایشگر: "۶/۱ اینچ Liquid Retina",
        حافظه: "۱۲۸ گیگابایت",
        دوربین: "۱۲ مگاپیکسل",
        پردازنده: "A12 Bionic",
      }
    ),
    W(
      "iphone-8",
      "آیفون 8 با طراحی بسیار زیبا",
      55e3,
      "mobile",
      _o,
      null,
      "آیفون 8 با بدنه شیشه‌ای و پشتیبانی از شارژ بی‌سیم؛ سبک، سریع و با طراحی‌ای که هرگز از مد نمی‌افتد.",
      {
        نمایشگر: "۴/۷ اینچ Retina HD",
        حافظه: "۶۴ گیگابایت",
        دوربین: "۱۲ مگاپیکسل",
        پردازنده: "A11 Bionic",
      }
    ),
    W(
      "iphone-x-64",
      "آیفون X سفید ۶۴ گیگابایت",
      55e3,
      "mobile",
      _o,
      null,
      "نسخه سفید آیفون X با حافظه ۶۴ گیگابایت؛ نمایشگر تمام‌نمایش OLED و قابلیت Face ID در بدنه‌ای آلومینیومی و شیشه‌ای.",
      {
        نمایشگر: "۵/۸ اینچ Super Retina HD",
        حافظه: "۶۴ گیگابایت",
        دوربین: "۱۲ مگاپیکسل دواندازه",
        پردازنده: "A11 Bionic",
      }
    ),
    W(
      "iphone-xs-256",
      "آیفون XS با ظرفیت ۲۵۶ گیگابایت",
      1e5,
      "mobile",
      "phone-x-black.jpg",
      null,
      "آیفون XS با حافظه ۲۵۶ گیگابایت و پردازنده A12؛ ابعاد آیکونی ۵/۸ اینچی با قدرت پردازشی خیره‌کننده.",
      {
        نمایشگر: "۵/۸ اینچ Super Retina HD",
        حافظه: "۲۵۶ گیگابایت",
        دوربین: "۱۲ مگاپیکسل دواندازه",
        پردازنده: "A12 Bionic",
      }
    ),
    W(
      "iphone-11-pro-256",
      "آیفون 11 پرو با ظرفیت ۲۵۶ گیگابایت",
      7e4,
      "mobile",
      "phone-x-black.jpg",
      11e5,
      "آیفون 11 پرو با نمایشگر OLED و تریپل دوربین حرفه‌ای؛ ابداعات اپل در یک بدنه‌ی استنلس استیل.",
      {
        نمایشگر: "۵/۸ اینچ Super Retina XDR",
        حافظه: "۲۵۶ گیگابایت",
        دوربین: "۱۲ مگاپیکسل سه‌اندازه",
        پردازنده: "A13 Bionic",
      }
    ),
    W(
      "iphone-8-plus-128",
      "آیفون 8 پلاس ۱۲۸ گیگابایت",
      65e3,
      "mobile",
      Po,
      null,
      "آیفون 8 پلاس با نمایشگر بزرگ ۵/۵ اینچی و شارژ بی‌سیم؛ تجربه‌ای تمام‌قد از فیلم و بازی روی موبایل.",
      {
        نمایشگر: "۵/۵ اینچ Retina HD",
        حافظه: "۱۲۸ گیگابایت",
        دوربین: "۱۲ مگاپیکسل دواندازه",
        پردازنده: "A11 Bionic",
      }
    ),
    W(
      "macbook-pro4",
      "لپ‌تاپ اپل پرو 4",
      98e3,
      "laptop",
      "cat-laptop.jpg",
      null,
      "مک‌بوک پرو 4 برای حرفه‌ای‌های ساخت محتوا؛ نمایشگر خیره‌کننده، پردازنده پرسرعت و عمر باتری تمام‌روزه.",
      {
        نمایشگر: "۱۳/۳ اینچ Retina",
        حافظه: "۵۱۲ گیگابایت SSD",
        رم: "۱۶ گیگابایت",
        وزن: "۱/۴ کیلوگرم",
      },
      150
    ),
    W(
      "macbook-2tb",
      "لپ‌تاپ اپل با ۲ هارد ۴ ترابایت",
      55555,
      "laptop",
      "cat-laptop.jpg",
      null,
      "مک‌بوک با ۲ هارد و فضای ذخیره‌سازی ۴ ترابایت؛ انبار فایل‌های شما همیشه همراهتان است.",
      {
        نمایشگر: "۱۳/۳ اینچ Retina",
        حافظه: "۴ ترابایت (۲ هارد)",
        رم: "۱۶ گیگابایت",
        وزن: "۱/۵ کیلوگرم",
      }
    ),
    W(
      "macbook-500g",
      "لپ‌تاپ اپل با ۵۰۰ هارد ۵۰۰ گیگابایت",
      7e4,
      "laptop",
      "cat-laptop.jpg",
      null,
      "مک‌بوک سبک و بادوام با ۵۰۰ گیگابایت حافظه پرسرعت؛ مناسب برای کار، تحصیل و سفر.",
      {
        نمایشگر: "۱۳/۳ اینچ Retina",
        حافظه: "۵۰۰ گیگابایت SSD",
        رم: "۸ گیگابایت",
        وزن: "۱/۳ کیلوگرم",
      }
    ),
    W(
      "macbook-1tb",
      "لپ‌تاپ اپل با ۱ هارد ۱ ترابایت",
      205e3,
      "laptop",
      "cat-laptop.jpg",
      7e5,
      "مک‌بوک با ۱ ترابایت حافظه پرسرعت و نمایشگر Retina؛ ترکیبی از قدرت، زیبایی و سبک‌وزنی.",
      {
        نمایشگر: "۱۵/۴ اینچ Retina",
        حافظه: "۱ ترابایت SSD",
        رم: "۱۶ گیگابایت",
        وزن: "۱/۸ کیلوگرم",
      },
      150
    ),
    W(
      "applewatch-s6",
      "اپل واچ سری 6 با بند سفید",
      85e3,
      "watch",
      "cat-watch.jpg",
      null,
      "اپل واچ سری 6 با سنسور اکسیژن خون و شارژ سریع؛ همراه هوشمند شما در ورزش و زندگی روزمره.",
      {
        نمایشگر: "۴۴ میلی‌متر Retina",
        بند: "Silicone سفید",
        "مقاومت آب": "۵۰ متر",
        سنسورها: "تنفس، اکسیژن، ECG",
      }
    ),
    W(
      "applewatch-s7",
      "اپل واچ سری 7 نمایشگر بزرگ‌تر",
      95e3,
      "watch",
      "cat-watch.jpg",
      null,
      "اپل واچ سری 7 با بزرگ‌ترین نمایشگر اپل واچ تاکنون و حاشیه‌های باریک؛ تجربه‌ای جدید از ساعت هوشمند.",
      {
        نمایشگر: "۴۵ میلی‌متر Retina",
        بند: "Sport",
        "مقاومت آب": "۵۰ متر",
        سنسورها: "تنفس، اکسیژن، ECG",
      }
    ),
    W(
      "xiaomi-watch",
      "ساعت هوشمند شیائومی بند سیلیکونی",
      45e3,
      "watch",
      "cat-watch.jpg",
      null,
      "ساعت هوشمند شیائومی با ۱۴ روز عمر باتری، پایش قلب و بیش از ۱۰۰ حالت ورزشی در قیمت فوق‌العاده.",
      {
        نمایشگر: "۱/۳۹ اینچ AMOLED",
        بند: "سیلیکونی",
        "مقاومت آب": "۵۰ متر",
        سنسورها: "تنفس، گام‌شمار",
      }
    ),
    W(
      "ipad-pro-128",
      "آیپد پرو با ظرفیت ۱۲۸ گیگابایت",
      12e4,
      "tablet",
      "cat-tablet.jpg",
      null,
      "آیپد پرو با نمایشگر بزرگ و پشتیبانی از اپل‌پنسل؛ قوی‌ترین تبلت دنیا برای کار و خلق آثار.",
      {
        نمایشگر: "۱۲/۹ اینچ Liquid Retina",
        حافظه: "۱۲۸ گیگابایت",
        پردازنده: "M1",
        وزن: "۶۴۰ گرم",
      }
    ),
    W(
      "ipad-air-64",
      "آیپد ایر با ظرفیت ۶۴ گیگابایت",
      9e4,
      "tablet",
      "cat-tablet.jpg",
      null,
      "آیپد ایر، سبک‌تر و خوش‌قیمت‌تر برای مطالعه، تماشای فیلم و یادداشت‌برداری روزانه.",
      {
        نمایشگر: "۱۰/۹ اینچ Liquid Retina",
        حافظه: "۶۴ گیگابایت",
        پردازنده: "M1",
        وزن: "۴۶۰ گرم",
      }
    ),
    W(
      "xiaomi-tvbox",
      "بکس تلویزیون شیائومی",
      7e4,
      "home",
      cm,
      null,
      "با بکس تلویزیون شیائومی، تلویزیون معمولی خود را به تلویزیون هوشمند ارتقا دهید؛ پشتیبانی از 4K و Chromecast داخلی.",
      {
        رزولوشن: "4K HDR",
        پردازنده: "Quad-core",
        ارتباط: "WiFi 5، بلوتوث 4.2",
        ورودی: "HDMI 2.0",
      }
    ),
    W(
      "samsung-fridge",
      "یخچال و فریزر سامسونگ مدل ROMANO",
      7e4,
      "home",
      dm,
      null,
      "یخچال و فریزر دو مخزن سامسونگ ROMANO با سیستم تصفیه آب داخلی و مصرف انرژی A++; خنکی هوشمندانه برای خانواده.",
      {
        ظرفیت: "۶۵۰ لیتر",
        "کلاس انرژی": "A++",
        ویژگی: "تصفیه آب داخلی",
        گارانتی: "۲۴ ماه",
      }
    ),
    W(
      "bosch-dishwasher",
      "ماشین ظرفشویی بوش مدل SMS5E92GC",
      7e4,
      "home",
      fm,
      null,
      "ماشین ظرفشویی بوش با ۱۳ ست ظرف، حالت سریع ۴۵ دقیقه‌ای و مصرف صرفه‌جویی‌شده آب.",
      {
        "ست ظرف": "۱۳ ست",
        برنامه‌ها: "۶ برنامه شست‌وشو",
        "مصرف آب": "۹/۵ لیتر",
        گارانتی: "۲۴ ماه",
      }
    ),
    W(
      "yars-heater",
      "بخاری کاتالیزوری یارس خزر مدل CH2000TL",
      7e4,
      "home",
      pm,
      null,
      "بخاری کاتالیزوری یارس خزر با قدرت حرارتی بالا، قطع خودکار شعله برای ایمنی و نور کم‌مصرف برای شب‌های سرد.",
      {
        قدرت: "۲۰۰۰ وات",
        سوخت: "گاز مایع",
        ویژگی: "قطع خودکار شعله",
        گارانتی: "۱۲ ماه",
      }
    ),
    W(
      "samsung-tv-55",
      "تلویزیون سامسونگ ۵۵ اینچ 4K",
      15e4,
      "home",
      "cat-home.jpg",
      null,
      "تلویزیون هوشمند سامسونگ ۵۵ اینچی با رزولوشن 4K، پردازنده کریستال و صدای دو کاناله؛ سینمای خانگی واقعی.",
      {
        نمایشگر: "۵۵ اینچ 4K UHD",
        پلتفرم: "Tizen",
        ورودی: "۳× HDMI، USB",
        گارانتی: "۱۸ ماه",
      }
    ),
    W(
      "amg-cabrio",
      "ام‌جی 43 AMG کابریو",
      25e6,
      "car",
      "cat-car.jpg",
      null,
      "کابریو AMG 43 با موتور ۳/۰ لیتری V6 دوتوربو و شتاب ۰ تا ۱۰۰ در ۴/۴ ثانیه؛ هیجان در هر کیلومتر.",
      {
        موتور: "V6 3.0 Twin-Turbo",
        قدرت: "۴۵۰ اسب بخار",
        شتاب: "۴/۴ ثانیه (0-100)",
        گیربکس: "9G-Tronic",
      }
    ),
    W(
      "amg-coupe",
      "ام‌جی C43 کوپه",
      18e6,
      "car",
      "cat-car.jpg",
      null,
      "کوپهٔ دوطرفه AMG C43 با استایل اسپرت و پکیج داینامیک AMG؛ تعادلی بین شیک‌پوشی و شتاب خیره‌کننده.",
      {
        موتور: "I4 2.0 Twin-Turbo",
        قدرت: "۳۶۷ اسب بخار",
        شتاب: "۴/۵ ثانیه (0-100)",
        گیربکس: "9G-Tronic",
      }
    ),
  ],
  hm = [
    "iphone-xr-red",
    "iphone-11-pro-256",
    "iphone-x-128",
    "iphone-x-64",
    "macbook-1tb",
    "xiaomi-tvbox",
  ],
  el = (e) => At.filter((t) => t.category === e),
  Ss = (e) => At.find((t) => t.id === e),
  Cd = (e) => kn.find((t) => t.slug === e),
  In = [
    {
      id: "ps5",
      image: "hero-ps5.jpg",
      title: "حرفه‌ای‌ترین کنسول بازی در ایران",
      subtitle: "پلی‌استیشن 5 اسلیم دیسک",
      cta: null,
      to: null,
    },
    {
      id: "gaming",
      image: "promo-ps5.jpg",
      title: "رقیب برات نمی‌مانه",
      subtitle: "لوازم گیمنگ اورجینال",
      cta: "خرید",
      to: "/shop",
    },
    {
      id: "tv",
      image: "promo-tv.jpg",
      title: "تصویر سینمایی 4K در خانه",
      subtitle: "تلویزیون و ساندبار",
      cta: "خرید",
      to: "/category/home",
    },
  ],
  Pl = [
    {
      id: "iphone-11-bronze",
      title: "آیفون 11 با رده برنزی رسید!",
      image: "phone-x-black.jpg",
      date: "2023-07-07",
      excerpt:
        "نسخهٔ خاص رده برنزی آیفون 11 با رنگ طلایی خیره‌کننده وارد فروشگاه کلاسیک شد؛ با ما همراه باشید تا همه‌چیز درباره‌اش بدانید.",
      content: [
        "بعد از ماه‌ها انتظار و شایعه‌های مختلف، نسخهٔ ویژهٔ آیفون 11 با رده برنزی (Bronze) رسماً به بازار کشورمان وارد شد. این نسخه با رنگ گرم و بدنه‌ای مات، ظاهری متفاوت و بسیار لوکس از خود به نمایش می‌گذارد.",
        "از نظر سخت‌افزاری، آیفون 11 با رده برنزی هیچ تفاوتی با نسخه‌های دیگر ندارد؛ پردازندهٔ A13 Bionic، دوربین دومگزی ۱۲ مگاپیکسلی و نمایشگر ۶/۱ اینچی Liquid Retina هر دو مورد انتظار را برآورده می‌کنند. تفاوت اصلی در رنگ‌بندی بدنه است که این مدل را به انتخابی ویژه برای طرفداران طراحی تبدیل کرده است.",
        "قیمت این نسخه در فروشگاه کلاسیک به‌مراتب پایین‌تر از بازار آزاد است و با ضمانت اصالت کالا و گارانتی ۱۸ ماهه عرضه می‌شود. برای مشاهدهٔ جزئیات و خرید، کافی است به بخش موبایل فروشگاه سر بزنید.",
        "نظر شما دربارهٔ این رنگ خاص چیست؟ آیا آن را برای استفادهٔ روزمره انتخاب می‌کنید یا فقط برای گنجاندن در کمد نمایش؟ نظراتتان را برای ما بنویسید.",
      ],
    },
    {
      id: "iphone-11-iran",
      title: "آیفون 11 به ایران رسید!",
      image: Po,
      date: "2023-06-24",
      excerpt:
        "پرچمدار جدید اپل در سه رنگ سبز، سفید و قرمز به بازار داخلی وارد شد. مقایسه کامل آیفون 11 با مدل‌های قبلی در ادامه.",
      content: [
        "سرانجام آیفون 11 وارد بازار ایران شد. این گوشی که با سه رنگ سبز، سفید و قرمز عرضه می‌شود، بزرگ‌ترین تغییرات خود را در بخش دوربین و عمر باتری داشته است.",
        "دوربین دومگزی ۱۲ مگاپیکسلی با لنز فوق‌عریض ۱۲۰ درجه، عکس‌های گروهی و مناظر زیباتری ثبت می‌کند. حالت عکاسی شب (Night Mode) هم برای نخستین بار به آیفون‌های غیرپرو اضافه شده است.",
        "پردازندهٔ A13 Bionic حدود ۲۰ درصد سریع‌تر از نسل قبلی است و باتری این گوشی تا ۵ ساعت بیشتر از آیفون X شارژ نگه می‌دارد. مقاومت در برابر آب و گردوخاک هم در سطح IP68 قرار دارد.",
        "آیفون 11 در فروشگاه کلاسیک با گارانتی معتبر و ارسال رایگان به سراسر کشور قابل خرید است. قیمت‌ها را در بخش موبایل ببینید.",
      ],
    },
    {
      id: "iphone-12-road",
      title: "آیا آیفون 12 در راه است؟",
      image: "cat-laptop.jpg",
      date: "2023-05-30",
      excerpt:
        "جمع‌بندی همهٔ شایعات و اطلاعات رسیده تا این لحظه دربارهٔ طراحی، نمایشگر و چیپست آیفون 12 و زمان احتمالی عرضه.",
      content: [
        "هر ساله با نزدیک شدن به پاییز، شایعات دربارهٔ پرچمدار جدید اپل زیاد می‌شود. امسال اخبار دربارهٔ آیفون 12 از یک طراحی کاملاً متفاوت حکایت دارد: بدنهٔ تخت با حاشیه‌های فلزی و نمایشگری با لبه‌های صاف.",
        "گفته می‌شود آیفون 12 اولین آیفون با پشتیبانی 5G باشد و چیپست A14 را در خود جای دهد. نمایشگر هم احتمالاً همان Liquid Retina است، اما با رفرش‌ریت بالاتر در نسخه‌های پرو.",
        "دربارهٔ زمان عرضه نیز خبرها بر سپتامبر امسال اشاره دارد. رنگ‌بندی جدید این‌بار شامل آبی شب، قرمز و سبز می‌شود.",
        "فروشگاه کلاسیک به‌محض رسیدن آیفون 12 به بازار، فروش آن را با تخفیف ویژهٔ پیش‌فاکتوری شروع می‌کند؛ برای اطلاع از زمان دقیق، بلاگ و شبکه‌های اجتماعی ما را دنبال کنید.",
      ],
    },
    {
      id: "iphone-x-128",
      title: "آیفون X با حافظه ۱۲۸ گیگابایت رسید!",
      image: _o,
      date: "2023-05-12",
      excerpt:
        "نسخه ۱۲۸ گیگابایتی آیفون X در دو رنگ سفید و مشکی موجود شد؛ بررسی کامل این گوشی در ادامه مقاله.",
      content: [
        "آیفون X هنوز هم یکی از محبوب‌ترین گوشی‌های دنیا است و همین حالا نسخهٔ ۱۲۸ گیگابایتی آن به انبار فروشگاه کلاسیک رسیده است. نمایشگر تمام‌نمایشی و قابلیت Face ID همچنان دو دلیل اصلی محبوبیت این گوشی هستند.",
        "نسخهٔ ۱۲۸ گیگابایتی برای کاربرانی مناسب است که حجم عکس و ویدئوی بالایی دارند و می‌خواهند بدون نیاز به فضای ابری، هرچه می‌خواهند ضبط کنند.",
        "بدنهٔ آلومینیومی و شیشه‌ای این گوشی در دو رنگ Space Black و Silver عرضه می‌شود و هر دو رنگ به‌همان زیبایی روز اول حفظ شده‌اند.",
        "برای مشاهدهٔ قیمت روز و خرید آیفون X با حافظه ۱۲۸ گیگابایت، به صفحهٔ محصول مراجعه کنید؛ ارسال سفارش‌ها همان روز کاری انجام می‌شود.",
      ],
    },
  ],
  mm = [
    {
      id: "apple",
      name: "محصولات اپل",
      tagline: "متفاوت فکر کنید!",
      logo: "apple",
    },
    { id: "nike", name: "برند نایک", tagline: "فقط انجام بده!", logo: "nike" },
    {
      id: "skechers",
      name: "برند اسکیچرز",
      tagline: "راحتی، سبک و مدرن",
      logo: "skechers",
    },
  ],
  vm = [
    {
      q: "آیا کالاهای فروشگاه کلاسیک اورجینال هستند؟",
      a: "بله؛ تمام محصولات فروشگاه کلاسیک با ضمانت اصالت کالا عرضه می‌شوند و در صورت کشف هرگونه کالای غیراورجینال، هزینه به‌طور کامل عودت داده می‌شود.",
    },
    {
      q: "مهلت بازگشت کالا چقدر است؟",
      a: "شما می‌توانید تا ۷ روز کاری از تاریخ تحویل، در صورت سالم بودن محصول و کامل بودن فاکتور، آن را برای مرجوعی ارسال کنید. هزینهٔ بازگشت بر عهدهٔ ماست.",
    },
    {
      q: "گارانتی محصولات چگونه است؟",
      a: "کالاهای دیجیتال با گارانتی رسمی شرکت‌های سازنده و گارانتی شرکتی فروشگاه کلاسیک همراه هستند. مدت گارانتی روی هر صفحهٔ محصول ذکر شده است.",
    },
    {
      q: "ارسال به سراسر کشور چقدر طول می‌کشد؟",
      a: "در تهران، ارسال سفارش‌های ثبت‌شده قبل از ساعت ۱۵ همان روز انجام می‌شود. ارسال به سایر شهرها با تیپاکس بین ۲ تا ۴ روز کاری زمان می‌برد.",
    },
    {
      q: "روش‌های پرداخت چه مواردی است؟",
      a: "پرداخت با تمام کارت‌های عضویت شتاب از طریق درگاه بانکی معتبر و همچنین پرداخت در محل (فقط تهران) امکان‌پذیر است. این نسخهٔ دموی نمایشی است و پرداخت واقعی انجام نمی‌شود.",
    },
  ],
  Nd = w.createContext(null);
function Ur(e, t) {
  try {
    const n = localStorage.getItem(e);
    return n ? JSON.parse(n) : t;
  } catch {
    return t;
  }
}
const gm = [{ name: "کاربر دمو", email: "user@demo.com", pass: "demo1234" }];
function ym({ children: e }) {
  const [t, n] = w.useState(() => Ur("classic.cart", [])),
    [r, l] = w.useState(() => Ur("classic.users", gm)),
    [i, s] = w.useState(() => Ur("classic.user", null)),
    [a, u] = w.useState(() => Ur("classic.orders", [])),
    [c, m] = w.useState([]);
  w.useEffect(() => {
    localStorage.setItem("classic.cart", JSON.stringify(t));
  }, [t]),
    w.useEffect(() => {
      localStorage.setItem("classic.users", JSON.stringify(r));
    }, [r]),
    w.useEffect(() => {
      localStorage.setItem("classic.user", JSON.stringify(i));
    }, [i]),
    w.useEffect(() => {
      localStorage.setItem("classic.orders", JSON.stringify(a));
    }, [a]);
  const f = w.useCallback((N, M = "success") => {
      const E = Date.now() + Math.random();
      m((z) => [...z, { id: E, message: N, type: M }]),
        setTimeout(() => m((z) => z.filter((We) => We.id !== E)), 3600);
    }, []),
    v = w.useCallback((N) => {
      m((M) => M.filter((E) => E.id !== N));
    }, []),
    x = w.useCallback(
      (N, M = 1) => {
        const E = At.find((z) => z.id === N);
        E &&
          (n((z) =>
            z.find((_e) => _e.id === N)
              ? z.map((_e) => (_e.id === N ? { ..._e, qty: _e.qty + M } : _e))
              : [...z, { id: N, qty: M }]
          ),
          f(`«${E.name}» به سبد خرید اضافه شد.`));
      },
      [f]
    ),
    y = w.useCallback((N, M) => {
      n((E) => E.map((z) => (z.id === N ? { ...z, qty: Math.max(1, M) } : z)));
    }, []),
    k = w.useCallback((N) => {
      n((M) => M.filter((E) => E.id !== N));
    }, []),
    j = w.useCallback(() => n([]), []),
    p = t.reduce((N, M) => N + M.qty, 0),
    d = t.reduce((N, M) => {
      const E = At.find((z) => z.id === M.id);
      return N + (E ? E.price * M.qty : 0);
    }, 0),
    h = w.useCallback(
      (N, M) => {
        const E = r.find(
          (z) =>
            z.email.toLowerCase() === N.trim().toLowerCase() && z.pass === M
        );
        return E
          ? (s({ name: E.name, email: E.email }),
            { ok: !0, message: `خوش آمدید ${E.name}!` })
          : { ok: !1, message: "ایمیل یا رمز عبور اشتباه است." };
      },
      [r]
    ),
    g = w.useCallback(
      (N, M, E) =>
        !N.trim() || !M.trim() || E.length < 4
          ? {
              ok: !1,
              message:
                "لطفاً فیلدها را به‌درستی پر کنید (رمز حداقل ۴ کاراکتر).",
            }
          : r.some((z) => z.email.toLowerCase() === M.trim().toLowerCase())
          ? { ok: !1, message: "این ایمیل قبلاً ثبت شده است." }
          : (l((z) => [...z, { name: N.trim(), email: M.trim(), pass: E }]),
            s({ name: N.trim(), email: M.trim() }),
            { ok: !0, message: "حساب شما با موفقیت ساخته شد." }),
      [r]
    ),
    C = w.useCallback(() => s(null), []),
    _ = w.useCallback(
      (N) => {
        const M = {
          id: `ORD-${Date.now().toString().slice(-8)}`,
          date: new Date().toISOString(),
          items: t.map((E) => {
            const z = At.find((We) => We.id === E.id);
            return {
              id: E.id,
              name: (z == null ? void 0 : z.name) || E.id,
              price: (z == null ? void 0 : z.price) || 0,
              qty: E.qty,
            };
          }),
          total: d,
          info: N,
        };
        return u((E) => [M, ...E]), n([]), M;
      },
      [t, d]
    ),
    R = w.useMemo(
      () => ({
        cart: t,
        cartCount: p,
        cartTotal: d,
        addToCart: x,
        setQty: y,
        removeFromCart: k,
        clearCart: j,
        user: i,
        login: h,
        register: g,
        logout: C,
        orders: a,
        placeOrder: _,
        toasts: c,
        notify: f,
        dismissToast: v,
      }),
      [t, p, d, i, a, c, x, y, k, j, h, g, C, _, f, v]
    );
  return o.jsx(Nd.Provider, { value: R, children: e });
}
function _n() {
  return w.useContext(Nd);
}
const Xe = (e) => `/demos/classic/images/${e}`,
  xm = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
function xe(e) {
  return String(e).replace(/[0-9]/g, (t) => xm[Number(t)]);
}
function Se(e) {
  return xe(e) + " تومان";
}
function wm(e, t, n) {
  const r = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334],
    l = t > 2 ? e + 1 : e;
  let i =
      355666 +
      365 * e +
      Math.floor((l + 3) / 4) -
      Math.floor((l + 99) / 100) +
      Math.floor((l + 399) / 400) +
      n +
      r[t - 1],
    s = -1595 + 33 * Math.floor(i / 12053);
  (i %= 12053),
    (s += 4 * Math.floor(i / 1461)),
    (i %= 1461),
    i > 365 && ((s += Math.floor((i - 1) / 365)), (i = (i - 1) % 365));
  let a, u;
  return (
    i < 186
      ? ((a = 1 + Math.floor(i / 31)), (u = 1 + (i % 31)))
      : ((a = 7 + Math.floor((i - 186) / 30)), (u = 1 + ((i - 186) % 30))),
    [s, a, u]
  );
}
function Cs(e) {
  const t = new Date(e),
    [n, r, l] = wm(t.getFullYear(), t.getMonth() + 1, t.getDate()),
    i = (s) => xe(String(s).padStart(2, "0"));
  return `${i(l)}/${i(r)}/${xe(n)}`;
}
const jm = () =>
    o.jsxs("svg", {
      width: "21",
      height: "21",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.8",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      children: [
        o.jsx("path", { d: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" }),
        o.jsx("circle", { cx: "12", cy: "7", r: "4" }),
      ],
    }),
  km = () =>
    o.jsxs("svg", {
      width: "21",
      height: "21",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.8",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      children: [
        o.jsx("circle", { cx: "9", cy: "21", r: "1.6" }),
        o.jsx("circle", { cx: "19", cy: "21", r: "1.6" }),
        o.jsx("path", {
          d: "M2 3h3l2.6 12.4a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 2-1.6L22 7H6",
        }),
      ],
    }),
  Sm = () =>
    o.jsx("svg", {
      className: "chev",
      width: "13",
      height: "13",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2.4",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      children: o.jsx("path", { d: "M6 9l6 6 6-6" }),
    }),
  Cm = () =>
    o.jsxs("svg", {
      className: "searchbox-icon",
      width: "17",
      height: "17",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      children: [
        o.jsx("circle", { cx: "11", cy: "11", r: "7" }),
        o.jsx("path", { d: "M21 21l-4.3-4.3" }),
      ],
    });
function Nm() {
  const { cartCount: e, user: t } = _n(),
    n = Kl(),
    [r, l] = w.useState(""),
    [i, s] = w.useState(!1),
    [a, u] = w.useState(!1),
    [c, m] = w.useState(!1),
    f = w.useRef(null),
    v = () => {
      s(!1), u(!1);
    },
    x = (j) => () => {
      clearTimeout(f.current), j(!0);
    },
    y = (j) => () => {
      f.current = setTimeout(() => j(!1), 140);
    },
    k = (j) => {
      j.preventDefault();
      const p = r.trim();
      n(p ? `/shop?q=${encodeURIComponent(p)}` : "/shop"), m(!1);
    };
  return o.jsxs("header", {
    className: "site-header",
    children: [
      o.jsx("div", {
        className: "topbar",
        children: o.jsxs("div", {
          className: "container topbar-inner",
          children: [
            o.jsxs(F, {
              to: "/",
              className: "logo",
              "aria-label": "فروشگاه کلاسیک",
              children: [
                o.jsx("span", { className: "logo-dark", children: "فروشگاه" }),
                o.jsx("span", { className: "logo-accent", children: "کلاسیک" }),
              ],
            }),
            o.jsxs("form", {
              className: "searchbox",
              onSubmit: k,
              role: "search",
              children: [
                o.jsx(Cm, {}),
                o.jsx("input", {
                  type: "search",
                  value: r,
                  onChange: (j) => l(j.target.value),
                  placeholder: "جستجوی محصول موردنظرت...",
                  "aria-label": "جستجوی محصول",
                }),
              ],
            }),
            o.jsxs("div", {
              className: "topbar-icons",
              children: [
                o.jsx(F, {
                  to: "/account",
                  className: "icon-btn",
                  "aria-label": "حساب کاربری من",
                  title: "حساب کاربری من",
                  children: t
                    ? o.jsx("span", {
                        className: "avatar",
                        children: t.name.trim()[0],
                      })
                    : o.jsx(jm, {}),
                }),
                o.jsxs(F, {
                  to: "/cart",
                  className: "icon-btn",
                  "aria-label": "سبد خرید",
                  title: "سبد خرید",
                  children: [
                    o.jsx(km, {}),
                    e > 0 &&
                      o.jsx("span", {
                        className: "cart-badge",
                        children: xe(e),
                      }),
                  ],
                }),
              ],
            }),
          ],
        }),
      }),
      o.jsx("nav", {
        className: "navbar",
        "aria-label": "منوی اصلی",
        children: o.jsxs("div", {
          className: "container navbar-inner",
          children: [
            o.jsx("button", {
              type: "button",
              className: "hamburger",
              onClick: () => m((j) => !j),
              "aria-label": "باز و بسته کردن منو",
              "aria-expanded": c,
              children: o.jsx("svg", {
                width: "22",
                height: "22",
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2.2",
                strokeLinecap: "round",
                children: c
                  ? o.jsx("path", { d: "M6 6l12 12M18 6L6 18" })
                  : o.jsx("path", { d: "M4 7h16M4 12h16M4 17h16" }),
              }),
            }),
            o.jsxs("div", {
              className: `nav-links ${c ? "open" : ""}`,
              children: [
                o.jsx(Ni, {
                  to: "/",
                  end: !0,
                  className: "nav-link",
                  onClick: () => m(!1),
                  children: "صفحه اصلی",
                }),
                o.jsxs("div", {
                  className: `nav-item has-dropdown ${i ? "open" : ""}`,
                  onMouseEnter: x(s),
                  onMouseLeave: y(s),
                  children: [
                    o.jsxs("button", {
                      type: "button",
                      className: "nav-link",
                      onClick: () => s((j) => !j),
                      "aria-expanded": i,
                      children: ["فروشگاه", o.jsx(Sm, {})],
                    }),
                    o.jsxs("div", {
                      className: "dropdown-menu",
                      children: [
                        o.jsx(F, {
                          className: "dropdown-item",
                          to: "/shop",
                          onClick: v,
                          children: "همه محصولات",
                        }),
                        kn.map((j) =>
                          o.jsx(
                            F,
                            {
                              className: "dropdown-item",
                              to: `/category/${j.slug}`,
                              onClick: v,
                              children: j.name,
                            },
                            j.slug
                          )
                        ),
                      ],
                    }),
                  ],
                }),
                o.jsx(Ni, {
                  to: "/account",
                  className: "nav-link",
                  onClick: () => m(!1),
                  children: "حساب کاربری من",
                }),
                o.jsx(Ni, {
                  to: "/checkout",
                  className: "nav-link",
                  onClick: () => m(!1),
                  children: "پرداخت",
                }),
                o.jsx(F, {
                  to: "/shop",
                  className: "btn btn-yellow nav-cta-mobile",
                  onClick: () => m(!1),
                  children: "دسته‌بندی محصولات",
                }),
              ],
            }),
            o.jsxs("div", {
              className: `nav-cta-wrap ${a ? "open" : ""}`,
              onMouseEnter: x(u),
              onMouseLeave: y(u),
              children: [
                o.jsx("button", {
                  type: "button",
                  className: "btn btn-yellow nav-cta",
                  onClick: () => u((j) => !j),
                  "aria-expanded": a,
                  children: "دسته‌بندی محصولات",
                }),
                o.jsx("div", {
                  className: "dropdown-menu dropdown-cats",
                  children: kn.map((j) =>
                    o.jsxs(
                      F,
                      {
                        className: "dropdown-item",
                        to: `/category/${j.slug}`,
                        onClick: v,
                        children: [
                          o.jsx("img", { src: Xe(j.image), alt: "" }),
                          j.name,
                        ],
                      },
                      j.slug
                    )
                  ),
                }),
              ],
            }),
          ],
        }),
      }),
    ],
  });
}
const Em = () =>
    o.jsx("svg", {
      width: "17",
      height: "17",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.9",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      children: o.jsx("path", {
        d: "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.4 2.1L8.1 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.6 2z",
      }),
    }),
  Pm = () =>
    o.jsxs("svg", {
      width: "17",
      height: "17",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.9",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      children: [
        o.jsx("rect", { x: "2", y: "4", width: "20", height: "16", rx: "2" }),
        o.jsx("path", { d: "M22 7l-10 6L2 7" }),
      ],
    }),
  _m = () =>
    o.jsxs("svg", {
      width: "17",
      height: "17",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.9",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      children: [
        o.jsx("path", { d: "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" }),
        o.jsx("circle", { cx: "12", cy: "10", r: "3" }),
      ],
    }),
  Lm = () =>
    o.jsxs("svg", {
      viewBox: "0 0 96 96",
      width: "88",
      height: "88",
      "aria-label": "نماد ساماندهی",
      children: [
        o.jsx("circle", { cx: "48", cy: "42", r: "36", fill: "#F7D97A" }),
        o.jsx("circle", {
          cx: "48",
          cy: "42",
          r: "30",
          fill: "none",
          stroke: "#C9A227",
          strokeWidth: "1.6",
          strokeDasharray: "3.5 3",
        }),
        o.jsx("text", {
          x: "48",
          y: "55",
          textAnchor: "middle",
          fontFamily: "Georgia, serif",
          fontSize: "34",
          fontStyle: "italic",
          fontWeight: "bold",
          fill: "#8A6D1A",
          children: "e",
        }),
        o.jsx("text", {
          x: "48",
          y: "92",
          textAnchor: "middle",
          fontFamily: "Vazirmatn, Tahoma, sans-serif",
          fontSize: "10",
          fill: "#6B5A22",
          children: "نماد ساماندهی",
        }),
      ],
    }),
  Rm = () =>
    o.jsxs("svg", {
      viewBox: "0 0 96 96",
      width: "88",
      height: "88",
      "aria-label": "نماد اعتماد الکترونیکی",
      children: [
        o.jsx("rect", {
          x: "14",
          y: "8",
          width: "68",
          height: "68",
          rx: "12",
          fill: "#1E88E5",
        }),
        o.jsx("path", {
          d: "M48 18l20 7v14c0 13-8.6 24.4-20 29-11.4-4.6-20-16-20-29V25z",
          fill: "#FFFFFF",
        }),
        o.jsx("path", {
          d: "M39 44l7 7 13-14",
          fill: "none",
          stroke: "#1E88E5",
          strokeWidth: "4.5",
          strokeLinecap: "round",
          strokeLinejoin: "round",
        }),
        o.jsx("text", {
          x: "48",
          y: "92",
          textAnchor: "middle",
          fontFamily: "Vazirmatn, Tahoma, sans-serif",
          fontSize: "10",
          fill: "#3B5B7E",
          children: "نماد اعتماد",
        }),
      ],
    });
function Mm() {
  return o.jsxs("footer", {
    className: "site-footer",
    id: "contact",
    children: [
      o.jsxs("div", {
        className: "container footer-grid",
        children: [
          o.jsxs("div", {
            className: "footer-col",
            children: [
              o.jsx("h4", { children: "تماس با ما" }),
              o.jsxs("ul", {
                className: "contact-list",
                children: [
                  o.jsxs("li", {
                    children: [
                      o.jsx(Em, {}),
                      o.jsxs("span", {
                        children: [
                          "شماره تماس: ",
                          o.jsx("bdi", {
                            dir: "ltr",
                            children: xe("09123452789"),
                          }),
                        ],
                      }),
                    ],
                  }),
                  o.jsxs("li", {
                    children: [
                      o.jsx(Pm, {}),
                      o.jsx("a", {
                        href: "mailto:info@mihanywp.com",
                        dir: "ltr",
                        children: "info@mihanywp.com",
                      }),
                    ],
                  }),
                  o.jsxs("li", {
                    children: [
                      o.jsx(_m, {}),
                      o.jsx("span", { children: "آدرس: شیراز، خیابان صفرشهر" }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          o.jsxs("div", {
            className: "footer-col",
            children: [
              o.jsx("h4", { children: "دسترسی سریع" }),
              o.jsxs("ul", {
                className: "quick-links",
                children: [
                  o.jsx("li", {
                    children: o.jsx(F, { to: "/shop", children: "محصولات" }),
                  }),
                  o.jsx("li", {
                    children: o.jsx(F, {
                      to: "/faq",
                      children: "سوالات متداول",
                    }),
                  }),
                  o.jsx("li", {
                    children: o.jsx(F, { to: "/blog", children: "مطالب" }),
                  }),
                  o.jsx("li", {
                    children: o.jsx("a", {
                      href: "#contact",
                      children: "ارتباط با ما",
                    }),
                  }),
                ],
              }),
            ],
          }),
          o.jsxs("div", {
            className: "footer-col",
            children: [
              o.jsx("h4", { children: "زمان‌بندی فروشگاه" }),
              o.jsxs("ul", {
                className: "hours",
                children: [
                  o.jsx("li", { children: "شنبه تا چهارشنبه: ۱۰ الی ۲۱" }),
                  o.jsx("li", { children: "پنجشنبه: ۱۰ الی ۱۷" }),
                  o.jsx("li", { children: "جمعه: تعطیل" }),
                ],
              }),
            ],
          }),
          o.jsxs("div", {
            className: "footer-col",
            children: [
              o.jsx("h4", { children: "نمادهای ما" }),
              o.jsxs("div", {
                className: "badges",
                children: [
                  o.jsx("a", {
                    href: "https://samandehi.ir",
                    target: "_blank",
                    rel: "noreferrer",
                    title: "ساماندهی",
                    children: o.jsx(Lm, {}),
                  }),
                  o.jsx("span", { children: o.jsx(Rm, {}) }),
                ],
              }),
            ],
          }),
        ],
      }),
      o.jsx("div", {
        className: "footer-bottom",
        children: o.jsx("p", {
          children: "کلیه حقوق سایت متعلق به فروشگاه کلاسیک می باشد.",
        }),
      }),
    ],
  });
}
function zm() {
  const { toasts: e, dismissToast: t } = _n();
  return e.length
    ? o.jsx("div", {
        className: "toasts",
        role: "status",
        "aria-live": "polite",
        children: e.map((n) =>
          o.jsxs(
            "div",
            {
              className: `toast ${n.type}`,
              onClick: () => t(n.id),
              children: [
                n.type === "error"
                  ? o.jsxs("svg", {
                      width: "16",
                      height: "16",
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      strokeWidth: "2.4",
                      strokeLinecap: "round",
                      children: [
                        o.jsx("path", { d: "M12 8v5" }),
                        o.jsx("circle", {
                          cx: "12",
                          cy: "16.5",
                          r: "0.6",
                          fill: "currentColor",
                        }),
                        o.jsx("path", {
                          d: "M10.3 3.9L2.7 17a2 2 0 0 0 1.7 3h15.2a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z",
                        }),
                      ],
                    })
                  : o.jsx("svg", {
                      width: "16",
                      height: "16",
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      strokeWidth: "2.6",
                      strokeLinecap: "round",
                      strokeLinejoin: "round",
                      children: o.jsx("path", { d: "M20 6L9 17l-5-5" }),
                    }),
                o.jsx("span", { children: n.message }),
              ],
            },
            n.id
          )
        ),
      })
    : null;
}
function Tm() {
  return o.jsxs("div", {
    className: "app-shell",
    children: [
      o.jsx(Nm, {}),
      o.jsx("main", { className: "app-main", children: o.jsx(Kh, {}) }),
      o.jsx(Mm, {}),
      o.jsx(zm, {}),
    ],
  });
}
const Fm = () =>
  o.jsxs("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    children: [
      o.jsx("circle", { cx: "9", cy: "21", r: "1.6" }),
      o.jsx("circle", { cx: "19", cy: "21", r: "1.6" }),
      o.jsx("path", {
        d: "M2 3h3l2.6 12.4a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 2-1.6L22 7H6",
      }),
    ],
  });
function Om() {
  const [e, t] = w.useState(0),
    n = w.useCallback(() => t((l) => (l + 1) % In.length), []),
    r = w.useCallback(() => t((l) => (l - 1 + In.length) % In.length), []);
  return (
    w.useEffect(() => {
      const l = setInterval(n, 6e3);
      return () => clearInterval(l);
    }, [n]),
    o.jsx("section", {
      className: "hero container",
      children: o.jsxs("div", {
        className: "hero-slider",
        "aria-roledescription": "carousel",
        "aria-label": "تخفیف‌های ویژه",
        children: [
          In.map((l, i) =>
            o.jsxs(
              "div",
              {
                className: `hero-slide ${i === e ? "is-active" : ""}`,
                "aria-hidden": i !== e,
                children: [
                  o.jsx("img", { src: Xe(l.image), alt: l.title }),
                  o.jsxs("div", {
                    className: "hero-text",
                    children: [
                      o.jsx(i === 0 ? "h1" : "h2", {
                        className: "hero-title",
                        children: l.title,
                      }),
                      o.jsx("p", {
                        className: "hero-sub",
                        children: l.subtitle,
                      }),
                      l.cta &&
                        o.jsxs(F, {
                          to: l.to,
                          className: "btn btn-white btn-sm",
                          children: [l.cta, o.jsx(Fm, {})],
                        }),
                    ],
                  }),
                ],
              },
              l.id
            )
          ),
          o.jsxs("div", {
            className: "hero-arrows",
            children: [
              o.jsx("button", {
                type: "button",
                className: "hero-arrow",
                onClick: r,
                "aria-label": "اسلاید قبلی",
                children: o.jsx("svg", {
                  width: "16",
                  height: "16",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "2.6",
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                  children: o.jsx("path", { d: "M9 5l7 7-7 7" }),
                }),
              }),
              o.jsx("button", {
                type: "button",
                className: "hero-arrow",
                onClick: n,
                "aria-label": "اسلاید بعدی",
                children: o.jsx("svg", {
                  width: "16",
                  height: "16",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "2.6",
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                  children: o.jsx("path", { d: "M15 5l-7 7 7 7" }),
                }),
              }),
            ],
          }),
          o.jsx("div", {
            className: "hero-dots",
            children: In.map((l, i) =>
              o.jsx(
                "button",
                {
                  type: "button",
                  className: `hero-dot ${i === e ? "is-active" : ""}`,
                  onClick: () => t(i),
                  "aria-label": `اسلاید ${i + 1}`,
                },
                l.id
              )
            ),
          }),
        ],
      }),
    })
  );
}
const Xt = (e, t) =>
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"><rect width="300" height="300" fill="#F3F5F8"/><ellipse cx="150" cy="252" rx="90" ry="9" fill="#1A1A2E" opacity="0.06"/><g fill="none" stroke="${t}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round">${e}</g></svg>`
    ),
  Ka = {
    mobile: Xt(
      '<rect x="112" y="60" width="76" height="150" rx="14"/><line x1="138" y1="186" x2="162" y2="186"/>',
      "#FFC107"
    ),
    laptop: Xt(
      '<rect x="70" y="80" width="160" height="104" rx="8"/><path d="M50 200h200l-14-16H64z"/>',
      "#1E88E5"
    ),
    watch: Xt(
      '<rect x="110" y="90" width="80" height="100" rx="24"/><path d="M124 90l6-34h40l6 34M124 210l6 34h40l6-34"/>',
      "#2196F3"
    ),
    tablet: Xt(
      '<rect x="80" y="55" width="140" height="190" rx="12"/><circle cx="150" cy="226" r="6"/>',
      "#FF7043"
    ),
    car: Xt(
      '<path d="M60 172l14-44c4-12 14-20 27-20h78c13 0 23 8 27 20l14 44v32c0 8-6 14-14 14h-8c-8 0-14-6-14-14h-74c0 8-6 14-14 14h-8c-8 0-14-6-14-14zM92 172h116"/>',
      "#8E24AA"
    ),
    home: Xt(
      '<rect x="80" y="70" width="140" height="150" rx="10"/><line x1="100" y1="122" x2="200" y2="122"/><circle cx="112" cy="98" r="6"/>',
      "#4CAF50"
    ),
  };
function Ns({
  src: e,
  alt: t = "",
  className: n = "",
  kind: r = "home",
  hue: l = 0,
}) {
  const [i, s] = w.useState(!1),
    a = e && e.startsWith("data:") ? e : Xe(e);
  return i
    ? o.jsx("img", { className: n, src: Ka[r] || Ka.home, alt: t })
    : o.jsx("img", {
        className: n,
        src: a,
        alt: t,
        loading: "lazy",
        style: l ? { filter: `hue-rotate(${l}deg)` } : void 0,
        onError: () => s(!0),
      });
}
function Xl({ product: e }) {
  return o.jsxs("article", {
    className: "product-card",
    children: [
      o.jsx(F, {
        to: `/product/${e.id}`,
        className: "product-media",
        "aria-label": e.name,
        children: o.jsx(Ns, {
          src: e.image,
          alt: e.name,
          kind: e.category,
          hue: e.hue,
        }),
      }),
      o.jsx(F, {
        to: `/product/${e.id}`,
        className: "product-name",
        children: e.name,
      }),
      o.jsxs("div", {
        className: "product-price-box",
        children: [
          e.oldPrice
            ? o.jsx("span", {
                className: "price-old",
                children: Se(e.oldPrice),
              })
            : null,
          o.jsx("span", { className: "price", children: Se(e.price) }),
        ],
      }),
    ],
  });
}
function Ei({ category: e, items: t }) {
  const n = w.useRef(null),
    r = (l) => {
      var i;
      return (i = n.current) == null
        ? void 0
        : i.scrollBy({ left: l * 250, behavior: "smooth" });
    };
  return o.jsxs("section", {
    className: "carousel-section container",
    "aria-label": e.name,
    children: [
      o.jsxs("div", {
        className: "carousel-inner",
        children: [
          o.jsx("div", {
            className: "carousel-products",
            ref: n,
            children: t.map((l) => o.jsx(Xl, { product: l }, l.id)),
          }),
          o.jsxs("aside", {
            className: "carousel-side",
            style: { background: e.color },
            children: [
              o.jsx("img", {
                className: "carousel-side-img",
                src: Xe(e.image),
                alt: e.name,
              }),
              o.jsx("h3", { children: e.name }),
              o.jsx(F, {
                to: `/category/${e.slug}`,
                className: "btn-ghost",
                children: "همه محصولات",
              }),
            ],
          }),
        ],
      }),
      o.jsx("button", {
        type: "button",
        className: "carousel-arrow carousel-arrow-next",
        onClick: () => r(-1),
        "aria-label": "محصولات بعدی",
        children: o.jsx("svg", {
          width: "16",
          height: "16",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: "2.6",
          strokeLinecap: "round",
          strokeLinejoin: "round",
          children: o.jsx("path", { d: "M15 5l-7 7 7 7" }),
        }),
      }),
      o.jsx("button", {
        type: "button",
        className: "carousel-arrow carousel-arrow-prev",
        onClick: () => r(1),
        "aria-label": "محصولات قبلی",
        children: o.jsx("svg", {
          width: "16",
          height: "16",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: "2.6",
          strokeLinecap: "round",
          strokeLinejoin: "round",
          children: o.jsx("path", { d: "M9 5l7 7-7 7" }),
        }),
      }),
    ],
  });
}
function Ga({
  image: e,
  title: t,
  subtitle: n,
  cta: r,
  to: l,
  className: i = "",
}) {
  return o.jsxs("div", {
    className: `promo ${i}`,
    children: [
      o.jsx("img", { src: Xe(e), alt: t }),
      o.jsxs("div", {
        className: "promo-text",
        children: [
          o.jsx("h3", { children: t }),
          o.jsx("p", { children: n }),
          r &&
            o.jsxs(F, {
              to: l,
              className: "btn btn-white btn-sm",
              children: [
                r,
                o.jsxs("svg", {
                  width: "15",
                  height: "15",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "2",
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                  children: [
                    o.jsx("circle", { cx: "9", cy: "21", r: "1.6" }),
                    o.jsx("circle", { cx: "19", cy: "21", r: "1.6" }),
                    o.jsx("path", {
                      d: "M2 3h3l2.6 12.4a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 2-1.6L22 7H6",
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
const Dm = {
  apple: o.jsx("svg", {
    viewBox: "0 0 24 24",
    width: "46",
    height: "46",
    fill: "currentColor",
    "aria-hidden": "true",
    children: o.jsx("path", {
      d: "M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701",
    }),
  }),
  nike: o.jsxs("svg", {
    viewBox: "0 0 24 24",
    width: "54",
    height: "54",
    fill: "currentColor",
    "aria-hidden": "true",
    children: [
      o.jsx("path", {
        d: "M23.5 6.4L3.2 14.9c-1.3.5-2.4-.8-1.8-2L5.6.9c.5-1.2 2.2-1 2.6.3l1.7 6.1 13.6-3.6c-.9 1.1-1.9 2.2-3 3.2",
        transform: "translate(0 1.5) scale(0.95)",
      }),
      o.jsx("path", {
        d: "M2 17.4c5.4-.3 13.6-4.2 20-9.4-3.2 7.4-10.2 12.9-15.4 12.9-1.7 0-3.3-.8-4.6-3.5z",
      }),
    ],
  }),
  skechers: o.jsx("svg", {
    viewBox: "0 0 130 30",
    width: "104",
    height: "30",
    "aria-hidden": "true",
    children: o.jsx("text", {
      x: "0",
      y: "23",
      fontFamily: "'Arial Black', Arial, sans-serif",
      fontSize: "21",
      fontStyle: "italic",
      fontWeight: "900",
      fill: "currentColor",
      letterSpacing: "1",
      children: "SKECHERS",
    }),
  }),
};
function Im() {
  return o.jsx("section", {
    className: "brands container",
    "aria-label": "برندهای فروشگاه",
    children: mm.map((e) =>
      o.jsxs(
        "div",
        {
          className: "brand",
          children: [
            o.jsx("span", { className: "brand-logo", children: Dm[e.logo] }),
            o.jsxs("span", {
              className: "brand-text",
              children: [
                o.jsx("strong", { children: e.name }),
                o.jsx("em", { children: e.tagline }),
              ],
            }),
          ],
        },
        e.id
      )
    ),
  });
}
function Ed({ post: e }) {
  return o.jsxs(F, {
    to: `/blog/${e.id}`,
    className: "blog-card",
    children: [
      o.jsx("img", { src: Xe(e.image), alt: e.title, loading: "lazy" }),
      o.jsx("span", { className: "blog-card-grad", "aria-hidden": "true" }),
      o.jsx("h3", { children: e.title }),
    ],
  });
}
function Am() {
  const e = hm.map((n) => At.find((r) => r.id === n)).filter(Boolean),
    t = Object.fromEntries(kn.map((n) => [n.slug, n]));
  return o.jsxs(o.Fragment, {
    children: [
      o.jsx(Om, {}),
      o.jsx("section", {
        className: "container",
        "aria-label": "دسته‌بندی محصولات",
        children: o.jsx("div", {
          className: "categories",
          children: kn.map((n) =>
            o.jsxs(
              F,
              {
                className: "category-card",
                to: `/category/${n.slug}`,
                children: [
                  o.jsx("img", {
                    src: Xe(n.image),
                    alt: n.name,
                    loading: "lazy",
                  }),
                  o.jsx("h4", { children: n.name }),
                ],
              },
              n.slug
            )
          ),
        }),
      }),
      o.jsxs("section", {
        className: "deals container",
        "aria-label": "جشنواره شگفت‌انگیز",
        children: [
          o.jsxs("div", {
            className: "deals-head",
            children: [
              o.jsxs("div", {
                children: [
                  o.jsx("h2", {
                    className: "deals-title",
                    children: "جشنواره شگفت‌انگیز",
                  }),
                  o.jsx("span", {
                    className: "deals-date",
                    children: "تاریخ: ۲۸/۰۴/۱۴۰۲",
                  }),
                ],
              }),
              o.jsx(F, {
                to: "/shop",
                className: "deals-link",
                children: "به تمام محصولات!",
              }),
            ],
          }),
          o.jsx("div", {
            className: "deals-grid",
            children: e.map((n) => o.jsx(Xl, { product: n }, n.id)),
          }),
        ],
      }),
      o.jsxs("div", {
        className: "promos container",
        children: [
          o.jsx(Ga, {
            image: "promo-ps5.jpg",
            title: "رقیب برات نمی‌مانه",
            subtitle: "لوازم گیمنگ اورجینال",
            cta: "خرید",
            to: "/shop",
          }),
          o.jsx(Ga, {
            image: "promo-tv.jpg",
            title: "تصویر سینمایی در خانه",
            subtitle: "تلویزیون و ساندبار",
            cta: "خرید",
            to: "/category/home",
          }),
        ],
      }),
      o.jsx(Ei, { category: t.mobile, items: el("mobile") }),
      o.jsx("section", {
        className: "pink-banner container",
        children: o.jsxs("div", {
          className: "pink-inner",
          children: [
            o.jsxs("div", {
              className: "pink-text",
              children: [
                o.jsx("h2", { children: "خرید انواع لپ‌تاپ در امروز" }),
                o.jsxs(F, {
                  to: "/category/laptop",
                  className: "btn btn-pink",
                  children: [
                    "خرید کنید",
                    o.jsxs("svg", {
                      width: "15",
                      height: "15",
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      strokeWidth: "2.2",
                      strokeLinecap: "round",
                      strokeLinejoin: "round",
                      children: [
                        o.jsx("path", { d: "M19 12H5" }),
                        o.jsx("path", { d: "M12 19l-7-7 7-7" }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            o.jsx("img", {
              src: Xe("cat-laptop.jpg"),
              alt: "لپ‌تاپ",
              loading: "lazy",
            }),
          ],
        }),
      }),
      o.jsx(Ei, { category: t.laptop, items: el("laptop") }),
      o.jsx(Ei, { category: t.home, items: el("home") }),
      o.jsx(Im, {}),
      o.jsxs("section", {
        className: "blog-section container",
        children: [
          o.jsxs("div", {
            className: "blog-head",
            children: [
              o.jsx("h2", { children: "آخرین مقالات بلاگ" }),
              o.jsx("p", {
                children: "می‌توانید آخرین پست‌های ما را اینجا بخوانید.",
              }),
            ],
          }),
          o.jsx("div", {
            className: "blog-grid",
            children: Pl.map((n) => o.jsx(Ed, { post: n }, n.id)),
          }),
        ],
      }),
    ],
  });
}
function Bm({ page: e, pages: t, onChange: n }) {
  if (t <= 1) return null;
  const r = Array.from({ length: t }, (l, i) => i + 1);
  return o.jsxs("nav", {
    className: "pagination",
    "aria-label": "صفحه‌بندی",
    children: [
      o.jsx("button", {
        type: "button",
        className: "page-btn nav",
        onClick: () => n(Math.max(1, e - 1)),
        disabled: e === 1,
        "aria-label": "صفحه قبل",
        children: o.jsx("svg", {
          width: "15",
          height: "15",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: "2.6",
          strokeLinecap: "round",
          strokeLinejoin: "round",
          children: o.jsx("path", { d: "M9 5l7 7-7 7" }),
        }),
      }),
      r.map((l) =>
        o.jsx(
          "button",
          {
            type: "button",
            className: `page-btn ${l === e ? "active" : ""}`,
            onClick: () => n(l),
            children: xe(l),
          },
          l
        )
      ),
      o.jsx("button", {
        type: "button",
        className: "page-btn nav",
        onClick: () => n(Math.min(t, e + 1)),
        disabled: e === t,
        "aria-label": "صفحه بعد",
        children: o.jsx("svg", {
          width: "15",
          height: "15",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: "2.6",
          strokeLinecap: "round",
          strokeLinejoin: "round",
          children: o.jsx("path", { d: "M15 5l-7 7 7 7" }),
        }),
      }),
    ],
  });
}
const Pi = 8;
function Xa() {
  const [e, t] = am(),
    n = e.get("q") || "",
    r = e.get("cat") || e.get("slug") || "",
    l = e.get("sort") || "",
    i = Math.max(1, parseInt(e.get("page") || "1", 10) || 1),
    s = (y, k) => {
      const j = new URLSearchParams(e);
      k ? j.set(y, k) : j.delete(y),
        y !== "page" && j.delete("page"),
        t(j, { replace: !0 });
    },
    a = w.useMemo(() => {
      let y = [...At];
      r && (y = y.filter((j) => j.category === r));
      const k = n.trim();
      switch (
        (k && (y = y.filter((j) => j.name.includes(k) || j.desc.includes(k))),
        l)
      ) {
        case "price-asc":
          y.sort((j, p) => j.price - p.price);
          break;
        case "price-desc":
          y.sort((j, p) => p.price - j.price);
          break;
        case "name":
          y.sort((j, p) => j.name.localeCompare(p.name, "fa"));
          break;
      }
      return y;
    }, [r, n, l]),
    u = Math.max(1, Math.ceil(a.length / Pi)),
    c = Math.min(i, u),
    m = a.slice((c - 1) * Pi, c * Pi),
    f = Cd(r),
    v = n.trim() ? `نتایج جستجو برای «${n.trim()}»` : f ? f.name : "فروشگاه",
    x = n.trim() ? `?q=${encodeURIComponent(n.trim())}` : "";
  return o.jsxs("div", {
    className: "container",
    children: [
      o.jsxs("nav", {
        className: "breadcrumb",
        "aria-label": "مسیر صفحه",
        children: [
          o.jsx(F, { to: "/", children: "خانه" }),
          o.jsx("span", { children: "‹" }),
          o.jsx("span", { children: v }),
        ],
      }),
      o.jsx("h1", { className: "page-title", children: v }),
      o.jsxs("div", {
        className: "shop-toolbar",
        children: [
          o.jsxs("div", {
            className: "chips",
            role: "tablist",
            "aria-label": "فیلتر دسته‌بندی",
            children: [
              o.jsx(F, {
                to: `/shop${x}`,
                className: `chip ${r ? "" : "active"}`,
                children: "همه",
              }),
              kn.map((y) =>
                o.jsx(
                  F,
                  {
                    to: `/category/${y.slug}${x}`,
                    className: `chip ${r === y.slug ? "active" : ""}`,
                    children: y.name,
                  },
                  y.slug
                )
              ),
            ],
          }),
          o.jsxs("div", {
            className: "sort-wrap",
            children: [
              o.jsxs("span", {
                className: "shop-count",
                children: [xe(a.length), " محصول"],
              }),
              o.jsxs("select", {
                className: "sort-select",
                value: l,
                onChange: (y) => s("sort", y.target.value),
                "aria-label": "مرتب‌سازی محصولات",
                children: [
                  o.jsx("option", { value: "", children: "جدیدترین" }),
                  o.jsx("option", {
                    value: "price-asc",
                    children: "ارزان‌ترین",
                  }),
                  o.jsx("option", {
                    value: "price-desc",
                    children: "گران‌ترین",
                  }),
                  o.jsx("option", { value: "name", children: "نام (الفبا)" }),
                ],
              }),
            ],
          }),
        ],
      }),
      o.jsx("div", {
        className: "shop-grid",
        children: m.length
          ? m.map((y) => o.jsx(Xl, { product: y }, y.id))
          : o.jsxs("div", {
              className: "empty-state",
              children: [
                o.jsxs("svg", {
                  width: "56",
                  height: "56",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "1.4",
                  strokeLinecap: "round",
                  children: [
                    o.jsx("circle", { cx: "11", cy: "11", r: "7" }),
                    o.jsx("path", { d: "M21 21l-4.3-4.3M8.5 11h5" }),
                  ],
                }),
                o.jsx("h3", { children: "محصولی یافت نشد" }),
                o.jsx("p", {
                  children:
                    "عبارت دیگری را جستجو کنید یا فیلترها را تغییر دهید.",
                }),
                o.jsx(F, {
                  to: "/shop",
                  className: "btn btn-yellow",
                  children: "نمایش همه محصولات",
                }),
              ],
            }),
      }),
      o.jsx(Bm, {
        page: c,
        pages: u,
        onChange: (y) => s("page", y === 1 ? "" : String(y)),
      }),
    ],
  });
}
function Es() {
  return o.jsxs("div", {
    className: "notfound",
    children: [
      o.jsx("div", { className: "code", children: "۴۰۴" }),
      o.jsx("h2", { children: "صفحه‌ای که دنبال می‌کنید یافت نشد" }),
      o.jsx("p", {
        children:
          "ممکن است آدرس اشتباه وارد شده باشد یا صفحه جابه‌جا شده باشد.",
      }),
      o.jsx(F, {
        to: "/",
        className: "btn btn-yellow",
        children: "بازگشت به صفحه اصلی",
      }),
    ],
  });
}
function $m() {
  const { id: e } = yd(),
    t = Ss(e),
    { addToCart: n } = _n(),
    r = Kl(),
    [l, i] = w.useState(1);
  if (!t) return o.jsx(Es, {});
  const s = Cd(t.category),
    a = el(t.category)
      .filter((m) => m.id !== t.id)
      .slice(0, 4),
    u = t.oldPrice ? Math.round((1 - t.price / t.oldPrice) * 100) : 0,
    c = () => {
      n(t.id, l), r("/checkout");
    };
  return o.jsxs("div", {
    className: "container",
    children: [
      o.jsxs("nav", {
        className: "breadcrumb",
        "aria-label": "مسیر صفحه",
        children: [
          o.jsx(F, { to: "/", children: "خانه" }),
          o.jsx("span", { children: "‹" }),
          o.jsx(F, { to: `/category/${s.slug}`, children: s.name }),
          o.jsx("span", { children: "‹" }),
          o.jsx("span", { children: t.name }),
        ],
      }),
      o.jsxs("div", {
        className: "product-layout",
        children: [
          o.jsx("div", {
            className: "product-photo",
            children: o.jsx(Ns, {
              src: t.image,
              alt: t.name,
              kind: t.category,
              hue: t.hue,
            }),
          }),
          o.jsxs("div", {
            className: "product-info",
            children: [
              o.jsx("h1", { children: t.name }),
              o.jsxs("div", {
                className: "product-price-line",
                children: [
                  o.jsx("span", {
                    className: "product-price",
                    children: Se(t.price),
                  }),
                  t.oldPrice &&
                    o.jsxs(o.Fragment, {
                      children: [
                        o.jsx("span", {
                          className: "product-price-old",
                          children: Se(t.oldPrice),
                        }),
                        o.jsxs("span", {
                          className: "discount-badge",
                          children: [xe(u), "٪"],
                        }),
                      ],
                    }),
                ],
              }),
              o.jsx("p", { className: "product-desc", children: t.desc }),
              o.jsx("dl", {
                className: "specs",
                children: Object.entries(t.specs).map(([m, f]) =>
                  o.jsxs(
                    "div",
                    {
                      className: "specs-row",
                      children: [
                        o.jsx("dt", { children: m }),
                        o.jsx("dd", { children: f }),
                      ],
                    },
                    m
                  )
                ),
              }),
              o.jsxs("div", {
                className: "buy-row",
                children: [
                  o.jsxs("div", {
                    className: "qty",
                    "aria-label": "تعداد",
                    children: [
                      o.jsx("button", {
                        type: "button",
                        onClick: () => i((m) => Math.max(1, m - 1)),
                        "aria-label": "کاهش تعداد",
                        children: "−",
                      }),
                      o.jsx("span", { children: xe(l) }),
                      o.jsx("button", {
                        type: "button",
                        onClick: () => i((m) => m + 1),
                        "aria-label": "افزایش تعداد",
                        children: "+",
                      }),
                    ],
                  }),
                  o.jsx("button", {
                    type: "button",
                    className: "btn btn-yellow",
                    onClick: () => n(t.id, l),
                    children: "افزودن به سبد خرید",
                  }),
                  o.jsx("button", {
                    type: "button",
                    className: "btn btn-dark",
                    onClick: c,
                    children: "خرید فوری",
                  }),
                ],
              }),
              o.jsxs("div", {
                className: "product-meta",
                children: [
                  o.jsx("span", { children: "✔ اورجینال با ضمانت اصالت کالا" }),
                  o.jsx("span", { children: "✔ ارسال رایگان به سراسر کشور" }),
                  o.jsx("span", { children: "✔ ۷ روز ضمانت بازگشت" }),
                ],
              }),
            ],
          }),
        ],
      }),
      a.length > 0 &&
        o.jsxs("section", {
          className: "related",
          "aria-label": "محصولات مرتبط",
          children: [
            o.jsx("h2", { children: "محصولات مرتبط" }),
            o.jsx("div", {
              className: "related-grid",
              children: a.map((m) => o.jsx(Xl, { product: m }, m.id)),
            }),
          ],
        }),
    ],
  });
}
function Um() {
  const {
    cart: e,
    setQty: t,
    removeFromCart: n,
    cartTotal: r,
    cartCount: l,
  } = _n();
  return e.length
    ? o.jsxs("div", {
        className: "container",
        children: [
          o.jsxs("h1", {
            className: "page-title",
            children: ["سبد خرید (", xe(l), " کالا)"],
          }),
          o.jsxs("div", {
            className: "cart-layout",
            children: [
              o.jsx("div", {
                className: "cart-table",
                children: o.jsxs("table", {
                  children: [
                    o.jsx("thead", {
                      children: o.jsxs("tr", {
                        children: [
                          o.jsx("th", { children: "محصول" }),
                          o.jsx("th", { children: "قیمت" }),
                          o.jsx("th", { children: "تعداد" }),
                          o.jsx("th", { children: "جمع" }),
                          o.jsx("th", { "aria-label": "حذف" }),
                        ],
                      }),
                    }),
                    o.jsx("tbody", {
                      children: e.map((i) => {
                        const s = Ss(i.id);
                        return s
                          ? o.jsxs(
                              "tr",
                              {
                                children: [
                                  o.jsx("td", {
                                    children: o.jsxs("div", {
                                      className: "cart-item",
                                      children: [
                                        o.jsx(Ns, {
                                          src: s.image,
                                          alt: "",
                                          className: "cart-item-img",
                                          kind: s.category,
                                          hue: s.hue,
                                        }),
                                        o.jsx(F, {
                                          to: `/product/${s.id}`,
                                          className: "cart-item-name",
                                          children: s.name,
                                        }),
                                      ],
                                    }),
                                  }),
                                  o.jsx("td", { children: Se(s.price) }),
                                  o.jsx("td", {
                                    children: o.jsxs("div", {
                                      className: "qty qty-sm",
                                      "aria-label": "تعداد",
                                      children: [
                                        o.jsx("button", {
                                          type: "button",
                                          onClick: () => t(i.id, i.qty - 1),
                                          "aria-label": "کاهش",
                                          children: "−",
                                        }),
                                        o.jsx("span", { children: xe(i.qty) }),
                                        o.jsx("button", {
                                          type: "button",
                                          onClick: () => t(i.id, i.qty + 1),
                                          "aria-label": "افزایش",
                                          children: "+",
                                        }),
                                      ],
                                    }),
                                  }),
                                  o.jsx("td", {
                                    children: o.jsx("b", {
                                      children: Se(s.price * i.qty),
                                    }),
                                  }),
                                  o.jsx("td", {
                                    children: o.jsx("button", {
                                      type: "button",
                                      className: "cart-remove",
                                      onClick: () => n(i.id),
                                      "aria-label": "حذف از سبد",
                                      children: "×",
                                    }),
                                  }),
                                ],
                              },
                              i.id
                            )
                          : null;
                      }),
                    }),
                  ],
                }),
              }),
              o.jsxs("aside", {
                className: "summary",
                "aria-label": "خلاصه سبد خرید",
                children: [
                  o.jsx("h3", { children: "خلاصه سبد خرید" }),
                  o.jsxs("div", {
                    className: "summary-row",
                    children: [
                      o.jsx("span", { children: "تعداد اقلام" }),
                      o.jsxs("b", { children: [xe(l), " عدد"] }),
                    ],
                  }),
                  o.jsxs("div", {
                    className: "summary-row",
                    children: [
                      o.jsx("span", { children: "جمع کالاها" }),
                      o.jsx("b", { children: Se(r) }),
                    ],
                  }),
                  o.jsxs("div", {
                    className: "summary-row",
                    children: [
                      o.jsx("span", { children: "هزینه ارسال" }),
                      o.jsx("span", { className: "free", children: "رایگان" }),
                    ],
                  }),
                  o.jsxs("div", {
                    className: "summary-total",
                    children: [
                      o.jsx("span", { children: "مبلغ قابل پرداخت" }),
                      o.jsx("span", { children: Se(r) }),
                    ],
                  }),
                  o.jsx(F, {
                    to: "/checkout",
                    className: "btn btn-yellow btn-block",
                    children: "ادامه و پرداخت",
                  }),
                  o.jsx(F, {
                    to: "/shop",
                    className: "btn btn-dark btn-block",
                    style: { marginTop: 10 },
                    children: "ادامه خرید",
                  }),
                ],
              }),
            ],
          }),
        ],
      })
    : o.jsxs("div", {
        className: "container",
        children: [
          o.jsx("h1", { className: "page-title", children: "سبد خرید" }),
          o.jsxs("div", {
            className: "empty-state",
            style: { padding: "80px 20px" },
            children: [
              o.jsxs("svg", {
                width: "58",
                height: "58",
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "1.3",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                children: [
                  o.jsx("circle", { cx: "9", cy: "21", r: "1.6" }),
                  o.jsx("circle", { cx: "19", cy: "21", r: "1.6" }),
                  o.jsx("path", {
                    d: "M2 3h3l2.6 12.4a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 2-1.6L22 7H6",
                  }),
                ],
              }),
              o.jsx("h3", { children: "سبد خرید شما خالی است" }),
              o.jsx("p", {
                children: "محصولات موردعلاقه‌تان را به سبد اضافه کنید.",
              }),
              o.jsx(F, {
                to: "/shop",
                className: "btn btn-yellow",
                children: "مشاهده محصولات",
              }),
            ],
          }),
        ],
      });
}
const Wm = { name: "", phone: "", email: "", city: "", address: "", note: "" },
  Vm = { number: "", holder: "", expiry: "", cvv: "" };
function Hm() {
  const { cart: e, cartTotal: t, placeOrder: n } = _n(),
    [r, l] = w.useState("form"),
    [i, s] = w.useState(null),
    [a, u] = w.useState(Wm),
    [c, m] = w.useState(Vm),
    [f, v] = w.useState({}),
    x = (g) =>
      g
        .replace(/\D/g, "")
        .slice(0, 16)
        .replace(/(\d{4})(?=\d)/g, "$1 "),
    y = (g) => {
      const C = g.replace(/\D/g, "").slice(0, 4);
      return C.length > 2 ? `${C.slice(0, 2)}/${C.slice(2)}` : C;
    },
    k = () => {
      const g = {};
      return (
        a.name.trim() || (g.name = "نام و نام خانوادگی الزامی است"),
        /^09\d{9}$/.test(a.phone.replace(/\s/g, "")) ||
          (g.phone = "شماره موبایل معتبر نیست (مثلاً 09121234567)"),
        a.city.trim() || (g.city = "شهر الزامی است"),
        a.address.trim() || (g.address = "آدرس کامل الزامی است"),
        v(g),
        !Object.keys(g).length
      );
    },
    j = () => {
      const g = {};
      return (
        c.number.replace(/\s/g, "").length !== 16 &&
          (g.number = "شماره کارت باید ۱۶ رقم باشد"),
        c.holder.trim() || (g.holder = "نام دارنده کارت الزامی است"),
        /^\d{2}\/\d{2}$/.test(c.expiry) ||
          (g.expiry = "تاریخ انقضا را به شکل MM/YY وارد کنید"),
        /^\d{3,4}$/.test(c.cvv) || (g.cvv = "CVV2 نامعتبر است"),
        v(g),
        !Object.keys(g).length
      );
    },
    p = (g) => {
      g.preventDefault(), k() && l("pay");
    },
    d = (g) => {
      g.preventDefault(),
        j() &&
          (l("processing"),
          setTimeout(() => {
            const C = n({ ...a, last4: c.number.replace(/\s/g, "").slice(-4) });
            s(C), l("done");
          }, 1500));
    };
  if (r === "done" && i)
    return o.jsx("div", {
      className: "container",
      children: o.jsxs("div", {
        className: "panel success-box",
        style: { marginTop: 30 },
        children: [
          o.jsx("div", {
            className: "success-icon",
            children: o.jsx("svg", {
              width: "36",
              height: "36",
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              strokeWidth: "2.6",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              children: o.jsx("path", { d: "M20 6L9 17l-5-5" }),
            }),
          }),
          o.jsx("h2", { children: "پرداخت با موفقیت انجام شد" }),
          o.jsxs("p", {
            children: [
              "سفارش شما با کد ",
              o.jsx("bdi", { dir: "ltr", children: i.id }),
              " ثبت و به واحد ارسال ارجاع شد. رسید از طریق پیامک برای شما ارسال می‌شود.",
            ],
          }),
          o.jsx("div", { className: "order-id", children: i.id }),
          o.jsxs("p", {
            style: { marginBottom: 22 },
            children: ["مبلغ پرداختی: ", Se(i.total), " — تاریخ: ", Cs(i.date)],
          }),
          o.jsx(F, {
            to: "/shop",
            className: "btn btn-yellow",
            children: "بازگشت به فروشگاه",
          }),
        ],
      }),
    });
  if (!e.length)
    return o.jsxs("div", {
      className: "container",
      children: [
        o.jsx("h1", { className: "page-title", children: "پرداخت" }),
        o.jsxs("div", {
          className: "empty-state",
          style: { padding: "80px 20px" },
          children: [
            o.jsxs("svg", {
              width: "58",
              height: "58",
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              strokeWidth: "1.3",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              children: [
                o.jsx("circle", { cx: "9", cy: "21", r: "1.6" }),
                o.jsx("circle", { cx: "19", cy: "21", r: "1.6" }),
                o.jsx("path", {
                  d: "M2 3h3l2.6 12.4a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 2-1.6L22 7H6",
                }),
              ],
            }),
            o.jsx("h3", { children: "ابتدا محصولی به سبد خرید اضافه کنید" }),
            o.jsx("p", {
              children: "برای پرداخت باید حداقل یک کالا در سبد خرید شما باشد.",
            }),
            o.jsx(F, {
              to: "/shop",
              className: "btn btn-yellow",
              children: "مشاهده محصولات",
            }),
          ],
        }),
      ],
    });
  const h = o.jsxs("aside", {
    className: "summary",
    "aria-label": "خلاصه سفارش",
    style: { position: "static" },
    children: [
      o.jsx("h3", { children: "سفارش شما" }),
      o.jsx("div", {
        className: "order-lines",
        children: e.map((g) => {
          const C = Ss(g.id);
          return C
            ? o.jsxs(
                "div",
                {
                  className: "order-line",
                  children: [
                    o.jsxs("span", { children: [C.name, " × ", xe(g.qty)] }),
                    o.jsx("b", { children: Se(C.price * g.qty) }),
                  ],
                },
                g.id
              )
            : null;
        }),
      }),
      o.jsxs("div", {
        className: "summary-row",
        children: [
          o.jsx("span", { children: "هزینه ارسال" }),
          o.jsx("span", { className: "free", children: "رایگان" }),
        ],
      }),
      o.jsxs("div", {
        className: "summary-total",
        children: [
          o.jsx("span", { children: "مجموع" }),
          o.jsx("span", { children: Se(t) }),
        ],
      }),
    ],
  });
  return o.jsxs("div", {
    className: "container",
    children: [
      o.jsxs("nav", {
        className: "breadcrumb",
        "aria-label": "مسیر صفحه",
        children: [
          o.jsx(F, { to: "/", children: "خانه" }),
          o.jsx("span", { children: "‹" }),
          o.jsx(F, { to: "/cart", children: "سبد خرید" }),
          o.jsx("span", { children: "‹" }),
          o.jsx("span", { children: "پرداخت" }),
        ],
      }),
      o.jsx("h1", { className: "page-title", children: "پرداخت" }),
      o.jsxs("div", {
        className: "checkout-layout",
        children: [
          o.jsxs("div", {
            children: [
              r === "form" &&
                o.jsxs("form", {
                  className: "panel",
                  onSubmit: p,
                  noValidate: !0,
                  children: [
                    o.jsxs("h3", {
                      children: [
                        o.jsx("span", { className: "step-num", children: "۱" }),
                        "اطلاعات گیرنده و تحویل",
                      ],
                    }),
                    o.jsxs("div", {
                      className: "form-grid",
                      children: [
                        o.jsxs("div", {
                          className: "field",
                          children: [
                            o.jsx("label", {
                              htmlFor: "co-name",
                              children: "نام و نام خانوادگی *",
                            }),
                            o.jsx("input", {
                              id: "co-name",
                              className: f.name ? "invalid" : "",
                              value: a.name,
                              onChange: (g) =>
                                u({ ...a, name: g.target.value }),
                              placeholder: "مثلاً: مریم احمدی",
                            }),
                            f.name &&
                              o.jsx("span", {
                                className: "err",
                                children: f.name,
                              }),
                          ],
                        }),
                        o.jsxs("div", {
                          className: "field",
                          children: [
                            o.jsx("label", {
                              htmlFor: "co-phone",
                              children: "شماره موبایل *",
                            }),
                            o.jsx("input", {
                              id: "co-phone",
                              className: f.phone ? "invalid" : "",
                              dir: "ltr",
                              value: a.phone,
                              onChange: (g) =>
                                u({ ...a, phone: g.target.value }),
                              placeholder: "09xxxxxxxxx",
                            }),
                            f.phone &&
                              o.jsx("span", {
                                className: "err",
                                children: f.phone,
                              }),
                          ],
                        }),
                        o.jsxs("div", {
                          className: "field",
                          children: [
                            o.jsx("label", {
                              htmlFor: "co-email",
                              children: "ایمیل (اختیاری)",
                            }),
                            o.jsx("input", {
                              id: "co-email",
                              type: "email",
                              dir: "ltr",
                              value: a.email,
                              onChange: (g) =>
                                u({ ...a, email: g.target.value }),
                              placeholder: "you@example.com",
                            }),
                          ],
                        }),
                        o.jsxs("div", {
                          className: "field",
                          children: [
                            o.jsx("label", {
                              htmlFor: "co-city",
                              children: "شهر *",
                            }),
                            o.jsx("input", {
                              id: "co-city",
                              className: f.city ? "invalid" : "",
                              value: a.city,
                              onChange: (g) =>
                                u({ ...a, city: g.target.value }),
                              placeholder: "مثلاً: شیراز",
                            }),
                            f.city &&
                              o.jsx("span", {
                                className: "err",
                                children: f.city,
                              }),
                          ],
                        }),
                        o.jsxs("div", {
                          className: "field full",
                          children: [
                            o.jsx("label", {
                              htmlFor: "co-address",
                              children: "آدرس کامل *",
                            }),
                            o.jsx("input", {
                              id: "co-address",
                              className: f.address ? "invalid" : "",
                              value: a.address,
                              onChange: (g) =>
                                u({ ...a, address: g.target.value }),
                              placeholder: "کوچه، خیابان، پلاک، واحد",
                            }),
                            f.address &&
                              o.jsx("span", {
                                className: "err",
                                children: f.address,
                              }),
                          ],
                        }),
                        o.jsxs("div", {
                          className: "field full",
                          children: [
                            o.jsx("label", {
                              htmlFor: "co-note",
                              children: "توضیحات سفارش (اختیاری)",
                            }),
                            o.jsx("textarea", {
                              id: "co-note",
                              value: a.note,
                              onChange: (g) =>
                                u({ ...a, note: g.target.value }),
                              placeholder: "مثلاً: تحویل بعد از ساعت ۱۸",
                            }),
                          ],
                        }),
                      ],
                    }),
                    o.jsx("div", {
                      style: { marginTop: 20 },
                      children: o.jsxs("button", {
                        type: "submit",
                        className: "btn btn-yellow",
                        children: [
                          "ادامه فرآیند پرداخت",
                          o.jsxs("svg", {
                            width: "15",
                            height: "15",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2.2",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            children: [
                              o.jsx("path", { d: "M19 12H5" }),
                              o.jsx("path", { d: "M12 19l-7-7 7-7" }),
                            ],
                          }),
                        ],
                      }),
                    }),
                  ],
                }),
              r === "pay" &&
                o.jsxs("form", {
                  className: "panel",
                  onSubmit: d,
                  noValidate: !0,
                  children: [
                    o.jsxs("h3", {
                      children: [
                        o.jsx("span", { className: "step-num", children: "۲" }),
                        "پرداخت با کارت بانکی",
                      ],
                    }),
                    o.jsx("div", {
                      className: "pay-note",
                      children:
                        "این صفحه یک نمایش دموی تعاملی است؛ کارت بانکی واقعی نیاز نیست و هیچ تراکنشی انجام نمی‌شود. هر کارت ۱۶ رقمی برای نمایش کار می‌کند.",
                    }),
                    o.jsxs("div", {
                      className: "form-grid",
                      children: [
                        o.jsxs("div", {
                          className: "field full",
                          children: [
                            o.jsx("label", {
                              htmlFor: "cc-number",
                              children: "شماره کارت *",
                            }),
                            o.jsx("input", {
                              id: "cc-number",
                              className: f.number ? "invalid" : "",
                              dir: "ltr",
                              inputMode: "numeric",
                              value: c.number,
                              onChange: (g) =>
                                m({ ...c, number: x(g.target.value) }),
                              placeholder: "6037 9910 1234 5678",
                            }),
                            f.number &&
                              o.jsx("span", {
                                className: "err",
                                children: f.number,
                              }),
                          ],
                        }),
                        o.jsxs("div", {
                          className: "field",
                          children: [
                            o.jsx("label", {
                              htmlFor: "cc-holder",
                              children: "نام دارنده کارت *",
                            }),
                            o.jsx("input", {
                              id: "cc-holder",
                              className: f.holder ? "invalid" : "",
                              value: c.holder,
                              onChange: (g) =>
                                m({ ...c, holder: g.target.value }),
                              placeholder: "M AHMADI",
                            }),
                            f.holder &&
                              o.jsx("span", {
                                className: "err",
                                children: f.holder,
                              }),
                          ],
                        }),
                        o.jsxs("div", {
                          className: "field",
                          children: [
                            o.jsx("label", {
                              htmlFor: "cc-exp",
                              children: "تاریخ انقضا (MM/YY) *",
                            }),
                            o.jsx("input", {
                              id: "cc-exp",
                              className: f.expiry ? "invalid" : "",
                              dir: "ltr",
                              inputMode: "numeric",
                              value: c.expiry,
                              onChange: (g) =>
                                m({ ...c, expiry: y(g.target.value) }),
                              placeholder: "12/29",
                            }),
                            f.expiry &&
                              o.jsx("span", {
                                className: "err",
                                children: f.expiry,
                              }),
                          ],
                        }),
                        o.jsxs("div", {
                          className: "field",
                          children: [
                            o.jsx("label", {
                              htmlFor: "cc-cvv",
                              children: "CVV2 *",
                            }),
                            o.jsx("input", {
                              id: "cc-cvv",
                              className: f.cvv ? "invalid" : "",
                              dir: "ltr",
                              inputMode: "numeric",
                              value: c.cvv,
                              onChange: (g) =>
                                m({
                                  ...c,
                                  cvv: g.target.value
                                    .replace(/\D/g, "")
                                    .slice(0, 4),
                                }),
                              placeholder: "123",
                            }),
                            f.cvv &&
                              o.jsx("span", {
                                className: "err",
                                children: f.cvv,
                              }),
                          ],
                        }),
                      ],
                    }),
                    o.jsxs("div", {
                      style: {
                        marginTop: 20,
                        display: "flex",
                        gap: 12,
                        flexWrap: "wrap",
                      },
                      children: [
                        o.jsxs("button", {
                          type: "submit",
                          className: "btn btn-yellow",
                          children: ["پرداخت ", Se(t)],
                        }),
                        o.jsx("button", {
                          type: "button",
                          className: "btn btn-dark",
                          onClick: () => l("form"),
                          children: "بازگشت به اطلاعات",
                        }),
                      ],
                    }),
                  ],
                }),
              r === "processing" &&
                o.jsx("div", {
                  className: "panel",
                  children: o.jsxs("div", {
                    className: "processing",
                    children: [
                      o.jsx("div", { className: "spinner" }),
                      o.jsx("p", {
                        children: "در حال پردازش تراکنش... لطفاً صبر کنید",
                      }),
                    ],
                  }),
                }),
            ],
          }),
          h,
        ],
      }),
    ],
  });
}
function Qm() {
  const {
      user: e,
      login: t,
      register: n,
      logout: r,
      orders: l,
      notify: i,
    } = _n(),
    [s, a] = w.useState("login"),
    [u, c] = w.useState({ name: "", email: "", pass: "", pass2: "" }),
    [m, f] = w.useState("");
  if (e)
    return o.jsx("div", {
      className: "account-wrap",
      children: o.jsxs("div", {
        className: "account-card",
        children: [
          o.jsx("h1", { children: "حساب کاربری من" }),
          o.jsxs("div", {
            className: "profile-head",
            children: [
              o.jsx("div", {
                className: "profile-avatar",
                children: e.name.trim()[0],
              }),
              o.jsxs("div", {
                children: [
                  o.jsx("div", { className: "profile-name", children: e.name }),
                  o.jsx("span", {
                    className: "profile-mail",
                    children: e.email,
                  }),
                ],
              }),
            ],
          }),
          o.jsx("div", {
            className: "profile-orders",
            children:
              l.length === 0
                ? o.jsx("p", {
                    style: {
                      padding: "14px 16px",
                      color: "#999",
                      fontSize: 12.5,
                    },
                    children:
                      "هنوز سفارشی ثبت نکرده‌اید. اولین خرید خود را همین حالا انجام دهید.",
                  })
                : l.slice(0, 5).map((x) =>
                    o.jsxs(
                      "div",
                      {
                        className: "profile-order",
                        children: [
                          o.jsxs("span", {
                            children: [
                              "سفارش ",
                              o.jsx("bdi", { dir: "ltr", children: x.id }),
                            ],
                          }),
                          o.jsxs("span", {
                            children: [
                              xe(x.items.reduce((y, k) => y + k.qty, 0)),
                              " کالا — ",
                              Se(x.total),
                            ],
                          }),
                          o.jsx("span", {
                            className: "badge-soft",
                            children: "تکمیل شده",
                          }),
                        ],
                      },
                      x.id
                    )
                  ),
          }),
          o.jsx("button", {
            type: "button",
            className: "btn btn-dark btn-block",
            onClick: () => {
              r(), i("با موفقیت از حساب خارج شدید.");
            },
            children: "خروج از حساب",
          }),
        ],
      }),
    });
  const v = (x) => {
    if ((x.preventDefault(), f(""), s === "login")) {
      const y = t(u.email, u.pass);
      if (!y.ok) return f(y.message);
      i(y.message);
    } else {
      if (u.pass !== u.pass2) return f("تکرار رمز عبور یکسان نیست.");
      const y = n(u.name, u.email, u.pass);
      if (!y.ok) return f(y.message);
      i(y.message);
    }
  };
  return o.jsx("div", {
    className: "account-wrap",
    children: o.jsxs("div", {
      className: "account-card",
      children: [
        o.jsx("h1", { children: "حساب کاربری من" }),
        o.jsxs("div", {
          className: "tabs",
          role: "tablist",
          children: [
            o.jsx("button", {
              type: "button",
              role: "tab",
              "aria-selected": s === "login",
              className: `tab ${s === "login" ? "active" : ""}`,
              onClick: () => {
                a("login"), f("");
              },
              children: "ورود",
            }),
            o.jsx("button", {
              type: "button",
              role: "tab",
              "aria-selected": s === "register",
              className: `tab ${s === "register" ? "active" : ""}`,
              onClick: () => {
                a("register"), f("");
              },
              children: "ثبت‌نام",
            }),
          ],
        }),
        m && o.jsx("div", { className: "form-error", children: m }),
        s === "login"
          ? o.jsxs("form", {
              className: "auth-form",
              onSubmit: v,
              children: [
                o.jsxs("div", {
                  className: "hint",
                  children: [
                    o.jsx("b", { children: "ورود آزمایشی:" }),
                    " ایمیل ",
                    o.jsx("bdi", { children: "user@demo.com" }),
                    " و رمز عبور ",
                    o.jsx("bdi", { children: "demo1234" }),
                  ],
                }),
                o.jsxs("div", {
                  className: "field",
                  children: [
                    o.jsx("label", {
                      htmlFor: "login-email",
                      children: "ایمیل",
                    }),
                    o.jsx("input", {
                      id: "login-email",
                      type: "email",
                      dir: "ltr",
                      value: u.email,
                      onChange: (x) => c({ ...u, email: x.target.value }),
                      placeholder: "you@example.com",
                    }),
                  ],
                }),
                o.jsxs("div", {
                  className: "field",
                  children: [
                    o.jsx("label", {
                      htmlFor: "login-pass",
                      children: "رمز عبور",
                    }),
                    o.jsx("input", {
                      id: "login-pass",
                      type: "password",
                      value: u.pass,
                      onChange: (x) => c({ ...u, pass: x.target.value }),
                      placeholder: "••••••••",
                    }),
                  ],
                }),
                o.jsx("button", {
                  type: "submit",
                  className: "btn btn-yellow btn-block",
                  children: "ورود به حساب",
                }),
              ],
            })
          : o.jsxs("form", {
              className: "auth-form",
              onSubmit: v,
              children: [
                o.jsxs("div", {
                  className: "field",
                  children: [
                    o.jsx("label", {
                      htmlFor: "reg-name",
                      children: "نام و نام خانوادگی",
                    }),
                    o.jsx("input", {
                      id: "reg-name",
                      value: u.name,
                      onChange: (x) => c({ ...u, name: x.target.value }),
                      placeholder: "مثلاً: سارا محمدی",
                    }),
                  ],
                }),
                o.jsxs("div", {
                  className: "field",
                  children: [
                    o.jsx("label", { htmlFor: "reg-email", children: "ایمیل" }),
                    o.jsx("input", {
                      id: "reg-email",
                      type: "email",
                      dir: "ltr",
                      value: u.email,
                      onChange: (x) => c({ ...u, email: x.target.value }),
                      placeholder: "you@example.com",
                    }),
                  ],
                }),
                o.jsxs("div", {
                  className: "field",
                  children: [
                    o.jsx("label", {
                      htmlFor: "reg-pass",
                      children: "رمز عبور",
                    }),
                    o.jsx("input", {
                      id: "reg-pass",
                      type: "password",
                      value: u.pass,
                      onChange: (x) => c({ ...u, pass: x.target.value }),
                      placeholder: "حداقل ۴ کاراکتر",
                    }),
                  ],
                }),
                o.jsxs("div", {
                  className: "field",
                  children: [
                    o.jsx("label", {
                      htmlFor: "reg-pass2",
                      children: "تکرار رمز عبور",
                    }),
                    o.jsx("input", {
                      id: "reg-pass2",
                      type: "password",
                      value: u.pass2,
                      onChange: (x) => c({ ...u, pass2: x.target.value }),
                      placeholder: "••••••••",
                    }),
                  ],
                }),
                o.jsx("button", {
                  type: "submit",
                  className: "btn btn-yellow btn-block",
                  children: "ایجاد حساب",
                }),
              ],
            }),
      ],
    }),
  });
}
function Km() {
  return o.jsxs("div", {
    className: "container blog-page",
    children: [
      o.jsxs("nav", {
        className: "breadcrumb",
        "aria-label": "مسیر صفحه",
        children: [
          o.jsx(F, { to: "/", children: "خانه" }),
          o.jsx("span", { children: "‹" }),
          o.jsx("span", { children: "بلاگ" }),
        ],
      }),
      o.jsx("h1", { className: "page-title", children: "بلاگ فروشگاه کلاسیک" }),
      o.jsx("div", {
        className: "blog-grid blog-list",
        children: Pl.map((e) =>
          o.jsxs(
            F,
            {
              to: `/blog/${e.id}`,
              className: "blog-list-card",
              children: [
                o.jsx("span", {
                  className: "blog-list-img",
                  children: o.jsx("img", {
                    src: Xe(e.image),
                    alt: e.title,
                    loading: "lazy",
                  }),
                }),
                o.jsxs("span", {
                  className: "blog-list-body",
                  children: [
                    o.jsx("small", { children: Cs(e.date) }),
                    o.jsx("h3", { children: e.title }),
                    o.jsx("p", { children: e.excerpt }),
                    o.jsx("span", {
                      className: "read-more",
                      children: "ادامه مطلب ←",
                    }),
                  ],
                }),
              ],
            },
            e.id
          )
        ),
      }),
    ],
  });
}
function Gm() {
  const { id: e } = yd(),
    t = Pl.find((r) => r.id === e);
  if (!t) return o.jsx(Es, {});
  const n = Pl.filter((r) => r.id !== t.id).slice(0, 4);
  return o.jsxs("div", {
    className: "container article-wrap",
    children: [
      o.jsxs(F, {
        to: "/blog",
        className: "back-link",
        children: [
          "بازگشت به بلاگ",
          o.jsxs("svg", {
            width: "14",
            height: "14",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2.4",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            children: [
              o.jsx("path", { d: "M19 12H5" }),
              o.jsx("path", { d: "M12 19l-7-7 7-7" }),
            ],
          }),
        ],
      }),
      o.jsx("div", {
        className: "article-hero",
        children: o.jsx("img", { src: Xe(t.image), alt: t.title }),
      }),
      o.jsx("h1", { className: "article-title", children: t.title }),
      o.jsxs("div", {
        className: "article-meta",
        children: [
          o.jsxs("span", { children: ["تاریخ انتشار: ", Cs(t.date)] }),
          o.jsx("span", { children: "دسته: موبایل" }),
        ],
      }),
      o.jsx("div", {
        className: "article-body",
        children: t.content.map((r, l) => o.jsx("p", { children: r }, l)),
      }),
      o.jsxs("section", {
        className: "related",
        "aria-label": "پست‌های دیگر",
        children: [
          o.jsx("h2", { children: "پست‌های دیگر" }),
          o.jsx("div", {
            className: "related-grid",
            children: n.map((r) => o.jsx(Ed, { post: r }, r.id)),
          }),
        ],
      }),
    ],
  });
}
function Xm() {
  const [e, t] = w.useState(0);
  return o.jsxs("div", {
    className: "container",
    children: [
      o.jsxs("nav", {
        className: "breadcrumb",
        "aria-label": "مسیر صفحه",
        children: [
          o.jsx(F, { to: "/", children: "خانه" }),
          o.jsx("span", { children: "‹" }),
          o.jsx("span", { children: "سوالات متداول" }),
        ],
      }),
      o.jsx("h1", { className: "page-title", children: "سوالات متداول" }),
      o.jsx("div", {
        className: "faq-wrap",
        style: { padding: "0 0 54px" },
        children: vm.map((n, r) =>
          o.jsxs(
            "div",
            {
              className: `faq-item ${e === r ? "open" : ""}`,
              children: [
                o.jsxs("button", {
                  type: "button",
                  className: "faq-q",
                  onClick: () => t(e === r ? -1 : r),
                  "aria-expanded": e === r,
                  children: [
                    n.q,
                    o.jsx("svg", {
                      className: "faq-chev",
                      width: "16",
                      height: "16",
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      strokeWidth: "2.4",
                      strokeLinecap: "round",
                      strokeLinejoin: "round",
                      children: o.jsx("path", { d: "M6 9l6 6 6-6" }),
                    }),
                  ],
                }),
                o.jsx("div", { className: "faq-a", children: n.a }),
              ],
            },
            r
          )
        ),
      }),
    ],
  });
}
function Ym() {
  const { pathname: e } = Kt();
  return (
    w.useEffect(() => {
      window.scrollTo(0, 0);
    }, [e]),
    o.jsx(Xh, {
      children: o.jsxs(we, {
        element: o.jsx(Tm, {}),
        children: [
          o.jsx(we, { path: "/", element: o.jsx(Am, {}) }),
          o.jsx(we, { path: "/shop", element: o.jsx(Xa, {}) }),
          o.jsx(we, { path: "/category/:slug", element: o.jsx(Xa, {}) }),
          o.jsx(we, { path: "/product/:id", element: o.jsx($m, {}) }),
          o.jsx(we, { path: "/cart", element: o.jsx(Um, {}) }),
          o.jsx(we, { path: "/checkout", element: o.jsx(Hm, {}) }),
          o.jsx(we, { path: "/account", element: o.jsx(Qm, {}) }),
          o.jsx(we, { path: "/blog", element: o.jsx(Km, {}) }),
          o.jsx(we, { path: "/blog/:id", element: o.jsx(Gm, {}) }),
          o.jsx(we, { path: "/faq", element: o.jsx(Xm, {}) }),
          o.jsx(we, { path: "*", element: o.jsx(Es, {}) }),
        ],
      }),
    })
  );
}
const qm = "/demos/classic/assets/Vazirmatn-Regular-CtGL0YI-.woff2",
  Jm = "/demos/classic/assets/Vazirmatn-Medium-D86t5Axy.woff2",
  Zm = "/demos/classic/assets/Vazirmatn-Bold-_OhAJEdh.woff2",
  bm = "/demos/classic/assets/Vazirmatn-Black-DA1YqYMq.woff2",
  ev = `
@font-face {
  font-family: 'Vazirmatn';
  font-style: normal;
  font-weight: 400;
  font-display: swap;
  src: url('${qm}') format('woff2');
}
@font-face {
  font-family: 'Vazirmatn';
  font-style: normal;
  font-weight: 500;
  font-display: swap;
  src: url('${Jm}') format('woff2');
}
@font-face {
  font-family: 'Vazirmatn';
  font-style: normal;
  font-weight: 700;
  font-display: swap;
  src: url('${Zm}') format('woff2');
}
@font-face {
  font-family: 'Vazirmatn';
  font-style: normal;
  font-weight: 900;
  font-display: swap;
  src: url('${bm}') format('woff2');
}
`,
  Ps = document.createElement("style");
Ps.id = "vazirmatn-fonts";
Ps.textContent = ev;
document.head.appendChild(Ps);
_i.createRoot(document.getElementById("root")).render(
  o.jsx(iu.StrictMode, {
    children: o.jsx(rm, {
      basename: "/demos/classic",
      children: o.jsx(ym, { children: o.jsx(Ym, {}) }),
    }),
  })
);
