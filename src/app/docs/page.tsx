import FeatureStyleContentPage from '@/components/sections/FeatureStyleContentPage';
import { buildLocalizedPageMetadata } from '@/lib/seo/pageMetadata';
import { getDocsSource } from '@/legacy-content/docs/getDocsSource';
import { getServerLocale } from '@/utils/serverLocale';
import { Metadata } from 'next';

const websiteGuidance: Record<string, { builder: string; builderText: string; seoText: string }> = {
  en: { builder: 'Website Builder', builderText: 'Choose a template, update your pages and preview changes before publishing.', seoText: 'Give each page a clear title and description, use useful headings, connect your domain and check the published pages.' },
  fa: { builder: 'سازنده وب‌سایت', builderText: 'یک قالب انتخاب کنید، صفحات را ویرایش کنید و پیش از انتشار پیش‌نمایش را بررسی کنید.', seoText: 'برای هر صفحه عنوان و توضیح روشن بنویسید، دامنه را متصل کنید و صفحات منتشرشده را بررسی کنید.' },
  ru: { builder: 'Конструктор сайтов', builderText: 'Выберите шаблон, обновите страницы и проверьте предпросмотр перед публикацией.', seoText: 'Добавьте понятные заголовки и описания страниц, подключите домен и проверьте опубликованный сайт.' },
  zh: { builder: '网站构建器', builderText: '选择模板、更新页面，并在发布前查看预览。', seoText: '为每个页面添加清晰的标题和描述，连接域名并检查已发布的页面。' },
  es: { builder: 'Creador de sitios web', builderText: 'Elige una plantilla, actualiza las páginas y revisa la vista previa antes de publicar.', seoText: 'Añade títulos y descripciones claros, conecta tu dominio y revisa las páginas publicadas.' },
  fr: { builder: 'Créateur de site web', builderText: 'Choisissez un modèle, modifiez vos pages et vérifiez l’aperçu avant publication.', seoText: 'Ajoutez des titres et descriptions clairs, connectez votre domaine et vérifiez les pages publiées.' },
  de: { builder: 'Website-Builder', builderText: 'Wählen Sie eine Vorlage, bearbeiten Sie Ihre Seiten und prüfen Sie die Vorschau vor der Veröffentlichung.', seoText: 'Ergänzen Sie klare Seitentitel und Beschreibungen, verbinden Sie Ihre Domain und prüfen Sie die veröffentlichten Seiten.' },
  ar: { builder: 'منشئ المواقع', builderText: 'اختر قالبًا وحدّث صفحاتك وراجع المعاينة قبل النشر.', seoText: 'أضف عنوانًا ووصفًا واضحين لكل صفحة، واربط نطاقك وتحقق من الصفحات المنشورة.' },
  pt: { builder: 'Criador de sites', builderText: 'Escolha um modelo, atualize suas páginas e confira a prévia antes de publicar.', seoText: 'Adicione títulos e descrições claros, conecte seu domínio e confira as páginas publicadas.' },
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale();
  const docsPage = getDocsSource(locale);
  return buildLocalizedPageMetadata({
    locale,
    path: '/docs',
    title: docsPage.meta?.title || 'Docs | Schedulaa',
    description: docsPage.meta?.description,
    openGraphTitle: docsPage.meta?.og?.title || docsPage.meta?.title || 'Docs | Schedulaa',
    openGraphDescription: docsPage.meta?.og?.description || docsPage.meta?.description,
  });
}

export default async function DocsPage() {
  const locale = await getServerLocale();
  const docsPage = getDocsSource(locale);
  const guidance = websiteGuidance[locale] || websiteGuidance.en;
  return <FeatureStyleContentPage config={docsPage as any} routePath="/docs" afterHero={<section className="main-container grid gap-5 pb-16 md:grid-cols-2"><article id="website-builder" className="scroll-mt-32 rounded-2xl bg-white p-7 shadow-sm"><h2 className="text-2xl font-semibold">{guidance.builder}</h2><p className="mt-3 leading-7">{guidance.builderText}</p></article><article id="seo" className="scroll-mt-32 rounded-2xl bg-white p-7 shadow-sm"><h2 className="text-2xl font-semibold">SEO</h2><p className="mt-3 leading-7">{guidance.seoText}</p></article></section>} />;
}
