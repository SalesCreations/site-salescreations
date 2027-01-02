<template>
  <div id="photograph-page">
    <SharedHeader title="Photograph" img="image-header-photograph.png" />
    <main>
      <section class="description-section">
        <p>
          {{ $t('photographDescription') }}
        </p>
      </section>
      <section class="unsplash-section">
        <h2 class="text-5xl font-black py-10" v-html="$t('myPhotosOnUnsplash')"></h2>
        <div class="gallery" :style="`--column-gutter: ${gutter}; --columns: ${numberColumn}`">
          <div v-for="(columns, key) in photos" :key="key" class="gallery__column" :style="`--row-gutter: ${gutter}`">
            <a v-for="photo in columns" :key="`photo-${photo.id}`" :href="photo.links.html" target="_blank" class="gallery__link">
              <figure class="gallery__thumb bg-gray-500">
                <img
                  :src="photo.urls.regular"
                  :height="photo.height"
                  :width="photo.width"
                  :alt="`Photo by ${photo.user.name}`"
                  loading="lazy"
                  class="gallery__image"
                />
                <figcaption class="gallery__caption">Photo by {{ photo.user.name }}</figcaption>
              </figure>
            </a>
          </div>
        </div>
        <div v-if="hasMore" ref="loadMoreTrigger" aria-hidden="true"></div>
      </section>
    </main>
  </div>
</template>

<script setup>
// =======================
// <Head> define meta tags
// =======================

useHead({
  title: 'Photographs with SalesCreations',
  meta: [
    {
      name: 'description',
      content: "xxxx"
    },
    {
      property: 'og:site_name',
      content: 'SalesCreations',
    },
    {
      property: 'og:title',
      content: 'Photographs with SalesCreations',
    },
    {
      property: 'og:description',
      content: "xxxx"
    },
    {
      property: 'og:article',
      content: "webise"
    },
    {
      property: 'og:image',
      content: "https://res.cloudinary.com/salesunited93/image/upload/v1676817900/thumbnail-site_emx94f.png"
    },
    {
      property: 'twitter:card',
      content: 'summary_large_image'
    },
    {
      property: 'twitter:image',
      content: "https://res.cloudinary.com/salesunited93/image/upload/v1676817900/thumbnail-site_emx94f.png"
    },
    {
      property: 'twitter:site',
      content: '@SalesUnited'
    },
  ]
})

// =======================
// initialization variables
// =======================

const numberColumn = 3
const gutter = '14px' // 24px
const gapRatio = 0.1 // Space between photos, as an approximate fraction of the column width
const photosPerBatch = 30

// =======================
// Load 'photos' through a server route, which keeps the Unsplash key private
// =======================

const { data } = await useFetch('/api/unsplash-photos', { default: () => [] })

// =======================
// The build loads every photo; the page shows more of them as the visitor scrolls
// =======================

const visibleCount = ref(photosPerBatch)
const hasMore = computed(() => visibleCount.value < data.value.length)
const loadMoreTrigger = ref(null)
let observer

onMounted(() => {
  observer = new IntersectionObserver(async ([entry]) => {
    if (!entry.isIntersecting) return
    visibleCount.value += photosPerBatch
    await nextTick()
    // Observing again checks the new position, in case the trigger is still near the screen
    observer.disconnect()
    if (loadMoreTrigger.value) observer.observe(loadMoreTrigger.value)
  }, { rootMargin: '1000px 0px' })
  if (loadMoreTrigger.value) observer.observe(loadMoreTrigger.value)
})

onBeforeUnmount(() => observer?.disconnect())

// Mounting gallery equal position design "unsplash"
// Each photo goes to the shortest column, so the columns end at a similar height
// =======================

const photos = computed(() => {
  const columns = Array.from({ length: numberColumn }, () => [])
  const heights = columns.map(() => 0)
  for (const photo of data.value.slice(0, visibleCount.value)) {
    const shortest = heights.indexOf(Math.min(...heights))
    columns[shortest].push(photo)
    heights[shortest] += photo.height / photo.width + gapRatio
  }
  return columns
})
</script>

<style lang="postcss">
.gallery {
  display: grid;
  grid-column-gap: var(--column-gutter);
  align-items: start;
  grid-template-columns: repeat(var(--columns), minmax(0, 1fr));
}
.gallery__column {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  row-gap: var(--row-gutter);
}
.gallery:hover .gallery__image {
  filter: grayscale(1);
}
.gallery__link {
  margin: 2px;
  overflow: hidden;
}
.gallery__link:hover .gallery__image {
  filter: grayscale(0);
}
.gallery__link:hover .gallery__caption {
  opacity: 1;
}
.gallery__thumb {
  position: relative;
}
.gallery__thumb img {
  animation: 1s appear;
}
.gallery__image {
  display: block;
  width: 100%;
  transition: 0.3s;
}
.gallery__image:hover {
  transform: scale(1.1);
}
.gallery__caption {
  position: absolute;
  bottom: 0;
  left: 0;
  padding: 25px 15px 15px;
  width: 100%;
  font-family: 'Raleway', sans-serif;
  font-size: 16px;
  color: white;
  opacity: 0;
  background: linear-gradient(0deg, rgba(0, 0, 0, 0.5) 0%, rgba(255, 255, 255, 0) 100%);
  transition: 0.3s;
}
.link-active::after {
  content: ' ';
  display: block;
  position: absolute;
  top: var(--underline-top);
  right: 0;
  bottom: 0;
  left: 0;
  background: #ffd600;
  z-index: -1;
}

@keyframes appear {
  0% {
    opacity: 0;
  }
}
</style>