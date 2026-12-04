<script setup lang="ts">
const before = `final class Product extends Model
{
    protected $fillable = ['name', 'price'];

    protected $casts = [
        'price' => 'float',
    ];

    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }
}`

const after = `#[BelongsTo(Category::class)]
final class Product extends Model
{
    use Lift;

    #[Fillable]
    #[Rules(['required', 'string'])]
    public string $name;

    #[Fillable]
    #[Cast('float')]
    public float $price;
}`
</script>

<template>
  <section class="al-ascent" aria-label="A plain Eloquent model and the same model with Lift">
    <p class="al-ascent-label">Same model, higher up</p>
    <div class="al-ascent-row">
      <figure class="al-ascent-card">
        <figcaption><span>Ground level</span><em>plain Eloquent</em></figcaption>
        <pre><code>{{ before }}</code></pre>
      </figure>
      <span class="al-ascent-arrow" aria-hidden="true">↗</span>
      <figure class="al-ascent-card is-lifted">
        <figcaption><span>With Lift</span><em>typed and validated</em></figcaption>
        <pre><code>{{ after }}</code></pre>
      </figure>
    </div>
  </section>
</template>
