const { createClient } = supabase;

const supabaseClient = createClient(
  'https://bibcrxsqovygwcbwwnql.supabase.co',
  'sb_publishable_uBGrheLX4Yu6pwJ7Bvp2fg_YfXphAWG'
);

/* WEATHER */
async function loadWeather() {
  try {
    const res = await fetch('https://api.weather.gov/gridpoints/EKA/94,93/forecast');
    const data = await res.json();
    const now = data.properties.periods[0];
    document.getElementById('weather').innerText =
      `Hoopa • ${now.temperature}°F • ${now.shortForecast}`;
  } catch {
    document.getElementById('weather').innerText = 'Hoopa • Weather unavailable';
  }
}

/* NEWS */
async function loadNews() {
  const feed = document.getElementById('news-feed');

  const { data } = await supabaseClient
    .from('news')
    .select('*')
    .order('created_at', { ascending: false });

  feed.innerHTML = data.map(item => `
    <div class="news-card">
      <img src="${item.image_url}">
      <div class="content">
        <h3>${item.title}</h3>
        <p>${item.excerpt || item.content.slice(0,120) + '...'}</p>
        <span class="read-more" onclick='openArticle(${JSON.stringify(item)})'>
          Read more →
        </span>
      </div>
    </div>
  `).join('');
}

/* ARTICLE */
function openArticle(article) {
  document.getElementById('article-img').src = article.image_url;
  document.getElementById('article-title').innerText = article.title;
  document.getElementById('article-body').innerText = article.content;
  document.getElementById('article-category').innerText = article.category || 'News';
  document.getElementById('article-date').innerText =
    new Date(article.created_at).toLocaleDateString();

  document.getElementById('article-modal').classList.remove('hidden');
}

function closeArticle() {
  document.getElementById('article-modal').classList.add('hidden');
}

window.onload = () => {
  loadWeather();
  loadNews();
};