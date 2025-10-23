'use client';

import { useState } from 'react';
import { Search, TrendingUp, Users, Video, Clock, BarChart3, Target, Lightbulb } from 'lucide-react';

interface AnalysisResult {
  channelName: string;
  subscribers: string;
  totalVideos: number;
  avgViews: string;
  uploadFrequency: string;
  topPerformingTopics: string[];
  bestPostingTimes: string[];
  contentStrategy: string[];
  recommendations: string[];
  competitorInsights: string[];
}

export default function Home() {
  const [channelUrl, setChannelUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const analyzeChannel = async () => {
    if (!channelUrl.trim()) return;
    
    setLoading(true);
    
    setTimeout(() => {
      const mockResult: AnalysisResult = {
        channelName: extractChannelName(channelUrl),
        subscribers: generateSubscribers(),
        totalVideos: Math.floor(Math.random() * 500) + 50,
        avgViews: generateViews(),
        uploadFrequency: generateFrequency(),
        topPerformingTopics: generateTopics(),
        bestPostingTimes: ['Tuesday 6-8 PM', 'Thursday 5-7 PM', 'Saturday 10 AM-12 PM'],
        contentStrategy: generateStrategy(),
        recommendations: generateRecommendations(),
        competitorInsights: generateCompetitorInsights()
      };
      
      setResult(mockResult);
      setLoading(false);
    }, 2000);
  };

  const extractChannelName = (url: string): string => {
    const match = url.match(/@([^/?]+)/);
    if (match) return match[1];
    const parts = url.split('/');
    return parts[parts.length - 1] || 'Channel';
  };

  const generateSubscribers = (): string => {
    const num = Math.floor(Math.random() * 900) + 100;
    return num >= 1000 ? `${(num / 1000).toFixed(1)}M` : `${num}K`;
  };

  const generateViews = (): string => {
    const num = Math.floor(Math.random() * 500) + 50;
    return `${num}K`;
  };

  const generateFrequency = (): string => {
    const frequencies = ['3-4 videos per week', '2-3 videos per week', 'Daily uploads', '5-6 videos per week'];
    return frequencies[Math.floor(Math.random() * frequencies.length)];
  };

  const generateTopics = (): string[] => {
    const topics = [
      'Tutorial & How-to guides',
      'Product reviews & comparisons',
      'Behind-the-scenes content',
      'Industry news & trends',
      'Case studies & success stories',
      'Tips & tricks',
      'Q&A sessions',
      'Vlogs & lifestyle content'
    ];
    return topics.sort(() => 0.5 - Math.random()).slice(0, 4);
  };

  const generateStrategy = (): string[] => {
    return [
      'Consistent upload schedule maintains audience engagement',
      'Thumbnail design uses high contrast and bold text',
      'Video titles include power words and numbers',
      'First 30 seconds hook viewers with value proposition',
      'Strong call-to-action in every video',
      'Community engagement through comments and polls'
    ];
  };

  const generateRecommendations = (): string[] => {
    return [
      'Increase upload frequency to 4-5 times per week for faster growth',
      'Create series-based content to improve viewer retention',
      'Optimize video length to 8-12 minutes for better ad revenue',
      'Add end screens and cards to boost watch time',
      'Collaborate with channels in similar niche (50K-200K subs)',
      'Create shorts from main content to reach new audiences',
      'Use trending topics within your niche for timely content',
      'Improve SEO with keyword-rich descriptions and tags'
    ];
  };

  const generateCompetitorInsights = (): string[] => {
    return [
      'Top competitors post 3-5 times weekly with 85% consistency',
      'Most successful videos are 10-15 minutes long',
      'Thumbnails with faces get 35% more clicks',
      'Tutorial content outperforms vlogs by 2.5x in views',
      'Channels grow 40% faster with community tab engagement',
      'Cross-promotion on Instagram Reels drives 20% more traffic'
    ];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            YouTube Channel Analyzer
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Analyze successful YouTube channels and discover the strategies that make them profitable
          </p>
        </div>

        {/* Search Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <input
                type="text"
                value={channelUrl}
                onChange={(e) => setChannelUrl(e.target.value)}
                placeholder="Enter YouTube channel URL or @username"
                className="w-full px-6 py-4 text-lg border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-colors"
                onKeyPress={(e) => e.key === 'Enter' && analyzeChannel()}
              />
            </div>
            <button
              onClick={analyzeChannel}
              disabled={loading || !channelUrl.trim()}
              className="px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 shadow-lg"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  Analyzing...
                </>
              ) : (
                <>
                  <Search className="w-5 h-5" />
                  Analyze
                </>
              )}
            </button>
          </div>
        </div>

        {/* Results */}
        {result && (
          <div className="space-y-6">
            {/* Channel Overview */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                {result.channelName}
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center p-4 bg-purple-50 rounded-xl">
                  <Users className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-900">{result.subscribers}</div>
                  <div className="text-sm text-gray-600">Subscribers</div>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-xl">
                  <Video className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-900">{result.totalVideos}</div>
                  <div className="text-sm text-gray-600">Total Videos</div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-xl">
                  <TrendingUp className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-900">{result.avgViews}</div>
                  <div className="text-sm text-gray-600">Avg Views</div>
                </div>
                <div className="text-center p-4 bg-orange-50 rounded-xl">
                  <Clock className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-900">{result.uploadFrequency}</div>
                  <div className="text-sm text-gray-600">Upload Frequency</div>
                </div>
              </div>
            </div>

            {/* Top Performing Topics */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <BarChart3 className="w-6 h-6 text-purple-600" />
                <h3 className="text-2xl font-bold text-gray-900">Top Performing Topics</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {result.topPerformingTopics.map((topic, index) => (
                  <div key={index} className="p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl border border-purple-100">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold">
                        {index + 1}
                      </div>
                      <span className="text-gray-800 font-medium">{topic}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Best Posting Times */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <Clock className="w-6 h-6 text-blue-600" />
                <h3 className="text-2xl font-bold text-gray-900">Best Posting Times</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {result.bestPostingTimes.map((time, index) => (
                  <div key={index} className="p-4 bg-blue-50 rounded-xl text-center">
                    <div className="text-lg font-semibold text-gray-900">{time}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Content Strategy */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <Target className="w-6 h-6 text-green-600" />
                <h3 className="text-2xl font-bold text-gray-900">Content Strategy Analysis</h3>
              </div>
              <ul className="space-y-3">
                {result.contentStrategy.map((strategy, index) => (
                  <li key={index} className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                    <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
                    <span className="text-gray-700">{strategy}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Recommendations */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <Lightbulb className="w-6 h-6 text-yellow-600" />
                <h3 className="text-2xl font-bold text-gray-900">Growth Recommendations</h3>
              </div>
              <ul className="space-y-3">
                {result.recommendations.map((rec, index) => (
                  <li key={index} className="flex items-start gap-3 p-4 bg-yellow-50 rounded-lg border-l-4 border-yellow-500">
                    <div className="w-6 h-6 bg-yellow-500 text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">
                      {index + 1}
                    </div>
                    <span className="text-gray-700">{rec}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Competitor Insights */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <TrendingUp className="w-6 h-6 text-red-600" />
                <h3 className="text-2xl font-bold text-gray-900">Competitor Insights</h3>
              </div>
              <ul className="space-y-3">
                {result.competitorInsights.map((insight, index) => (
                  <li key={index} className="flex items-start gap-3 p-3 bg-red-50 rounded-lg">
                    <div className="w-2 h-2 bg-red-600 rounded-full mt-2"></div>
                    <span className="text-gray-700">{insight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Features Section */}
        {!result && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <BarChart3 className="w-12 h-12 text-purple-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Content Analysis</h3>
              <p className="text-gray-600">Discover what content performs best and why</p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <TrendingUp className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Growth Strategies</h3>
              <p className="text-gray-600">Learn proven tactics to grow your channel</p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <Target className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Competitor Insights</h3>
              <p className="text-gray-600">Understand what makes competitors successful</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
