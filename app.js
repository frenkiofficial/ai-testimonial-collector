// Built by @frenkiofficial — https://github.com/frenkiofficial

// Testimonial Collector — pure logic (tc*) + DOM wiring (guarded for Node).
// Average is the mean rating rounded to 2 decimals. Distribution counts
// published + pending together; the summary counts them separately.

function tcAverage(list) {
  if (!list || list.length === 0) return 0;
  var sum = list.reduce(function (acc, t) { return acc + t.rating; }, 0);
  return Math.round(sum / list.length * 100) / 100;
}

function tcDistribution(list) {
  var dist = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  (list || []).forEach(function (t) {
    if (dist[t.rating] !== undefined) dist[t.rating]++;
  });
  return dist;
}

function tcSummary(list) {
  var all = list || [];
  return {
    total: all.length,
    published: all.filter(function (t) { return t.status === "published"; }).length,
    pending: all.filter(function (t) { return t.status === "pending"; }).length,
    average: tcAverage(all)
  };
}

function tcFilter(list, minRating, status, query) {
  var q = (query || "").trim().toLowerCase();
  return (list || []).filter(function (t) {
    if (minRating && t.rating < minRating) return false;
    if (status && status !== "all" && t.status !== status) return false;
    if (q) {
      var hay = (t.name + " " + t.business + " " + t.service + " " + t.quote).toLowerCase();
      if (hay.indexOf(q) === -1) return false;
    }
    return true;
  });
}

function tcStars(rating) {
  var out = "";
  for (var i = 1; i <= 5; i++) out += i <= rating ? "★" : "☆";
  return out;
}

function tcRequestMessage(name, business, service) {
  var n = (name || "there").trim() || "there";
  var b = (business || "your business").trim() || "your business";
  var s = (service || "your project").trim() || "your project";
  return TESTIMONIAL_DATA.requestTemplate
    .split("{name}").join(n)
    .split("{business}").join(b)
    .split("{service}").join(s);
}

function tcEmbedCode(t) {
  return '<blockquote class="testimonial">\n' +
    '  <p>' + t.quote + '</p>\n' +
    '  <footer>' + tcStars(t.rating) + ' — ' + t.name + ', ' + t.business + '</footer>\n' +
    '</blockquote>';
}

function tcValidate(name, quote, rating) {
  if (!name || !name.trim()) return "Customer name is required.";
  if (!quote || quote.trim().length < 10) return "Quote needs at least 10 characters.";
  if (!rating || rating < 1 || rating > 5) return "Rating must be 1–5 stars.";
  return "";
}

function tcToggleStatus(t) {
  return t.status === "published" ? "pending" : "published";
}

// ---- DOM wiring (skipped when loaded in Node) ----
if (typeof document !== "undefined") {
  var tcState = {
    items: TESTIMONIAL_DATA.testimonials.slice(),
    selectedId: "t1"
  };

  function tcEl(id) { return document.getElementById(id); }

  function tcEsc(text) {
    return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function tcRenderStats() {
    var s = tcSummary(tcState.items);
    tcEl("tc-avg").textContent = s.average.toFixed(2) + " / 5";
    tcEl("tc-total").textContent = s.total;
    tcEl("tc-published").textContent = s.published;
    tcEl("tc-pending").textContent = s.pending;
    var dist = tcDistribution(tcState.items);
    var wrap = tcEl("tc-dist");
    wrap.innerHTML = "";
    [5, 4, 3, 2, 1].forEach(function (star) {
      var row = document.createElement("div");
      row.className = "dist-row";
      var pct = s.total ? Math.round(dist[star] / s.total * 100) : 0;
      row.innerHTML = "<span class=\"dist-label\">" + star + "★</span>" +
        "<div class=\"dist-bar\"><div class=\"dist-fill\" style=\"width:" + pct + "%\"></div></div>" +
        "<span class=\"dist-count\">" + dist[star] + "</span>";
      wrap.appendChild(row);
    });
  }

  function tcRenderList() {
    var minRating = parseInt(tcEl("tc-filter-rating").value, 10) || 0;
    var status = tcEl("tc-filter-status").value;
    var query = tcEl("tc-search").value;
    var items = tcFilter(tcState.items, minRating, status, query);
    var wrap = tcEl("tc-list");
    wrap.innerHTML = "";
    tcEl("tc-count").textContent = items.length + " testimonial" + (items.length === 1 ? "" : "s");
    if (items.length === 0) {
      wrap.innerHTML = "<p class=\"muted\">No testimonials match these filters.</p>";
      return;
    }
    items.forEach(function (t) {
      var card = document.createElement("article");
      card.className = "t-card" + (tcState.selectedId === t.id ? " selected" : "");
      card.innerHTML =
        "<div class=\"t-head\"><span class=\"stars\" aria-label=\"" + t.rating + " out of 5 stars\">" + tcStars(t.rating) + "</span>" +
        "<span class=\"tag " + (t.status === "published" ? "pub" : "pend") + "\">" + t.status + "</span></div>" +
        "<p class=\"t-quote\">“" + tcEsc(t.quote) + "”</p>" +
        "<p class=\"t-who\"><strong>" + tcEsc(t.name) + "</strong> · " + tcEsc(t.business) + "</p>" +
        "<p class=\"meta\">" + tcEsc(t.service) + " · " + tcEsc(t.date) + "</p>" +
        "<div class=\"t-actions\">" +
        "<button type=\"button\" class=\"btn small\" data-toggle=\"" + t.id + "\">" +
        (t.status === "published" ? "Unpublish" : "Publish") + "</button>" +
        "<button type=\"button\" class=\"btn small\" data-embed=\"" + t.id + "\">Embed code</button>" +
        "</div>";
      card.querySelector("[data-toggle]").addEventListener("click", function () {
        var item = tcState.items.find(function (x) { return x.id === t.id; });
        item.status = tcToggleStatus(item);
        tcRenderStats();
        tcRenderList();
      });
      card.querySelector("[data-embed]").addEventListener("click", function () {
        tcState.selectedId = t.id;
        tcEl("tc-embed-title").textContent = "Embed code — " + t.name + ", " + t.business;
        tcEl("tc-embed").textContent = tcEmbedCode(t);
        tcRenderList();
        tcEl("tc-embed-box").scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
      wrap.appendChild(card);
    });
  }

  function tcFillServiceSelects() {
    ["tc-service", "tc-req-service"].forEach(function (id) {
      var sel = tcEl(id);
      TESTIMONIAL_DATA.services.forEach(function (s) {
        var opt = document.createElement("option");
        opt.value = s;
        opt.textContent = s;
        sel.appendChild(opt);
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    tcFillServiceSelects();
    tcRenderStats();
    tcRenderList();
    tcEl("tc-embed").textContent = tcEmbedCode(tcState.items[0]);
    tcEl("tc-embed-title").textContent = "Embed code — Maya Chen, Luna Boutique";

    ["tc-filter-rating", "tc-filter-status"].forEach(function (id) {
      tcEl(id).addEventListener("change", tcRenderList);
    });
    tcEl("tc-search").addEventListener("input", tcRenderList);

    tcEl("tc-add").addEventListener("click", function () {
      var name = tcEl("tc-name").value;
      var business = tcEl("tc-business").value || "—";
      var service = tcEl("tc-service").value;
      var rating = parseInt(tcEl("tc-rating").value, 10);
      var quote = tcEl("tc-quote").value;
      var err = tcValidate(name, quote, rating);
      tcEl("tc-add-error").textContent = err;
      if (err) return;
      tcState.items.unshift({
        id: "t" + Date.now(),
        name: name.trim(),
        business: business.trim(),
        service: service,
        rating: rating,
        status: "pending",
        date: "Dec 6, 2026",
        quote: quote.trim()
      });
      tcEl("tc-name").value = "";
      tcEl("tc-business").value = "";
      tcEl("tc-quote").value = "";
      tcRenderStats();
      tcRenderList();
    });

    tcEl("tc-req-generate").addEventListener("click", function () {
      tcEl("tc-req-output").value = tcRequestMessage(
        tcEl("tc-req-name").value,
        tcEl("tc-req-business").value,
        tcEl("tc-req-service").value
      );
    });
    tcEl("tc-req-copy").addEventListener("click", function () {
      var out = tcEl("tc-req-output");
      if (navigator.clipboard && out.value) {
        navigator.clipboard.writeText(out.value).then(function () {
          var btn = tcEl("tc-req-copy");
          btn.textContent = "Copied!";
          setTimeout(function () { btn.textContent = "Copy message"; }, 2000);
        });
      }
    });
    tcEl("tc-embed-copy").addEventListener("click", function () {
      var code = tcEl("tc-embed").textContent;
      if (navigator.clipboard && code) {
        navigator.clipboard.writeText(code).then(function () {
          var btn = tcEl("tc-embed-copy");
          btn.textContent = "Copied!";
          setTimeout(function () { btn.textContent = "Copy embed code"; }, 2000);
        });
      }
    });
  });
}
